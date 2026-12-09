import '../HAN_SETTINGS.js';
import pino from 'pino';
import chalk from 'chalk';
import { fileURLToPath } from 'url';
import { Boom } from '@hapi/boom';
import NodeCache from 'node-cache';
import { exec } from 'child_process';
import WAConnection, { useMultiFileAuthState, Browsers, DisconnectReason, makeCacheableSignalKeyStore, fetchLatestWaWebVersion } from 'baileys';
import { MessagesUpsert, Solving } from './message.js';

// ==================== PROCESS ANTI-CRASH GUARD ====================
process.on('uncaughtException', (err) => {
    if (err.message?.includes('Connection Closed') || err.message?.includes('Socket Closed')) return;
    console.log(chalk.redBright(`[Uncaught Exception] ${err.stack}`));
});

process.on('unhandledRejection', (reason, promise) => {
    if (reason?.message?.includes('Connection Closed') || reason?.message?.includes('Socket Closed')) return;
    console.log(chalk.redBright(`[Unhandled Rejection] At:`, promise, `Reason:`, reason));
});
// ==================================================================

global.client = global.client || {};
const msgRetryCounterCache = new NodeCache();

async function JadiBot(conn, from, m, store) {
    async function startJadiBot() {
        try {
            const { version } = await fetchLatestWaWebVersion();
            const { state, saveCreds } = await useMultiFileAuthState(`./HANZ-DATA/${from}`);
            const level = pino({ level: 'silent' });
            
            const getMessage = async (key) => {
                if (store) {
                    try {
                        const msg = await store.loadMessage(key.remoteJid, key.id);
                        return msg?.message || '';
                    } catch (e) {
                        return '';
                    }
                }
                return '';
            };
            
            // ANTI-ERROR: Jika sudah ada instance, hentikan dulu untuk mencegah double instance & memory leak
            if (client[from]) {
                try {
                    client[from].ev.removeAllListeners();
                    client[from].end(undefined);
                } catch (e) {}
                delete client[from];
            }

            client[from] = WAConnection({
                version,
                logger: level,
                getMessage,
                msgRetryCounterCache,
                syncFullHistory: false,
                browser: Browsers.macOS('Firefox'),
                generateHighQualityLinkPreview: false,
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, level),
                },
                patchMessageBeforeSending: (message) => {
                    const requiresPatch = !!(
                        message.buttonsMessage ||
                        message.templateMessage ||
                        message.listMessage ||
                        message.interactiveMessage
                    );
                    if (requiresPatch) {
                        message = {
                            viewOnceMessage: {
                                message: {
                                    messageContextInfo: {
                                        deviceListMetadataVersion: 2,
                                        deviceListMetadata: {},
                                    },
                                    ...message,
                                },
                            },
                        };
                    }
                    return message;
                }
            });

            await Solving(client[from], store);
            client[from].pairingStarted = false;
            client[from].ev.on('creds.update', saveCreds);
            
            client[from].ev.on('connection.update', async (update) => {
                try {
                    const { connection, lastDisconnect, receivedPendingNotifications } = update;
                    
                    if (connection === 'connecting' && !client[from]?.authState?.creds?.registered && !client[from].pairingStarted) {
                        setTimeout(async () => {
                            if (!client[from]) return;
                            client[from].pairingStarted = true;
                            try {
                                let code = await client[from].requestPairingCode(from.replace(/[^0-9]/g, ''));
                                if (!client[from]) return;
                                const formattedCode = code?.match(/.{1,4}/g)?.join('-') || code;
                                
                                // ANTI-ERROR: Cek apakah 'm' masih ada sebelum reply (mencegah error null)
                                if (m && typeof m.reply === 'function') {
                                    m.reply(`${formattedCode}`)
                                } else {
                                    console.log(chalk.yellow(`[JADIBOT] Kode Pairing untuk ${from}: ${formattedCode}`));
                                }
                            } catch (err) {
                                console.error(`[JADIBOT] Gagal request pairing code:`, err.message);
                            }
                        }, 3000);
                    }
                    
                    if (connection === 'close') {
                        if (!client[from]) return; 
                        const reason = new Boom(lastDisconnect?.error)?.output.statusCode;
                        console.log(chalk.yellow(`[JADIBOT] Disconnect Reason for ${from}:`, reason));
                        
                        // ANTI-ERROR: Daftar kode error yang wajar untuk reconnect (termasuk 440, 503, 428)
                        const reconnectReasons = [
                            DisconnectReason.connectionLost,
                            DisconnectReason.connectionClosed,
                            DisconnectReason.restartRequired,
                            DisconnectReason.timedOut,
                            DisconnectReason.badSession,
                            DisconnectReason.connectionReplaced,
                            428, // Precondition Required (Connection Closed)
                            440, // Login Timeout
                            503  // Service Unavailable
                        ];

                        if (reconnectReasons.includes(reason)) {
                            console.log(chalk.blue(`[JADIBOT] Mencoba menyambung ulang untuk ${from}...`));
                            setTimeout(() => {
                                if (client[from]) {
                                    startJadiBot().catch(console.error);
                                }
                            }, 5000);
                        } else if (reason === DisconnectReason.loggedOut) {
                            if (m && typeof m.reply === 'function') {
                                m.reply('⚠️ *Sesi Anda telah keluar (Logged Out).* Silakan buat sesi baru.');
                            }
                            StopJadiBot(conn, from, null);
                        } else if (reason === DisconnectReason.multideviceMismatch) {
                            if (m && typeof m.reply === 'function') {
                                m.reply('⚠️ *Multidevice Mismatch.* Silakan buat sesi baru.');
                            }
                            StopJadiBot(conn, from, null);
                        } else {
                            if (m && typeof m.reply === 'function') {
                                m.reply(`⚠️ *Koneksi terputus.* (Kode: ${reason})`);
                            }
                        }
                    }
                    
                    if (connection === 'open') {
                        try {
                            let botNumber = await client[from].decodeJid(client[from].user.id);
                            if (global.db?.set?.[botNumber] && !global.db.set[botNumber].join) {
                                global.db.set[botNumber].original = false;
                                global.db.set[botNumber].join = true;
                            }
                            if (m && typeof m.reply === 'function') {
                                m.reply(`✅ *Berhasil terhubung* sebagai *@${botNumber.split('@')[0]}*`);
                            } else {
                                console.log(chalk.green(`[JADIBOT] Berhasil terhubung: ${botNumber}`));
                            }
                        } catch (err) {
                            console.error(`[JADIBOT] Error saat connection open:`, err);
                        }
                    }
                    
                    if (receivedPendingNotifications === 'true') {
                        client[from].ev.flush();
                    }
                } catch (err) {
                    console.error(`[JADIBOT] Connection Update Error:`, err);
                }
            });
            
            client[from].ev.on('messages.upsert', async (message) => {
                try {
                    await MessagesUpsert(client[from], message, store);
                } catch (err) {
                    // Silent fail untuk mencegah crash sub-bot
                }
            });
            
            client[from].ev.on('group-participants.update', async (update) => {
                try {
                    // GroupParticipantsUpdate(client[from], update, store);
                } catch (err) {
                    // Silent fail
                }
            });
            
            return client[from];
        } catch (e) {
            console.log(chalk.redBright(`[ERROR JADIBOT START] ${e}`));
            if (m && typeof m.reply === 'function') {
                m.reply(`❌ *Gagal memulai sesi:* ${e.message}`);
            }
        }
    }
    return startJadiBot();
}

