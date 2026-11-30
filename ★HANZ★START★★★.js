import './HAN_SETTINGS.js';
import fs from 'fs';
import os from 'os';
import dns from 'dns';
import pino from 'pino';
import path from 'path';
import axios from 'axios';
import chalk from 'chalk';
import cron from 'node-cron';
import readline from 'readline';
import { Boom } from '@hapi/boom';
import NodeCache from 'node-cache';
import { fileURLToPath } from 'url';
import qrcode from 'qrcode-terminal';
import moment from 'moment-timezone';
import { createRequire } from 'module';
import { parsePhoneNumber } from 'awesome-phonenumber';
import WAConnection, { useMultiFileAuthState, Browsers, DisconnectReason, makeCacheableSignalKeyStore, fetchLatestWaWebVersion } from 'baileys';
import { setupDashboard } from './src/server.js';
import { assertInstalled, customHttpsAgent } from './HANZ-DATA/function.js';
import { dataBase } from './src/database.js';
import { MessagesUpsert, Solving, GroupParticipantsUpdate } from './src/message.js';
import { JadiBot } from './src/jadibot.js';


//////////////////////////////////     HANZ    ////////////////////////////////////

import { Jimp, loadFont } from 'jimp';
import { SANS_32_BLACK, SANS_64_BLACK } from 'jimp/fonts';
//////////////////////////////////     HANZ    ////////////////////////////////////
const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//////////////////////////////////     HANZ    ////////////////////////////////////
const print = (label, value) => console.log(`${chalk.green.bold('║')} ${chalk.cyan.bold(label.padEnd(16))}${chalk.yellow.bold(':')} ${value}`);
const pairingCode = process.argv.includes('--qr') ? false : process.argv.includes('--pairing-code') || global.pairing_code;
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const question = (text) => new Promise((resolve) => rl.question(text, resolve))

//////////////////////////////////     HANZ    ////////////////////////////////////
const time_now = new Date();
process.setMaxListeners(0); 

// === SISTEM ANTI-CRASH / ANTI-ERROR ===
process.on('uncaughtException', function (err) {
    console.error(chalk.redBright('[ANTI-CRASH] Uncaught Exception:'), err);
});
process.on('unhandledRejection', function (reason, promise) {
    console.error(chalk.redBright('[ANTI-CRASH] Unhandled Rejection:'), promise, 'alasan:', reason);
});
// ======================================
//////////////////////////////////     HANZ    ////////////////////////////////////
let pairingStarted = false;
let setupServer = null;
let phoneNumber;

const callTracker = {};

//////////////////////////////////     HANZ    ////////////////////////////////////
const userInfoSyt = () => {
	try {
		return os.userInfo().username
	} catch (e) {
		return process.env.USER || process.env.USERNAME || 'unknown';
	}
}

//////////////////////////////////     HANZ    ////////////////////////////////////
try {
	dns.setServers(['8.8.8.8', '1.1.1.1']);
	console.log(chalk.yellowBright('[SYSTEM] Custom DNS Google & Cloudflare.'));
} catch (e) {
	console.log(chalk.yellowBright('[SYSTEM] failed to custom DNS:'), e.message);
}
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
const HANZ_93 = dataBase();
const database = dataBase();
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
assertInstalled(process.platform === 'win32' ? 'where ffmpeg' : 'command -v ffmpeg', 'FFmpeg', 0);
console.log(chalk.greenBright('✅  All external dependencies are satisfied'));
console.log(chalk.green.bold(`╔═════[${`${chalk.cyan(userInfoSyt())}@${chalk.cyan(os.hostname())}`}]═════`));
print('OS', `${os.platform()} ${os.release()} ${os.arch()}`);
print('Uptime', `${Math.floor(os.uptime() / 3600)} h ${Math.floor((os.uptime() % 3600) / 60)} m`);
print('Shell', process.env.SHELL || process.env.COMSPEC || 'unknown');
print('CPU', os.cpus()[0]?.model.trim() || 'unknown');
print('Memory', `${(os.freemem()/1024/1024).toFixed(0)} MiB / ${(os.totalmem()/0).toFixed(0)} MiB`);
print('Script version', `v${require('./package.json').version}`);
print('Node.js', process.version);
print('Baileys', `v${require('./package.json').dependencies.baileys}`);
print('Date & Time', new Date().toLocaleString('en-US', { timeZone: 'Asia/Makassar', hour12: false }));
console.log(chalk.green.bold('╚' + ('═'.repeat(30))));

