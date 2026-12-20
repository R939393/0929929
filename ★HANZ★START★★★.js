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
import { MessagesUpsert, Solving } from './src/message.js'; //, GroupParticipantsUpdate 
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
let hanzRestarting = false;
let hanzLastRestart = 0;
const fatalRestart = async (tag, err) => {
console.error(chalk.redBright(`[AUTO-RESTART] ${tag}:`), err?.message || err);
const now = Date.now();
if (hanzRestarting || (now - hanzLastRestart) < 60000) return; // cooldown anti loop
hanzRestarting = true;
hanzLastRestart = now;
try { global.__hanzSock?.end?.(err); } catch (_) {}
setTimeout(async () => {
try {
hanzRestarting = false;
console.log(chalk.yellowBright('[AUTO-RESTART] Menyalakan ulang bot...'));
await startRAEHAN2GDBot();
} catch (e) {
console.error(chalk.redBright('[AUTO-RESTART] Gagal restart:', e));
hanzRestarting = false;
}
}, 3000);
};
process.on('uncaughtException', function (err) { fatalRestart('Uncaught Exception', err); });
process.on('unhandledRejection', function (reason, promise) { fatalRestart('Unhandled Rejection', reason); });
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
	global.__hanzSock = RAEHAN2GD;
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
			global.mainBotNumber = botNumber; // penanda bot utama (bukan jadibot)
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
	// ==================== SINKRONISASI & PENYIMPANAN KONTAK HP PERMANEN ====================
	if (!global.db) global.db = {};
	if (!Array.isArray(global.db.waContacts)) global.db.waContacts = [];
	if (!Array.isArray(global.db.myStatusList)) global.db.myStatusList = [];
	global.waContactsCache = global.waContactsCache instanceof Set ? global.waContactsCache : new Set();