async function StopJadiBot(conn, from, m) {
    if (!client[from]) {
        if (m && typeof m.reply === 'function') {
            return conn.sendMessage(m.chat, { text: '⚠️ Anda sudah tidak memiliki sesi aktif!' }, { quoted: m });
        }
        return;
    }
    try {
        const sock = client[from];
        delete client[from];
        sock.ev.removeAllListeners();
        sock.end(undefined);
    } catch (e) {
        console.log(chalk.redBright(`[ERROR STOP JADIBOT] ${e}`));
    }
    
    exec(`rm -rf ./HANZ-DATA/${from}`, (err) => {
        if (err) console.log(chalk.redBright(`[ERROR RMDIR] ${err}`));
    });
    
    if (m && typeof m.reply === 'function') {
        return m.reply('✅ *Sesi berhasil dihapus.*');
    }
}

async function ListJadiBot(conn, m) {
    let teks = '🤖 *LIST PENGGUNA JADIBOT:*\n\n';
    let count = 0;
    for (let jadibot of Object.values(client)) {
        if (jadibot.user?.id) {
            teks += `➤ @${conn.decodeJid(jadibot.user.id).split('@')[0]}\n`;
            count++;
        }
    }
    if (count === 0) teks += 'Tidak ada sesi yang aktif.';
    
    if (m && typeof m.reply === 'function') {
        return m.reply(teks);
    } else {
        console.log(teks);
    }
}

export { JadiBot, StopJadiBot, ListJadiBot };