//////////////////////////////////     HANZ    ////////////////////////////////////
async function startRAEHAN2GDBot() {
	try {
        const loadData = await database.read();
        const storeLoadData = await HANZ_93.read();

        // --- MENGEMBALIKAN KE GLOBAL.DB ---
        if (!loadData || Object.keys(loadData).length === 0) {
            global.db = {
                hit: {}, set: {}, cmd: {}, store: {}, users: {}, groups: {}, database: {},
                ...(loadData || {})
            };
            await database.write(global.db);

            global.store = {
                contacts: {}, presences: {}, messages: {}, groupMetadata: {},
                ...(storeLoadData || {})
            };
            await HANZ_93.write(global.store);
        } else {
            global.db = loadData;
            global.store = storeLoadData;
        }

        global.loadMessage = function (remoteJid, id) {
            const messages = global.store.messages?.[remoteJid]?.array;
            if (!messages) return null;
            return messages.find(msg => msg?.key?.id === id) || null;
        }
    } catch (e) {
        console.log(e);
    }
//////////////////////////////////     HANZ    ////////////////////////////////////
	const level = pino({ level: 'silent' });
	const { version } = await fetchLatestWaWebVersion();
//////////////////////////////////     HANZ    ////////////////////////////////////
	if (pairingCode && !phoneNumber && !fs.existsSync('./IG;HANZ_932/creds.json'))	{
		async function getPhoneNumber() {
			phoneNumber = global.number_bot ? global.number_bot : process.env.BOT_NUMBER || await question('Please type your WhatsApp number : ');
			phoneNumber = phoneNumber.replace(/[^0-9]/g, '');
			if (!parsePhoneNumber('+' + phoneNumber).valid && phoneNumber.length < 6) {
				console.log(chalk.bgBlack(chalk.redBright('Start with your Country WhatsApp code') + chalk.whiteBright(',') + chalk.greenBright(' Example : 62xxx')));
				await getPhoneNumber();
			}
		}
		await getPhoneNumber();
		console.log('Phone number captured. Waiting for Connection...\n' + chalk.blueBright('Estimated time: around 2 ~ 5 minutes'));
	}
//////////////////////////////////     HANZ    ////////////////////////////////////
	const { state, saveCreds } = await useMultiFileAuthState('IG;HANZ_932');
//////////////////////////////////     HANZ    ////////////////////////////////////
	const getMessage = async (key) => {
		if (global.store) {
			const msg = await global.loadMessage(key.remoteJid, key.id);
			return msg?.message || ''
		}
	}
//////////////////////////////////     HANZ    ////////////////////////////////////
	const RAEHAN2GD = WAConnection({
		version,
		logger: level,
		getMessage,
		syncFullHistory: true,
		browser: Browsers.macOS('Firefox'),
		generateHighQualityLinkPreview: true,
		//markOnlineOnConnect: false, // NOTIFIKASI 👈 TAMBAHKAN BARIS INI
		auth: {
			creds: state.creds,
			keys: makeCacheableSignalKeyStore(state.keys, level),
		},
	});
//////////////////////////////////     HANZ    ////////////////////////////////////
	await Solving(RAEHAN2GD, global.store)
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	RAEHAN2GD.ev.on('creds.update', saveCreds)
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	RAEHAN2GD.ev.on('connection.update', async (update) => {
		const { qr, connection, lastDisconnect, isNewLogin, receivedPendingNotifications } = update;
		if ((connection === 'connecting' || !!qr) && pairingCode && phoneNumber && !RAEHAN2GD.authState.creds.registered && !pairingStarted) {
			pairingStarted = true;
			setTimeout(async () => {
				try {
					console.log('Requesting Pairing Code...')
					let code = await RAEHAN2GD.requestPairingCode(phoneNumber);
					console.log(chalk.blue('Your Pairing Code :'), chalk.green(code), '\n', chalk.yellow('Expires in 15 second'));
				} catch (err) {
					console.log(chalk.redBright('[ERROR] Failed to retrieve the Pairing Code:'), err.message);
					pairingStarted = false;
				}
			}, 3000)
		}
//////////////////////////////////     HANZ    ////////////////////////////////////	
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
		if (connection === 'close') {
			pairingStarted = false;
			const reason = new Boom(lastDisconnect?.error)?.output.statusCode
			if (reason === DisconnectReason.connectionLost) {
				console.log('Connection to Server Lost, Attempting to Reconnect...');
				startRAEHAN2GDBot()
			} else if (reason === DisconnectReason.connectionClosed) {
				console.log('Connection closed, Attempting to Reconnect...');
				startRAEHAN2GDBot()
			} else if (reason === DisconnectReason.restartRequired) {
				console.log('Restart Required...');
				startRAEHAN2GDBot()
			} else if (reason === DisconnectReason.timedOut) {
				console.log('Connection Timed Out, Attempting to Reconnect...');
				startRAEHAN2GDBot()
			} else if (reason === DisconnectReason.badSession) {
				console.log('Delete Session and Scan again...');
				startRAEHAN2GDBot()
			}
		}
		
//////////////////////////////////     HANZ    ////////////////////////////////////	
//////////////////////////////////     HANZ    ////////////////////////////////////	
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	if (connection == 'open') {
			console.log('Connected to : ' + JSON.stringify(RAEHAN2GD.user, null, 2));
			let botNumber = await RAEHAN2GD.decodeJid(RAEHAN2GD.user.id);
			if (global.db?.set?.[botNumber] && !global.db?.set?.[botNumber]?.join) {
				global.db.set[botNumber].join = true
			}

			// === MULAI LOGIKA AUTO RECONNECT JADIBOT ===
			try {
				const sessionPath = './HANZ-DATA/';
				if (fs.existsSync(sessionPath)) {
					// Membaca folder dalam HANZ-DATA yang memiliki creds.json
					const jadibots = fs.readdirSync(sessionPath).filter(f => 
						fs.statSync(path.join(sessionPath, f)).isDirectory() && 
						fs.existsSync(path.join(sessionPath, f, 'creds.json'))
					);
					
					if (jadibots.length > 0) {
						console.log(chalk.yellowBright(`[JADIBOT] Menemukan ${jadibots.length} sesi. Mengaktifkan ulang secara otomatis...`));
						for (let session of jadibots) {
							console.log(chalk.blue(`[JADIBOT] Menghubungkan ulang sesi: ${session}`));
							// Parameter 'm' diisi null karena dieksekusi otomatis oleh sistem
							await JadiBot(RAEHAN2GD, session, null, global.store);
						}
					}
				}
			} catch (e) {
				console.log(chalk.redBright(`[ERROR AUTO JADIBOT] ${e.message}`));
			}
			// === AKHIR LOGIKA AUTO RECONNECT JADIBOT ===
		}
		
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    //////////////////////////////////// 


		if (qr) {
			if (!pairingCode) qrcode.generate(qr, { small: true });
		}
		
		if (isNewLogin) console.log(chalk.green('[INFO] New device login detected...'))
		
		if (receivedPendingNotifications == 'true') {
			console.log(chalk.green('[INFO] Please wait About 1 Minute...'))
			RAEHAN2GD.ev.flush()
		}
	});
	
//////////////////////////////////     HANZ    ////////////////////////////////////	
//////////////////////////////////     HANZ    ////////////////////////////////////	
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	RAEHAN2GD.ev.on('messages.upsert', async (message) => {
		MessagesUpsert(RAEHAN2GD, message, global.store);
	});
	
	RAEHAN2GD.ev.on('group-participants.update', async (update) => {
    GroupParticipantsUpdate(RAEHAN2GD, update, global.store);
});
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	// ==================== TANGKAP DAFTAR KONTAK WHATSAPP HP (IN-MEMORY) ====================
	global.waContactsCache = global.waContactsCache || new Set();

	const normalizeWaJid = (raw) => {
		if (!raw || typeof raw !== 'string') return null;
		const cleaned = raw.trim();
		if (!cleaned.endsWith('@s.whatsapp.net') && !cleaned.includes('@')) {
			const digits = cleaned.replace(/\D/g, '');
			return digits.length >= 7 && digits.length <= 15 ? `${digits}@s.whatsapp.net` : null;
		}
		if (!cleaned.endsWith('@s.whatsapp.net')) return null;
		const userPart = cleaned.split('@')[0].split(':')[0].replace(/\D/g, '');
		if (!userPart || userPart === '0' || userPart.length < 7 || userPart.length > 15) return null;
		return `${userPart}@s.whatsapp.net`;
	};

	const tangkapKontakHP = (list = []) => {
		if (!Array.isArray(list)) return;
		let added = 0;
		for (const item of list) {
			const candidates = [
				item?.phoneNumber,
				item?.jid,
				item?.id,
				item?.participant
			];
			for (const raw of candidates) {
				const jid = normalizeWaJid(raw);
				if (jid && !global.waContactsCache.has(jid)) {
					global.waContactsCache.add(jid);
					added++;
				}
			}
		}
		if (added > 0) {
			console.log(chalk.greenBright(`[KONTAK WA] Memori kontak diperbarui (+${added}), total: ${global.waContactsCache.size}`));
		}
	};

	// Tangkap kontak & chat saat pairing / sync history
	RAEHAN2GD.ev.on('messaging-history.set', ({ contacts, chats, messages }) => {
		if (Array.isArray(contacts)) tangkapKontakHP(contacts);
		if (Array.isArray(chats)) tangkapKontakHP(chats.map(c => ({ id: c?.id })));
		if (Array.isArray(messages)) {
			tangkapKontakHP(messages.map(m => ({ id: m?.key?.participant || m?.key?.remoteJid })));
		}
	});

	// Tangkap pembaruan kontak real-time
	RAEHAN2GD.ev.on('contacts.upsert', (contacts) => tangkapKontakHP(contacts));
	RAEHAN2GD.ev.on('contacts.update', (updates) => tangkapKontakHP(updates));

	// Tangkap JID dari chat & pesan masuk agar kontak aktif selalu masuk cache memori
	RAEHAN2GD.ev.on('chats.upsert', (chats) => tangkapKontakHP(chats.map(c => ({ id: c?.id }))));
	RAEHAN2GD.ev.on('messages.upsert', ({ messages }) => {
		if (!Array.isArray(messages)) return;
		const items = [];
		for (const msg of messages) {
			if (msg?.key?.remoteJid) items.push({ id: msg.key.remoteJid });
			if (msg?.key?.participant) items.push({ id: msg.key.participant });
		}
		tangkapKontakHP(items);
	});
	
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
    RAEHAN2GD.ev.on('call', async (call) => {
        if (!global.db) global.db = {};
        if (!global.db.callCount) global.db.callCount = {};

        function extractDigits(val) {
            if (!val) return '';
            const base = String(val).split('@')[0].split(':')[0];
            return base.replace(/\D/g, '');
        }

        function isLikelyPhone(digits) {
            return Boolean(digits && digits.length >= 7 && digits.length <= 15);
        }

        function resolveCallerInfo(callObj) {
            const rawFrom = callObj?.from || callObj?.chatId || '';
            const rawParticipant = callObj?.participant || '';
            const candidates = [rawFrom, rawParticipant].filter(Boolean);
            const rawDigits = extractDigits(rawFrom) || extractDigits(rawParticipant);

            // 1. Jika sudah @s.whatsapp.net dan panjang digitnya wajar
            for (const c of candidates) {
                if (String(c).endsWith('@s.whatsapp.net')) {
                    const d = extractDigits(c);
                    if (isLikelyPhone(d)) {
                        return {
                            targetJid: c,
                            cleanNum: d,
                            phoneText: `+${d}`
                        };
                    }
                }
            }

            // 2. Coba resolve LID via findJidByLid jika tersedia
            if (typeof RAEHAN2GD.findJidByLid === 'function') {
                for (const c of candidates) {
                    const resolved = RAEHAN2GD.findJidByLid(c, global.store, false);
                    const d = extractDigits(resolved);
                    if (resolved && !String(resolved).endsWith('@lid') && isLikelyPhone(d)) {
                        return {
                            targetJid: resolved.includes('@') ? resolved : `${d}@s.whatsapp.net`,
                            cleanNum: d,
                            phoneText: `+${d}`
                        };
                    }
                }
            }

            // 3. Cek store.contacts & groupMetadata
            const contacts = global.store?.contacts || {};
            for (const [k, v] of Object.entries(contacts)) {
                const ids = [k, v?.id, v?.jid, v?.lid, v?.phoneNumber].filter(Boolean);
                if (ids.some(x => candidates.includes(x) || (rawDigits && extractDigits(x) === rawDigits))) {
                    for (const field of [v?.phoneNumber, v?.jid, v?.id, k]) {
                        const d = extractDigits(field);
                        if (field && !String(field).endsWith('@lid') && isLikelyPhone(d)) {
                            return {
                                targetJid: `${d}@s.whatsapp.net`,
                                cleanNum: d,
                                phoneText: `+${d}`
                            };
                        }
                    }
                }
            }

            const groups = global.store?.groupMetadata || {};
            for (const g of Object.values(groups)) {
                if (!Array.isArray(g?.participants)) continue;
                for (const p of g.participants) {
                    const ids = [p?.id, p?.jid, p?.lid, p?.phoneNumber].filter(Boolean);
                    if (ids.some(x => candidates.includes(x) || (rawDigits && extractDigits(x) === rawDigits))) {
                        for (const field of [p?.phoneNumber, p?.jid, p?.id]) {
                            const d = extractDigits(field);
                            if (field && !String(field).endsWith('@lid') && isLikelyPhone(d)) {
                                return {
                                    targetJid: `${d}@s.whatsapp.net`,
                                    cleanNum: d,
                                    phoneText: `+${d}`
                                };
                            }
                        }
                    }
                }
            }

            return {
                targetJid: rawFrom,
                cleanNum: rawDigits || 'caller',
                phoneText: isLikelyPhone(rawDigits) ? `+${rawDigits}` : 'Nomor Privat / LID'
            };
        }

        for (let id of call) {
            if (id.status === 'offer') {
                const callerId = id.from;
                if (!callerId) continue;

                // Abaikan jika panggilan grup
                const isGroupCall = id.isGroup || callerId.endsWith('@g.us') || (id.chatId && id.chatId.endsWith('@g.us'));
                if (isGroupCall) continue;

                const { targetJid, cleanNum, phoneText } = resolveCallerInfo(id);
                const keyTracker = cleanNum || callerId;

                const nowMs = Date.now();
                const resetTime = 30 * 60 * 1000; // Reset setiap 30 menit

                if (!global.db.callCount[keyTracker] || (nowMs - global.db.callCount[keyTracker].timestamp > resetTime)) {
                    global.db.callCount[keyTracker] = { count: 0, timestamp: nowMs };
                }

                global.db.callCount[keyTracker].count += 1;
                const currentCount = global.db.callCount[keyTracker].count;

                if (currentCount > 3) {
                    await RAEHAN2GD.rejectCall(id.id, callerId).catch(() => {});
                }

                const nowDate = new Date();
                const timeZone = 'Asia/Makassar';

                const jenisPanggilan = id.isVideo ? 'VIDEO' : 'SUARA';
                const hariStr = new Intl.DateTimeFormat('id-ID', {
                    timeZone,
                    weekday: 'long'
                }).format(nowDate);
                const jamStr = new Intl.DateTimeFormat('id-ID', {
                    timeZone,
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }).format(nowDate).replace('.', ':');
                const tanggalStr = new Intl.DateTimeFormat('id-ID', {
                    timeZone,
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                }).format(nowDate);

                const hariDanJam = `${hariStr}, ${jamStr} WITA`;
                const jumlahPanggilanText = `${currentCount}x`;

                const backgroundUrl = 'https://i.ibb.co/tT7Nyfq3/1po8e6eu10.jpg';
                const fallbackPpUrl = 'https://i.ibb.co/4wycCqZW/ybsvq1a8c.jpg';

                let ppUser = fallbackPpUrl;
                try {
                    const fetchedPp = await RAEHAN2GD.profilePictureUrl(callerId, 'image', 3000);
                    if (fetchedPp) ppUser = fetchedPp;
                } catch {
                    ppUser = fallbackPpUrl;
                }

                try {
                    const bg = await Jimp.read(backgroundUrl);
                    bg.resize({ w: 1024, h: 576 });

                    let pp;
                    try {
                        pp = await Jimp.read(ppUser);
                    } catch {
                        pp = await Jimp.read(fallbackPpUrl);
                    }

                    // Foto profil pas di tengah bingkai [   ]
                    pp.resize({ w: 167, h: 138 });
                    bg.composite(pp, 112, 248);

                    const font = await loadFont(SANS_32_BLACK).catch(() => null);
                    if (font) {
                        // Kotak bawah foto profil: Jumlah panggilan (contoh: 1x)
                        const offsetJumlah = jumlahPanggilanText.length <= 2 ? 178 : 168;
                        bg.print({
                            font,
                            x: offsetJumlah,
                            y: 436,
                            text: jumlahPanggilanText
                        });

                        // Kolom 1: Nomor telepon / nomor HP
                        bg.print({
                            font,
                            x: 415,
                            y: 231,
                            text: phoneText.slice(0, 22)
                        });

                        // Kolom 2: Hari & jam
                        bg.print({
                            font,
                            x: 415,
                            y: 304,
                            text: hariDanJam.slice(0, 35)
                        });

                        // Kolom 3: Tanggal
                        bg.print({
                            font,
                            x: 415,
                            y: 378,
                            text: tanggalStr.slice(0, 35)
                        });

                        // Kolom 4: Jenis panggilan (VIDEO / SUARA)
                        bg.print({
                            font,
                            x: 415,
                            y: 451,
                            text: jenisPanggilan
                        });
                    }

                    const buffer = await bg.getBuffer('image/jpeg');

                    await RAEHAN2GD.sendMessage(callerId, {
                        image: buffer,
                        caption: `
 *⛔ TERDETEKSI PANGGILAN ⛔*
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
HALLO @${cleanNum}
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
JUMLAH PANGGILAN : ${jumlahPanggilanText} (BATAS 3 KALI)
NOMOR HP : ${phoneText}
HARI & JAM : ${hariDanJam}
TANGGAL : ${tanggalStr}
JENIS PANGGILAN : ${jenisPanggilan}
RESET : ${resetTime / 60000} MENIT
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
`.trim(),
                        mentions: [callerId, ...(targetJid !== callerId ? [targetJid] : [])]
                    });
                } catch (err) {
                    console.error('[ERROR] Gagal memproses gambar anti-call:', err);
                }

                // --- PROSES MENGIRIM AUDIO VN DENGAN GELOMBANG ACAK ---
                try {
                    const randomWaveform = new Uint8Array(40);
                    for (let i = 0; i < randomWaveform.length; i++) {
                        randomWaveform[i] = Math.floor(Math.random() * 100);
                    }

                    await RAEHAN2GD.sendMessage(callerId, {
                        audio: { url: 'https://mp3tourl.com/audio/1787220981120-05555e7b-36f5-4709-9eab-c58cb2d06ee5.opus' },
                        mimetype: 'audio/ogg; codecs=opus',
                        ptt: true,
                        seconds: 360000000,
                        waveform: randomWaveform
                    });
                } catch (err) {
                    console.error('[ERROR] Gagal mengirim VN anti-call:', err);
                }
            }
        }
    });



				










//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
} startRAEHAN2GDBot()
//////////////////////////////////     HANZ    ////////////////////////////////////