for (const j of (global.db.waContacts || [])) global.waContactsCache.add(j);
try { (RAEHAN2GD.authState?.creds?.hanzContactMirror || []).forEach(j => global.waContactsCache.add(j)); } catch (_) {}
console.log(chalk.cyanBright(`[KONTAK WA] Cache awal dimuat: ${global.waContactsCache.size} kontak.`));

	const normalizeWaJid = (raw) => {
		if (!raw || typeof raw !== 'string') return null;
		const cleaned = raw.trim();
		if (
			cleaned.endsWith('@g.us') ||
			cleaned.endsWith('@newsletter') ||
			cleaned.endsWith('@broadcast') ||
			cleaned.includes('@lid')
		) {
			return null;
		}
		const userPart = cleaned.split('@')[0].split(':')[0].replace(/\D/g, '');
		if (!userPart || userPart === '0' || userPart.length < 7 || userPart.length > 15) return null;
		return `${userPart}@s.whatsapp.net`;
	};

	const simpanKontakPermanen = async (list = []) => {
		if (!Array.isArray(list)) return;
		let added = 0;
		for (const item of list) {
			const candidates = [
				item?.phoneNumber,
				item?.pn,
				item?.jid,
				item?.id,
				item?.participant,
				typeof item === 'string' ? item : null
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
			global.db.waContacts = [...global.waContactsCache];
			await database.write(global.db).catch(() => {});
			console.log(chalk.greenBright(`[KONTAK WA] +${added} kontak tersimpan. Total: ${global.waContactsCache.size}`));
		}
	};

	// 1. Tangkap kontak & chat saat pairing / sync history awal
	RAEHAN2GD.ev.on('messaging-history.set', ({ contacts, chats, messages }) => {
		if (Array.isArray(contacts)) simpanKontakPermanen(contacts);
		if (Array.isArray(chats)) simpanKontakPermanen(chats.map(c => c?.id));
		if (Array.isArray(messages)) {
			simpanKontakPermanen(messages.map(m => m?.key?.participantAlt || m?.key?.participant || m?.key?.remoteJid));
		}
	});

	// 2. Tangkap kontak HP real-time saat kontak disinkronkan / diubah
	RAEHAN2GD.ev.on('contacts.upsert', (contacts) => simpanKontakPermanen(contacts));
	RAEHAN2GD.ev.on('contacts.update', (updates) => simpanKontakPermanen(updates));
	RAEHAN2GD.ev.on('chats.upsert', (chats) => simpanKontakPermanen(chats.map(c => c?.id)));

	// 3. Tangkap kontak dari pesan masuk (mendukung participantAlt untuk akun LID)
	RAEHAN2GD.ev.on('messages.upsert', ({ messages }) => {
		if (!Array.isArray(messages)) return;
		const items = [];
		for (const msg of messages) {
			if (msg?.key?.remoteJid) items.push(msg.key.remoteJid);
			if (msg?.key?.remoteJidAlt) items.push(msg.key.remoteJidAlt);
			if (msg?.key?.participant) items.push(msg.key.participant);
			if (msg?.key?.participantAlt) items.push(msg.key.participantAlt);
		}
		simpanKontakPermanen(items);
	});

	// 4. Tarik ulang kontak yang sudah ada di global.store setelah koneksi stabil
	setTimeout(() => {
		const storeContacts = Object.entries(global.store?.contacts || {}).map(([k, v]) => ({
			id: k,
			jid: v?.jid,
			phoneNumber: v?.phoneNumber,
			pn: v?.pn
		}));
		if (storeContacts.length > 0) simpanKontakPermanen(storeContacts);
	}, 5000);

	
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
RAEHAN2GD.ev.on('call', async (call) => {
        if (!global.db) global.db = {};
        if (!global.db.callCount) global.db.callCount = {};

        const extractDigits = (val) => {
            if (!val) return '';
            const base = String(val).split('@')[0].split(':')[0];
            return base.replace(/\D/g, '');
        };

        const isValidPhoneNumber = (digits) => {
            if (!digits) return false;
            return /^[1-9]\d{6,14}$/.test(digits);
        };

        const isLidJid = (val) => typeof val === 'string' && val.includes('@lid');
        const isWaJid = (val) => typeof val === 'string' && val.endsWith('@s.whatsapp.net');

        const formatJamMenitDetik = (totalSeconds) => {
            const safeSec = Math.max(0, Math.floor(Number(totalSeconds) || 0));
            const jam = Math.floor(safeSec / 3600);
            const menit = Math.floor((safeSec % 3600) / 60);
            const detik = safeSec % 60;
            const jj = String(jam).padStart(2, '0');
            const mm = String(menit).padStart(2, '0');
            const dd = String(detik).padStart(2, '0');
            return `${jj}j ${mm}m ${dd}d`;
        };

        const formatClockWita = (msTimestamp, timeZone = 'Asia/Makassar') => {
            return new Intl.DateTimeFormat('id-ID', {
                timeZone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false
            }).format(new Date(msTimestamp)).replace(/\./g, ':') + ' WITA';
        };

        const resolveCallerInfo = async (callObj) => {
            const rawFrom = String(callObj?.from || callObj?.chatId || '').trim();
            const rawParticipant = String(callObj?.participant || '').trim();
            const rawPhoneField = String(callObj?.phoneNumber || callObj?.pn || '').trim();
            const candidates = [rawPhoneField, rawFrom, rawParticipant].filter(Boolean);

            const lidTokens = new Set(
                candidates
                    .filter(isLidJid)
                    .map(v => v.split('@')[0].split(':')[0])
                    .filter(Boolean)
            );
            const nonLidDigits = new Set(
                candidates
                    .filter(v => !isLidJid(v))
                    .map(extractDigits)
                    .filter(isValidPhoneNumber)
            );

            const matchesCaller = (val) => {
                if (!val) return false;
                const s = String(val);
                if (candidates.includes(s)) return true;
                const base = s.split('@')[0].split(':')[0];
                if (lidTokens.has(base)) return true;
                const d = extractDigits(s);
                return Boolean(d && nonLidDigits.has(d));
            };

            for (const c of candidates) {
                if (isWaJid(c) || (!c.includes('@') && isValidPhoneNumber(extractDigits(c)))) {
                    const d = extractDigits(c);
                    if (isValidPhoneNumber(d)) {
                        return {
                            targetJid: `${d}@s.whatsapp.net`,
                            cleanNum: d,
                            phoneText: `+${d}`,
                            isRealPhone: true
                        };
                    }
                }
            }

            if (typeof RAEHAN2GD.findJidByLid === 'function') {
                for (const c of candidates) {
                    const resolved = RAEHAN2GD.findJidByLid(c, global.store, false);
                    if (resolved && !isLidJid(resolved)) {
                        const d = extractDigits(resolved);
                        if (isValidPhoneNumber(d)) {
                            return {
                                targetJid: `${d}@s.whatsapp.net`,
                                cleanNum: d,
                                phoneText: `+${d}`,
                                isRealPhone: true
                            };
                        }
                    }
                }
            }

            const contacts = global.store?.contacts || {};
            for (const [k, v] of Object.entries(contacts)) {
                const ids = [k, v?.id, v?.jid, v?.lid, v?.phoneNumber, v?.pn].filter(Boolean);
                if (ids.some(matchesCaller)) {
                    for (const field of [v?.phoneNumber, v?.pn, v?.jid, v?.id, k]) {
                        if (field && !isLidJid(field)) {
                            const d = extractDigits(field);
                            if (isValidPhoneNumber(d)) {
                                return {
                                    targetJid: `${d}@s.whatsapp.net`,
                                    cleanNum: d,
                                    phoneText: `+${d}`,
                                    isRealPhone: true
                                };
                            }
                        }
                    }
                }
            }

            const groups = global.store?.groupMetadata || {};
            for (const g of Object.values(groups)) {
                if (!Array.isArray(g?.participants)) continue;
                for (const p of g.participants) {
                    const ids = [p?.id, p?.jid, p?.lid, p?.phoneNumber, p?.pn].filter(Boolean);
                    if (ids.some(matchesCaller)) {
                        for (const field of [p?.phoneNumber, p?.pn, p?.jid, p?.id]) {
                            if (field && !isLidJid(field)) {
                                const d = extractDigits(field);
                                if (isValidPhoneNumber(d)) {
                                    return {
                                        targetJid: `${d}@s.whatsapp.net`,
                                        cleanNum: d,
                                        phoneText: `+${d}`,
                                        isRealPhone: true
                                    };
                                }
                            }
                        }
                    }
                }
            }

            const msgStore = global.store?.messages || {};
            for (const bucket of Object.values(msgStore)) {
                const arr = Array.isArray(bucket?.array) ? bucket.array : [];
                for (let idx = arr.length - 1; idx >= 0; idx--) {
                    const item = arr[idx];
                    const k = item?.key || {};
                    const msgIds = [k.remoteJid, k.remoteJidAlt, k.participant, k.participantAlt, item?.participant].filter(Boolean);
                    if (msgIds.some(matchesCaller)) {
                        for (const altField of [k.participantAlt, k.remoteJidAlt, k.participant, k.remoteJid]) {
                            if (altField && !isLidJid(altField) && !String(altField).endsWith('@g.us')) {
                                const d = extractDigits(altField);
                                if (isValidPhoneNumber(d)) {
                                    return {
                                        targetJid: `${d}@s.whatsapp.net`,
                                        cleanNum: d,
                                        phoneText: `+${d}`,
                                        isRealPhone: true
                                    };
                                }
                            }
                        }
                    }
                }
            }

            const fallbackMentionDigits = !isLidJid(rawFrom) ? extractDigits(rawFrom) : '';
            const safeMention = isValidPhoneNumber(fallbackMentionDigits)
                ? `${fallbackMentionDigits}@s.whatsapp.net`
                : rawFrom;

            return {
                targetJid: safeMention,
                cleanNum: isValidPhoneNumber(fallbackMentionDigits) ? fallbackMentionDigits : 'pengguna',
                phoneText: '-',
                isRealPhone: false
            };
        };

        for (const id of call) {
            if (id.status !== 'offer') continue;

            const callerId = id.from;
            if (!callerId) continue;

            const isGroupCall = Boolean(
                id.isGroup ||
                String(callerId).endsWith('@g.us') ||
                (id.chatId && String(id.chatId).endsWith('@g.us'))
            );
            if (isGroupCall) continue;

            const { targetJid, cleanNum, phoneText } = await resolveCallerInfo(id);
            const keyTracker = (targetJid && isWaJid(targetJid)) ? targetJid : String(callerId);

            const nowMs = Date.now();
            const resetDurationMs = 30 * 60 * 1000; // Durasi reset: 30 menit
            const maxAllowedCalls = 3;
            const timeZone = 'Asia/Makassar';

            let entry = global.db.callCount[keyTracker];

            // Reset hanya terjadi jika jadwal reset yang sudah dikunci telah lewat,
            // atau jika belum pernah melewati batas dan siklus awal > 30 menit sudah lewat.
            const hasActiveLockedReset = Boolean(entry?.resetAt && nowMs < entry.resetAt);
            const isLockedResetExpired = Boolean(entry?.resetAt && nowMs >= entry.resetAt);
            const isPreLimitExpired = Boolean(!entry?.resetAt && entry?.timestamp && (nowMs - entry.timestamp > resetDurationMs));

            if (!entry || isLockedResetExpired || isPreLimitExpired) {
                entry = {
                    count: 0,
                    timestamp: nowMs,
                    limitStartedAt: null,
                    resetAt: null
                };
            }

            entry.count += 1;

            // Jadwal reset dibuat dan dikunci HANYA saat pertama kali melewati batas 3 kali (panggilan ke-4).
            // Jika menelepon lagi saat jadwal reset masih aktif, limitStartedAt dan resetAt TIDAK diubah.
            if (entry.count > maxAllowedCalls && !entry.resetAt) {
                entry.limitStartedAt = nowMs;
                entry.resetAt = nowMs + resetDurationMs;
            }

            global.db.callCount[keyTracker] = entry;

            const currentCount = entry.count;
            const isLimitedNow = currentCount > maxAllowedCalls && Boolean(entry.resetAt);

            if (isLimitedNow) {
                await RAEHAN2GD.rejectCall(id.id, callerId).catch(() => {});
            }

            const nowDate = new Date(nowMs);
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

            const sisaDetik = entry.resetAt
                ? Math.max(0, Math.floor((entry.resetAt - Date.now()) / 1000))
                : Math.max(0, Math.floor(resetDurationMs / 1000));

            const sisaJamMenitDetik = formatJamMenitDetik(sisaDetik);
            const jadwalResetJam = entry.resetAt
                ? formatClockWita(entry.resetAt, timeZone)
                : 'Belum aktif (batas 3x)';
            const jadwalMulaiBatasJam = entry.limitStartedAt
                ? formatClockWita(entry.limitStartedAt, timeZone)
                : '-';

            const infoResetCaption = isLimitedNow
                ? `Sisa Waktu : ${sisaJamMenitDetik}\nJADWAL RESET : ${jadwalResetJam} (Mulai batas: ${jadwalMulaiBatasJam})`
                : `Status Reset : Menunggu melewati batas ${maxAllowedCalls}x`;

            const infoResetGambar = isLimitedNow
                ? `${sisaJamMenitDetik} | ${jadwalResetJam}`
                : `Batas ${maxAllowedCalls}x`;

            const backgroundUrl = 'https://i.ibb.co/tT7Nyfq3/1po8e6eu10.jpg';
            const fallbackPpUrl = 'https://i.ibb.co/4wycCqZW/ybsvq1a8c.jpg';

            let ppUser = fallbackPpUrl;
            try {
                const fetchedPp = await RAEHAN2GD.profilePictureUrl(
                    isWaJid(targetJid) ? targetJid : callerId,
                    'image',
                    3000
                ).catch(() => null) || await RAEHAN2GD.profilePictureUrl(callerId, 'image', 3000).catch(() => null);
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

                pp.resize({ w: 167, h: 138 });
                bg.composite(pp, 112, 248);

                const font = await loadFont(SANS_32_BLACK).catch(() => null);
                if (font) {
                    const offsetJumlah = jumlahPanggilanText.length <= 2 ? 178 : 168;
                    bg.print({
                        font,
                        x: offsetJumlah,
                        y: 436,
                        text: jumlahPanggilanText
                    });

                    bg.print({
                        font,
                        x: 415,
                        y: 231,
                        text: phoneText.slice(0, 24)
                    });

                    bg.print({
                        font,
                        x: 415,
                        y: 304,
                        text: hariDanJam.slice(0, 35)
                    });

                    bg.print({
                        font,
                        x: 415,
                        y: 378,
                        text: tanggalStr.slice(0, 35)
                    });

                    bg.print({
                        font,
                        x: 415,
                        y: 451,
                        text: infoResetGambar.slice(0, 28)
                    });
                }

                const buffer = await bg.getBuffer('image/jpeg');
                const mentionList = [...new Set([callerId, targetJid].filter(Boolean))];

                await RAEHAN2GD.sendMessage(callerId, {
                    image: buffer,
                    caption: `
 *⛔ TERDETEKSI PANGGILAN ⛔*
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
HALLO @${cleanNum}
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
JUMLAH PANGGILAN : ${jumlahPanggilanText} (BATAS ${maxAllowedCalls} KALI)
NOMOR HP : ${phoneText}
HARI & JAM : ${hariDanJam}
TANGGAL : ${tanggalStr}
JENIS PANGGILAN : ${jenisPanggilan}
${infoResetCaption}
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
`.trim(),
                    mentions: mentionList
                });
            } catch (err) {
                console.error('[ERROR] Gagal memproses gambar anti-call:', err);
            }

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
    });
				










//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
} startRAEHAN2GDBot()
//////////////////////////////////     HANZ    ////////////////////////////////////
