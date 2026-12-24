//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
import './HAN_SETTINGS.js';
import fs from 'fs';
import os from 'os';
import util from 'util';
import path from 'path';
import axios from 'axios';
import chalk from 'chalk';
import yts from 'yt-search';
import fetch from 'node-fetch';
import { fileURLToPath } from 'url';
import FormData from 'form-data';
import webp from 'node-webpmux';
import { createRequire } from 'module';
import speed from 'performance-now';
import moment from 'moment-timezone';
import { performance } from 'perf_hooks';
import { parsePhoneNumber } from 'awesome-phonenumber';
import { exec, spawn, execSync } from 'child_process';
import { proto as baileysProto, generateWAMessageContent, jidNormalizedUser, getContentType } from 'baileys';

//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
import { writeExif } from './HANZ-DATA/exif.js';
import { dataBase as hanzDataBase } from './src/database.js';
import { JadiBot, StopJadiBot, ListJadiBot } from './src/jadibot.js';
import 'moment/min/locales.js';
import { UguuSe } from './HANZ-DATA/uploader.js';
import { toAudio, toPTT } from './HANZ-DATA/converter.js';
import { GroupUpdate, LoadDataBase } from './src/message.js';
import { getRandom, getBuffer, fetchJson, runtime, clockString, sleep, isUrl, formatDate, formatp, generateProfilePicture, errorCache, normalize, runUpdate, updateSettings, parseMention, fixBytes, similarity, pickRandom, encodeToLetters, tarBackup } from './HANZ-DATA/function.js';
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
const require = createRequire(import.meta.url);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
//////////////////////////////////     HANZ    ////////////////////////////////////
const locales = moment.locales();
const timez = moment.tz.names();
const menfesTimeouts = new Map();
const settingsPath = path.join(__dirname, 'HAN_SETTINGS.js');
const dbWriter = hanzDataBase();
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
const fileContent = fs.readFileSync(__filename, 'utf-8');
const casesArray = [...fileContent.matchAll(/case\s+['"]([^'"]+)['"]/g)].map(match => match[1]);
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
const RAEHAN2GD = async (RAEHAN2GD, m, msg, store) => {
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	if (!global.db) global.db = {};
	global.db.cases = global.db.cases || casesArray;
	const cases = global.db.cases;
	await LoadDataBase(RAEHAN2GD, m);
//////////////////////////////////     HANZ    ////////////////////////////////////
	const botNumber = RAEHAN2GD.decodeJid(RAEHAN2GD.user.id);
	const set = db.set[botNumber];
	const ownerNumber = set.owner = [...new Set([...global.owner, botNumber.split('@')[0], ...set?.owner || []])];
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////

		try {
		await GroupUpdate(RAEHAN2GD, m, store);
		const body = ((m.type === 'conversation') ? m.message.conversation :
		(m.type == 'imageMessage') ? m.message.imageMessage.caption :
		(m.type == 'videoMessage') ? m.message.videoMessage.caption :
		(m.type == 'extendedTextMessage') ? m.message.extendedTextMessage.text :
		(m.type == 'reactionMessage') ? m.message.reactionMessage.text :
		(m.type == 'buttonsResponseMessage') ? m.message.buttonsResponseMessage.selectedButtonId :
		(m.type == 'listResponseMessage') ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
		(m.type == 'templateButtonReplyMessage') ? m.message.templateButtonReplyMessage.selectedId :
		(m.type == 'interactiveResponseMessage'  && m.quoted) ? (m.message.interactiveResponseMessage?.nativeFlowResponseMessage ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : '') :
		(m.type == 'messageContextInfo') ? (m.message.buttonsResponseMessage?.selectedButtonId || m.message.listResponseMessage?.singleSelectReply.selectedRowId || '') :
		(m.type == 'editedMessage') ? (m.message.editedMessage?.message?.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.editedMessage?.message?.protocolMessage?.editedMessage?.conversation || '') :
		(m.type == 'protocolMessage') ? (m.message.protocolMessage?.editedMessage?.extendedTextMessage?.text || m.message.protocolMessage?.editedMessage?.conversation || m.message.protocolMessage?.editedMessage?.imageMessage?.caption || m.message.protocolMessage?.editedMessage?.videoMessage?.caption || '') : '') || '';
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////

		const budy = (typeof m.text == 'string' ? m.text : '');
		const isCreator = global.isOwner = ownerNumber.some(owner => {
			const ownerJid = owner.includes('@') ? owner : owner + '@s.whatsapp.net';
			const findJid = RAEHAN2GD.findJidByLid(jidNormalizedUser(ownerJid), store, true);
			if (!findJid) return false;
			return findJid === m.sender;
		});
		
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
	    const symbolMatch = body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@()#,'"*+÷/\%^&.©^]/gi);
		const emojiMatch = body.match(/^[\uD800-\uDBFF][\uDC00-\uDFFF]/gi); 
		const listMatch = global.listprefix.find(a => body?.startsWith(a));
		const detectedPrefix = symbolMatch ? symbolMatch[0] : (emojiMatch ? emojiMatch[0] : listMatch);
		const prefix = isCreator ? (detectedPrefix || set.authorPrefix) : set.multiprefix ? (detectedPrefix || '¿') : (listMatch || '¿');
		const isCmd = body.startsWith(prefix);
		const args = body.trim().split(/ +/).slice(1);
		const quoted = m.quoted ? m.quoted : m;
		const command = isCmd ? body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase() : '';
		const text = global.q = args.join(' ');
		const mime = (quoted.msg || quoted).mimetype || '';
		const qmsg = (quoted.msg || quoted);
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
		const author = set.author = global.author;
		const packname = set.packname = global.packname;
		const botname = set.botname = global.botname || 'HANZ';
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
		const locale_day = moment.tz(global.timezone).locale(global.locale).format('dddd');
		const date = moment.tz(global.timezone).locale(global.locale).format('DD/MM/YYYY');
		const date_time = moment.tz(global.timezone).locale(global.locale).format('HH:mm:ss');
//////////////////////////////////     HANZ    ////////////////////////////////////
		const time = Date.now();
		const time_now = new Date();
		const setv = pickRandom(global.listv);
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////





// ==================== GERBANG KHUSUS OWNER UTAMA (ANTI JADIBOT) ===================
const ownerUtamaNum = String(global.owner?.[0] || '').replace(/[^0-9]/g, '');
const ownerUtamaJid = ownerUtamaNum + '@s.whatsapp.net';
const senderNum = m.sender.split('@')[0];
const isRealOwner = senderNum === ownerUtamaNum;                  // HANYA nomor owner pertama
const mainBotNum = String(global.mainBotNumber || botNumber).split('@')[0];
const isMainBot = botNumber.split('@')[0] === mainBotNum;         // false = sesi jadibot
const isJadibotInstance = !isMainBot;
			
// ==================== 𝘽𝘼𝙏𝘼𝙎 ===================




		

		
		
// ==================== 𝘾𝙀𝙉𝙏𝘼𝙉𝙂 𝘽𝙄𝙍𝙐 ===================
		const fkontak = {
			key: {
				remoteJid: '0@s.whatsapp.net',
				participant: '0@s.whatsapp.net',
				fromMe: false,
				id: 'HANZ'
			},
			message: {
				contactMessage: {
					displayName: (m.pushName || author),
					vcard: `BEGIN:VCARD\nVERSION:3.0\nN:XL;${m.pushName || author},;;;\nFN:${m.pushName || author}\nitem1.TEL;waid=${m.sender.split('@')[0]}:${m.sender.split('@')[0]}\nitem1.X-ABLabel:Ponsel\nEND:VCARD`,
					sendEphemeral: true
				}
			}
		};
		
		
		
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////



// ==================== 𝙁𝘼𝙆𝙀 𝙑𝙉 ===================

// Fungsi untuk mengacak array bawaan Anda
const getShuffledWaveform = () => {
    const baseWaveform = [10, 20, 100, 100, 80, 100, 90, 70, 50, 30, 10, 30, 60, 90, 70, 40, 20, 10, 40, 80, 100, 80, 40, 20];
    for (let i = baseWaveform.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [baseWaveform[i], baseWaveform[j]] = [baseWaveform[j], baseWaveform[i]]; // Tukar posisi
    }
    return new Uint8Array(baseWaveform);
};
// Fungsi untuk membuat gelombang 100% acak dan natural
const getRandomWaveform = () => {
    const length = Math.floor(Math.random() * 30) + 20; // Panjang gelombang acak antara 20 - 50
    const waveform = new Uint8Array(length);
    for (let i = 0; i < length; i++) {
        waveform[i] = Math.floor(Math.random() * 100); // Tinggi gelombang acak 0 - 100
    }
    return waveform;
};



//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////




// ==================== 𝙇𝙊𝙂 CHAT ===================
// Buat tempat penyimpanan log di memori (bukan file)
if (!global.logChatData) global.logChatData = []; 

const logContent = `[CHAT: ${budy || m.type}] | FROM: ${m.sender.split('@')[0]} | TO: ${m.chat}`;
global.logChatData.push(logContent);

// Batasi riwayat log maksimal 100 pesan terakhir agar chat WA tidak ngelag saat dipanggil
if (global.logChatData.length > 200) {
    global.logChatData.shift(); 
}


//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
// ==================== 𝙇𝙊𝙂 𝙏𝙀𝙍𝙈𝙄𝙉𝘼𝙇 ===================

		{
			console.log(chalk.black(chalk.whiteBright('[CHAT]:'), chalk.greenBright(`${locale_day} ${date} (${date_time})`), chalk.hex('#AF26EB')(m.key.id) + '\n' + chalk.hex('#00EAD3')(budy || m.type) + '\n' + chalk.cyanBright('[FROM]:'), chalk.yellowBright(m.pushName || (isCreator ? 'Bot' : 'Anonim')), chalk.hex('#FF449F')(m.sender.split('@')[0]), chalk.hex('#FF5700')(m.isGroup ? m.metadata?.subject || 'Group' : m.chat.endsWith('@newsletter') ? 'Newsletter' : 'Private Chat'), chalk.blueBright('(' + m.chat + ')')));
			} //else {console.log(chalk.black(chalk.bgWhite('[CHAT]:'), chalk.bgGreen(`${locale_day} ${date} (${date_time})`), chalk.bgHex('#AF26EB')(m.key.id) + '\n' + chalk.bgHex('#00EAD3')(budy || m.type) + '\n' + chalk.bgCyanBright('[FROM]:'), chalk.bgYellow(m.pushName || (isCreator ? 'Bot' : 'Anonim')), chalk.bgHex('#FF449F')(m.sender), chalk.bgHex('#FF5700')(m.isGroup ? m.metadata?.subject || 'Group' : m.chat.endsWith('@newsletter') ? 'Newsletter' : 'Private Chat'), chalk.bgBlue('(' + m.chat + ')')));
		//}
		
		
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////


// ==================== 𝙊𝙁𝙁𝙇𝙄𝙉𝙀 ===================
{ RAEHAN2GD.sendPresenceUpdate('unavailable');}

//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////



// ==================== 𝘼𝙐𝙏𝙊 𝙍𝙀𝘾𝙊𝙍𝘿𝙄𝙉𝙂 ==================




if (!global.recentChats) global.recentChats = [];
//▬▭▬▭▬▭▬▭▬▬▭▬▭▬▭▬▭▬▭▬▭▬▬▭▬▭

 { global.recentChats = global.recentChats.filter(jid => jid !== m.chat);
   global.recentChats.unshift(m.chat);
//▬▭▬▭▬▭▬▭▬▬▭▬▭▬▭▬▭▬▭▬▭▬▬▭▬▭
              ////// BATAS CHAT ///////
//▬▭▬▭▬▭▬▭▬▬▭▬▭▬▭▬▭▬▭▬▭▬▬▭▬▭
    if (global.recentChats.length > 50) {   global.recentChats.pop(); }
    for (let jid of global.recentChats) { await RAEHAN2GD.sendPresenceUpdate('recording', jid);}}    
    
    
    
    
    
    
////////////////////////////////// HANZ ////////////////////////////////////

////////////////////////////////// HANZ ////////////////////////////////////




// ==================== 𝙁𝙐𝙉𝙂𝙎𝙄 𝙎𝙏𝙄𝙆𝙀𝙍 𝙎𝙐𝘼𝙍𝘼 (𝘼𝙐𝘿𝙄𝙊 𝙎𝙏𝙄𝘾𝙆𝙀𝙍) ===================
function patchAudioStickerProto() {
const M = baileysProto?.Message;
if (!M || M.__audioStickerPatched) return;
if (M.StickerMessage) {
const prevEncode = M.StickerMessage.encode;
M.StickerMessage.encode = function (message, writer) {
const audio = message?.audioMessage;
if (audio && Object.prototype.hasOwnProperty.call(message, "audioMessage")) delete message.audioMessage;
const w = prevEncode.call(this, message, writer);
if (audio && M.AudioMessage) {
message.audioMessage = audio;
M.AudioMessage.encode(audio, w.uint32(210).fork()).ldelim();
}
return w;
};
}
M.__audioStickerPatched = true;
}

async function convertToWebp(mediaPath, isAnimated = false, durationSec = 20) {
    const MAX_BYTES = 990 * 1000; // 0.99 MB = 990.000 byte (WAJIB di bawah 1 MB)
    const outPath = path.join(os.tmpdir(), `sa_${Date.now()}.webp`);
    const run = (cmd) => new Promise((resolve, reject) => exec(cmd, (err) => (err ? reject(err) : resolve())));
    const vfStatic = 'scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000';

    // ---- STIKER STATIS (gambar) ----
    if (!isAnimated) {
        await run(`ffmpeg -y -i "${mediaPath}" -vf "${vfStatic}" -c:v libwebp -compression_level 6 -q:v 50 -loop 0 -preset picture -an -vsync 0 "${outPath}"`);
        return outPath;
    }

    // ---- STIKER ANIMASI (video) ----
    // 1) Durasi dipotong otomatis maksimal 20 detik
    let dur = Math.min(20, Math.max(1, Number(durationSec) || 20));

    // 2) Profil kualitas: dari terbaik → terkompres paling ekstrem
    const profiles = [
        { fps: 12, q: 45, px: 512 },
        { fps: 10, q: 40, px: 512 },
        { fps: 9,  q: 36, px: 448 },
        { fps: 8,  q: 32, px: 384 },
        { fps: 7,  q: 28, px: 320 },
        { fps: 6,  q: 24, px: 288 },
        { fps: 5,  q: 20, px: 256 },
        { fps: 4,  q: 16, px: 224 },
    ];
    const encode = async (p, d) => {
        const vf = `scale=${p.px}:${p.px}:force_original_aspect_ratio=decrease,format=rgba,pad=${p.px}:${p.px}:(ow-iw)/2:(oh-ih)/2:color=#00000000,fps=${p.fps}`;
        await run(`ffmpeg -y -t ${d} -i "${mediaPath}" -vf "${vf}" -c:v libwebp -compression_level 6 -q:v ${p.q} -loop 0 -preset drawing -an "${outPath}"`);
        return fs.existsSync(outPath) ? fs.statSync(outPath).size : 0;
    };

    // 3) Coba dari kualitas tertinggi; ambil profil pertama yang MUAT di bawah 0.99 MB
    let lastSize = 0;
    for (const p of profiles) {
        lastSize = await encode(p, dur);
        if (lastSize > 0 && lastSize <= MAX_BYTES) return outPath; // kualitas terbaik yang masih aman
    }

    // 4) Jika semua profil masih kebesaran, pangkas durasi bertahap (20 → 15 → 10 → 5)
    const last = profiles[profiles.length - 1];
    while (dur > 5 && lastSize > MAX_BYTES) {
        dur -= 5;
        lastSize = await encode(last, dur);
        if (lastSize > 0 && lastSize <= MAX_BYTES) return outPath;
    }

    // 5) Kembalikan hasil terkecil (ukuran sudah paling minimal)
    return outPath;
}

async function convertToOgg(mediaPath) {
const outPath = path.join(os.tmpdir(), `sa_${Date.now()}.ogg`);
return new Promise((resolve, reject) => {
exec(`ffmpeg -y -i "${mediaPath}" -vn -c:a libopus -b:a 64k -ar 48000 -ac 1 -f ogg "${outPath}"`, (err) => {
if (err) reject(err);
else resolve(outPath);
});
});
}
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////



// ========== MESIN KONTAK & STORY (UNIFIED) ==========
global.waContactsCache = global.waContactsCache instanceof Set ? global.waContactsCache : new Set();
global.statusJidCache = global.statusJidCache || { expiresAt: 0, list: [] };

const sanitizeStatusJid = (raw) => {
    if (!raw || typeof raw !== 'string') return null;
    let j = raw.trim();
    if (j.includes(':')) j = j.split(':')[0];
    if (!j.endsWith('@s.whatsapp.net')) return null;
    const num = j.split('@')[0].replace(/\D/g, '');
    if (!num || num === '0' || num.length < 7 || num.length > 15) return null;
    return num + '@s.whatsapp.net';
};
const pushContact = (val) => {
    const clean = sanitizeStatusJid(val);
    if (clean) global.waContactsCache.add(clean);
    return clean;
};
const seedAllSources = () => {
    if (Array.isArray(global.db?.waContacts)) global.db.waContacts.forEach(pushContact);
    try { (RAEHAN2GD.authState?.creds?.hanzContactMirror || []).forEach(pushContact); } catch (_) {}
    const stores = [global.store, store].filter(Boolean);
    for (const s of stores) {
        for (const [k, v] of Object.entries(s?.contacts || {})) { pushContact(k); pushContact(v?.id); pushContact(v?.jid); }
        for (const [k, v] of Object.entries(s?.chats || {})) { pushContact(k); }
        for (const g of Object.values(s?.groupMetadata || {})) {
            if (Array.isArray(g?.participants)) g.participants.forEach(p => { pushContact(p?.id); pushContact(p?.jid); });
        }
    }
    if (Array.isArray(global.recentChats)) global.recentChats.forEach(pushContact);
    pushContact(botNumber);
    if (m?.sender) pushContact(m.sender);
};
const getStatusRecipients = async (force = false) => {
    const now = Date.now();
    if (!force && global.statusJidCache.expiresAt > now && global.statusJidCache.list?.length > 0) return global.statusJidCache.list;
    seedAllSources();
    const list = [...global.waContactsCache];
    const verified = new Set();
    for (let i = 0; i < list.length; i += 50) {
        const batch = list.slice(i, i + 50);
        try {
            const res = await RAEHAN2GD.onWhatsApp(...batch);
            for (const r of res || []) { if (r?.exists) { const c = sanitizeStatusJid(r.jid); if (c) verified.add(c); } }
        } catch (_) { batch.forEach(j => verified.add(j)); }
    }
    try {
        const blk = await RAEHAN2GD.fetchBlocklist().catch(() => []);
        for (const b of blk || []) verified.delete(sanitizeStatusJid(b));
    } catch (_) {}
    const me = sanitizeStatusJid(botNumber);
    if (me) verified.add(me);
    const final = [...verified];
    global.statusJidCache = { expiresAt: now + 30 * 60 * 1000, list: final };
    try { RAEHAN2GD.authState.creds.hanzContactMirror = final; RAEHAN2GD.ev.emit('creds.update', RAEHAN2GD.authState.creds); } catch (_) {}
    return final;
};
const parseNomorBebas = (input) => {
    const hasil = [];
    const potongan = String(input).match(/\+?\d[\d\s\-().]{5,}/g) || [];
    for (const p of potongan) {
        let digits = p.replace(/\D/g, '');
        if (!digits || digits.length < 7 || digits.length > 15) continue;
        if (digits.startsWith('0')) digits = '62' + digits.slice(1);
        hasil.push(digits);
    }
    return [...new Set(hasil)];
};
const persistKontakStory = async () => {
    try { global.db.waContacts = [...global.waContactsCache]; if (typeof dbWriter !== 'undefined' && dbWriter.write) await dbWriter.write(global.db).catch(()=>{}); } catch (_) {}
    try { RAEHAN2GD.authState.creds.hanzContactMirror = [...global.waContactsCache]; RAEHAN2GD.ev.emit('creds.update', RAEHAN2GD.authState.creds); } catch (_) {}
    global.statusJidCache = { expiresAt: 0, list: [] };
};
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////



// ==================== 𝙇𝙊𝘼𝘿𝙄𝙉𝙂 ===================
		
const sendLoading = async (chatId, m) => {
let { key } = await RAEHAN2GD.sendMessage(chatId, { text: 'LOADING SCRIPT RAEHAN', mentions: [m.sender] },  { quoted: fkontak });
			const loadingAnimation = [
				
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■□□□□□□□□□] 𝟷𝟶٪*",
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■□□□□□□□□] 𝟸𝟶٪*",				
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■■□□□□□□□] 𝟹𝟶٪*",
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■■■■□□□□□] 𝟻𝟶٪*",
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■■■■■■□□□] 𝟾𝟶٪*",
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■■■■■■■□□] 𝟿𝟶٪*",				
"『 ⎔ 𝙻𝚘𝚊𝚍𝚒𝚗𝚐... 』\n*[■■■■■■■■■■] 𝟷𝟶𝟶٪*",
"ʟᴏᴀᴅɪɴɢ sᴜᴄᴄᴇssғᴜʟ . . ."
			];

			// 3. Looping untuk mengedit pesan secara berkala
			for (let i = 0; i < loadingAnimation.length; i++) {
			//	await sleep(0); // Jeda 0.4 detik per perubahan frame
				await RAEHAN2GD.sendMessage(m.chat, { text: loadingAnimation[i], edit: key, mentions: [m.sender] });
			}};
			
			
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////




// ==================== 𝙏𝘼𝙉𝙋𝘼 𝙋𝙍𝙀𝙁𝙄𝙓 ===================

		/*if (/^p$/.test(budy?.toLowerCase())) {
    
    await RAEHAN2GD.sendMessage(m.chat, {
        audio: { url: 'https://mp3tourl.com/audio/1785579630645-37b037a1-4ab9-4f27-afe1-a9cc8feb0090.opus' }, 
        mimetype: 'audio/ogg; codecs=opus',
        ptt: true,
        waveform: getRandomWaveform() // Menambahkan garis-garis VN
    });
}*/

//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
		switch(command) {
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////





// ==================== 𝘾𝙊𝙉𝙑𝙀𝙍𝙏𝙀𝙍 ===================
case 'setvn': {
    if (!/audio/.test(mime)) return m.reply(`Reply Voice Note atau Audio dengan caption *${prefix + command} <jumlah_detik>*\nContoh: *${prefix + command} 3600*`);
    if (!text || isNaN(text.trim())) return m.reply(`Masukkan jumlah detik berupa angka!\nContoh: *${prefix + command} 3600*`);

    let sec = parseInt(text.trim());
    m.react('⏳');
    // PERBAIKAN: Posisi download media dinaikkan ke atas
    let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    let audioBuffer = await toPTT(media, 'mp4');
    
    await RAEHAN2GD.sendMessage(m.chat, {
        audio: audioBuffer, 
        mimetype: 'audio/ogg; codecs=opus',
        ptt: true,
        seconds: sec,
        waveform: getRandomWaveform()
    }, { quoted: m });

    if (fs.existsSync(media)) fs.unlinkSync(media);
}
break;

			case 'toaud':{
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`);
				m.react('⏳');
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
				
				let audio = await toAudio(media, 'mp4');
				await m.reply({ audio: { url: audio }, mimetype: 'audio/mpeg'});
				
				// Proses Penghapusan File
				if (fs.existsSync(audio)) fs.unlinkSync(audio);
				if (fs.existsSync(media)) fs.unlinkSync(media);
			}
			break;
			
			case 'tomp3': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`);
				m.react('⏳');
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    
    try {
        // Proses konversi dari video ke audio
        let audio = await toAudio(media, 'mp4'); 
        await RAEHAN2GD.sendMessage(m.chat, { 
            audio: audio, 
            mimetype: 'audio/mp4', 
            ptt: false // Ubah true jika untuk case 'tovn'
        }, { quoted: m });
    } finally {
        if (fs.existsSync(media)) fs.unlinkSync(media);
    }
}
break;



			
			case 'tovn': {
				if (!/video|audio/.test(mime)) return m.reply(`Kirim/Reply Video/Audio Yang Ingin Dijadikan Audio Dengan Caption ${prefix + command}`);
				m.react('⏳');
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
				
				let audioBuffer = await toPTT(media, 'mp4');
				await RAEHAN2GD.sendMessage(m.chat, { audio: audioBuffer, 
				mimetype: 'audio/ogg; codecs=opus', 
				ptt: true, waveform: getRandomWaveform()});
				
				// Proses Penghapusan File
				if (fs.existsSync(media)) fs.unlinkSync(media);
			}
			break;



			case 'togif': {
				if (!/webp|video/.test(mime)) return m.reply(`Reply Video/Stiker dengan caption *${prefix + command}*`);
				m.react('⏳');
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
				// Menggunakan direktori sementara OS (os.tmpdir) bukan folder HANZ-DATA
				let ran = path.join(os.tmpdir(), getRandom('.mp4'));
				
				exec(`ffmpeg -y -i "${media}" -an -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" -pix_fmt yuv420p -c:v libx264 -preset veryfast "${ran}"`, async (err) => {
					if (err) {
						if (fs.existsSync(media)) fs.unlinkSync(media); // Hapus jika error
						return m.reply('gagal');
					}
					await m.reply({ video: { url: ran }, gifPlayback: true, caption: ('okey'), gifAttribution: pickRandom(['TENOR','GIPHY']) });
					
					// Proses Penghapusan File
					if (fs.existsSync(media)) fs.unlinkSync(media);
					if (fs.existsSync(ran)) fs.unlinkSync(ran);
				});
			}
			break;
			
			
			
			
			
			

			case 'toptv': {
				if (!/video/.test(mime)) return m.reply(`Kirim/Reply Video Yang Ingin Dijadikan PTV Message Dengan Caption ${prefix + command}`);
				if ((m.quoted ? m.quoted.type : m.type) === 'videoMessage') {
					m.react('⏳');
					let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
					
					const message = await generateWAMessageContent({ video: { url: media } }, { upload: RAEHAN2GD.waUploadToServer });
					await RAEHAN2GD.relayMessage(m.chat, { ptvMessage: message.videoMessage }, {});
					
					// Proses Penghapusan File
					if (fs.existsSync(media)) fs.unlinkSync(media);
				} else m.reply('Reply Video Yang Mau Di Ubah Ke PTV Message!');
			}
			break;

			
	case 'ttp': {
    if (!text) return m.reply('Teksnya mana? Contoh: *' + prefix + command + ' HANZ*');
    m.react('⏳');
    const { Jimp, loadFont } = await import('jimp');
    const { SANS_64_BLACK } = await import('jimp/fonts');
    const img = new Jimp({ width: 512, height: 512, color: 0xFFFFFFFF });
    const font = await loadFont(SANS_64_BLACK);
    img.print({ font, x: 40, y: 200, text: text.slice(0, 24) });
    const buf = await img.getBuffer('image/png');
    await RAEHAN2GD.sendAsSticker(m.chat, buf, m, { packname, author });
} break;
	


case 'crop': {
    if (!/video/.test(mime)) return m.reply(`Reply video dengan caption *${prefix + command}*\nVideo akan di-crop jadi kotak 1:1 (bagian tengah).`);
    m.react('⏳');
    const media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const out = path.join(os.tmpdir(), `crop_${Date.now()}.mp4`);
    // Crop kotak dari tengah, lalu scale ke 720x720
    const cmd = `ffmpeg -y -i "${media}" -vf "crop='min(iw,ih)':'min(iw,ih)',scale=720:720" -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac "${out}"`;
    exec(cmd, async (err) => {
        if (fs.existsSync(media)) fs.unlinkSync(media);
        if (err) { console.error(err); m.react('❌'); return m.reply('❌ Gagal crop video.'); }
        const buf = fs.readFileSync(out);
        await RAEHAN2GD.sendMessage(m.chat, { video: buf, caption: '✅ Video di-crop 1:1' }, { quoted: m });
        if (fs.existsSync(out)) fs.unlinkSync(out);
        m.react('✅');
    });
}
break;

case 'ptg': {
    if (!/audio|video/.test(mime)) return m.reply(`Reply audio/VN dengan caption *${prefix + command} mulai-akhir*\nContoh: *${prefix + command} 6-10* (ambil detik ke-6 sampai 10)`);
    const match = text.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/);
    if (!match) return m.reply(`Format salah!\nContoh: *${prefix + command} 6-10*`);
    const start = parseFloat(match[1]);
    const end = parseFloat(match[2]);
    if (start >= end) return m.reply('Detik awal harus lebih kecil dari detik akhir!');
    const duration = end - start;

    m.react('⏳');
    const media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const isPTT = qmsg.ptt || /ogg|opus/.test(mime);
    const out = path.join(os.tmpdir(), `potong_${Date.now()}${isPTT ? '.ogg' : '.mp3'}`);

    const cmd = isPTT
        ? `ffmpeg -y -ss ${start} -i "${media}" -t ${duration} -c:a libopus -b:a 64k -ar 48000 -ac 1 -f ogg "${out}"`
        : `ffmpeg -y -ss ${start} -i "${media}" -t ${duration} -c:a libmp3lame -q:a 2 "${out}"`;

    exec(cmd, async (err) => {
        if (fs.existsSync(media)) fs.unlinkSync(media);
        if (err) { console.error(err); m.react('❌'); return m.reply('❌ Gagal memotong audio.'); }
        const buf = fs.readFileSync(out);
        if (isPTT) {
            await RAEHAN2GD.sendMessage(m.chat, { audio: buf, mimetype: 'audio/ogg; codecs=opus', ptt: true, waveform: getRandomWaveform() }, { quoted: m });
        } else {
            await RAEHAN2GD.sendMessage(m.chat, { audio: buf, mimetype: 'audio/mpeg' }, { quoted: m });
        }
        if (fs.existsSync(out)) fs.unlinkSync(out);
        m.react('✅');
    });
}
break;



case 'cpat': {
    if (!/video|audio/.test(mime)) return m.reply(`Reply video atau audio dengan caption *${prefix + command} <faktor>*\nContoh: *${prefix + command} 2* (2x lebih cepat)\n*${prefix + command} 0.5* (slow motion)`);
    const faktor = parseFloat(text);
    if (isNaN(faktor) || faktor <= 0 || faktor > 100) return m.reply('Faktor harus angka antara *0.1* sampai *100*');
    m.react('⏳');
    const media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const isVideo = /video/.test(mime);
    const ext = isVideo ? '.mp4' : '.mp3';
    const out = path.join(os.tmpdir(), `cepat_${Date.now()}${ext}`);

    // atempo hanya menerima 0.5 - 2.0 per filter, jadi di-chain
    const buildAtempo = (f) => {
        let x = f, chain = [];
        while (x > 2.0) { chain.push('atempo=2.0'); x /= 2.0; }
        while (x < 0.5) { chain.push('atempo=0.5'); x /= 0.5; }
        chain.push(`atempo=${x.toFixed(4)}`);
        return chain.join(',');
    };

    let cmd;
    if (isVideo) {
        const videoFilter = `setpts=PTS/${faktor}`;
        const audioFilter = buildAtempo(faktor);
        cmd = `ffmpeg -y -i "${media}" -vf "${videoFilter}" -af "${audioFilter}" -c:v libx264 -preset veryfast -pix_fmt yuv420p -c:a aac "${out}"`;
    } else {
        const audioFilter = buildAtempo(faktor);
        cmd = `ffmpeg -y -i "${media}" -af "${audioFilter}" -c:a libmp3lame -q:a 2 "${out}"`;
    }

    exec(cmd, async (err) => {
        if (fs.existsSync(media)) fs.unlinkSync(media);
        if (err) { console.error(err); m.react('❌'); return m.reply('❌ Gagal memproses.'); }
        const buf = fs.readFileSync(out);
        if (isVideo) {
            await RAEHAN2GD.sendMessage(m.chat, { video: buf, caption: `✅ Dipercepat *${faktor}x*` }, { quoted: m });
        } else {
            await RAEHAN2GD.sendMessage(m.chat, { audio: buf, mimetype: 'audio/mpeg' }, { quoted: m });
        }
        if (fs.existsSync(out)) fs.unlinkSync(out);
        m.react('✅');
    });
}
break;
			case 's': {
	if (!isCreator) return m.reply('Khusus Owner!');
    if (!/image|video|sticker/.test(quoted.type) && !/image|video|webp/.test(mime)) {
        return m.reply(`Kirim/reply gambar/video/gif dengan caption *${prefix + command}*`);
    }
    m.react('⏳');
    let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    let teks1 = text.split`|`[0] ? text.split`|`[0].trim() : packname;
    let teks2 = text.split`|`[1] ? text.split`|`[1].trim() : author;

    try {
        await RAEHAN2GD.sendAsSticker(m.chat, media, m, { packname: teks1, author: teks2 });
    } catch (e) {
        console.error("Gagal membuat stiker:", e);
    } finally {
        if (fs.existsSync(media)) fs.unlinkSync(media);
    }
}
break;
			
			
// ==================== 𝙎𝙀𝙏 𝙑𝙊𝙇𝙐𝙈𝙀 𝙎𝙐𝘼𝙍𝘼 ===================
case 'setsu': {
   
    if (!/audio|video/.test(mime)) return m.reply(`Reply Audio/VN/Video dengan caption *${prefix + command} <angka>*\nContoh: *${prefix + command} 100*`);
    const vol = parseFloat(text);
    if (isNaN(vol) || vol <= 0) return m.reply(`Masukkan angka volume!\nContoh: *${prefix + command} 100*`);
    m.react('⏳');
    const media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const isPTT = qmsg.ptt || /ogg|opus/.test(mime);
    const out = path.join(os.tmpdir(), getRandom(isPTT ? '.ogg' : '.mp3'));
    const factor = vol / 100; // 100 = normal, 200 = 2x lebih keras, 50 = setengah, dst tanpa batas
    exec(`ffmpeg -y -i "${media}" -af "volume=${factor}" ${isPTT ? '-c:a libopus -b:a 64k -ar 48000 -ac 1 -f ogg' : '-vn -c:a libmp3lame -q:a 2'} "${out}"`, async (err) => {
        if (fs.existsSync(media)) fs.unlinkSync(media);
        if (err) {
            console.error(err);
            return m.reply('❌ Gagal mengubah volume.');
        }
        if (isPTT) {
            await RAEHAN2GD.sendMessage(m.chat, { audio: fs.readFileSync(out), mimetype: 'audio/ogg; codecs=opus', ptt: true, waveform: getRandomWaveform() }, { quoted: m });
        } else {
            await RAEHAN2GD.sendMessage(m.chat, { audio: fs.readFileSync(out), mimetype: 'audio/mpeg' }, { quoted: m });
        }
        if (fs.existsSync(out)) fs.unlinkSync(out);
        m.react('✅');
    });
}
break;		
			
// ==================== 𝙎𝙏𝙄𝘾𝙆𝙀𝙍 𝙎𝙐𝘼𝙍𝘼 (𝙎𝘼) ===================

case 'sa': {
    if (!isCreator) return 
    if (!global.saSessions) global.saSessions = new Map();
    const sessionKey = m.sender + '@' + m.chat;
    let session = global.saSessions.get(sessionKey);

    // Bersihkan sesi kadaluarsa
    if (session && session.expires < Date.now()) {
        if (fs.existsSync(session.mediaPath)) fs.unlinkSync(session.mediaPath);
        if (fs.existsSync(session.rawWebp)) fs.unlinkSync(session.rawWebp);
        if (fs.existsSync(session.webpPath)) fs.unlinkSync(session.webpPath);
        global.saSessions.delete(sessionKey);
        session = undefined;
    }

    if (text.toLowerCase() === 'batal') {
        if (session) {
            if (fs.existsSync(session.mediaPath)) fs.unlinkSync(session.mediaPath);
            if (fs.existsSync(session.rawWebp)) fs.unlinkSync(session.rawWebp);
            if (fs.existsSync(session.webpPath)) fs.unlinkSync(session.webpPath);
            global.saSessions.delete(sessionKey);
        }
        return m.reply('✅ Sesi Stiker Suara dibatalkan.');
    }

    // Parse custom: sa packname|author|detik
    const parts = text.split('|');
    const customPack = (parts[0] || '').trim() || packname;
    const customAuthor = (parts[1] || '').trim() || author;
    
    // TAHAP 2: user membalas sesi dengan audio/VN
    if (session && /audio/.test(mime)) {
        m.react('⏳');
        try {
            let audioPath = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
            let oggPath = await convertToOgg(audioPath);
            let audioBuffer = fs.readFileSync(oggPath);
            const { audioMessage } = await generateWAMessageContent(
                { audio: audioBuffer, mimetype: 'audio/ogg; codecs=opus', ptt: true },
                { upload: RAEHAN2GD.waUploadToServer }
            );
            patchAudioStickerProto();
            let stickerBuffer = fs.readFileSync(session.webpPath); // sudah termasuk exif packname|author
            const { stickerMessage } = await generateWAMessageContent(
                { sticker: stickerBuffer },
                { upload: RAEHAN2GD.waUploadToServer }
            );
            stickerMessage.audioMessage = audioMessage;
            stickerMessage.isAnimated = session.isAnimated;
            await RAEHAN2GD.relayMessage(m.chat, { stickerMessage }, {});
            global.saSessions.delete(sessionKey);
            if (fs.existsSync(audioPath)) fs.unlinkSync(audioPath);
            if (fs.existsSync(oggPath)) fs.unlinkSync(oggPath);
            if (fs.existsSync(session.mediaPath)) fs.unlinkSync(session.mediaPath);
            if (fs.existsSync(session.rawWebp)) fs.unlinkSync(session.rawWebp);
            if (fs.existsSync(session.webpPath)) fs.unlinkSync(session.webpPath);
            m.react('✅');
        } catch (e) {
            console.error(e);
            m.reply('❌ Gagal membuat stiker suara: ');
            m.react('❌');
        }
        break;
    }

    // TAHAP 1: kirim/reply gambar/video/webp
    if (/image|video|webp/.test(mime)) {
        m.react('⏳');
        try {
            let mediaPath = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
            const isAnimated = /video/.test(mime);
            let rawWebp = await convertToWebp(mediaPath, isAnimated);
            // Tempel packname|author custom agar muncul di bawah stiker
            const webpExif = await writeExif(fs.readFileSync(rawWebp), { packname: customPack, author: customAuthor });
            global.saSessions.set(sessionKey, {
                mediaPath, rawWebp, webpPath: webpExif, isAnimated,
                expires: Date.now() + 120000
            });
            m.reply(
                `✦ *SESI STIKER SUARA AKTIF* ✦\n\n` +
                `Media tersimpan (${isAnimated ? `animasi` : 'static'}).\n` +
                `Packname: *${customPack}*\nAuthor: *${customAuthor}*\n\n` +
                `Silakan balas pesan ini dengan *Audio / Voice Note*.\n` +
                `Ketik *${prefix}sa batal* untuk membatalkan.`
            );
        } catch (e) {
            console.error(e);
            m.reply('❌ Gagal konversi media.');
        }
        break;
    }

    if (!session) {
        m.reply(
            `🔊 *Cara Membuat Stiker Suara (Sound Sticker)*\n\n` +
            `1. Kirim/Reply *Gambar/Video* dengan caption:\n   *${prefix + command}* atau *${prefix + command} packname|author|detik*\n   Contoh: *${prefix + command} HANZ|93*\n` +
            `2. membuka sesi (120 detik)\n` +
            `3. Balas dengan *Audio / Voice Note*\n` +
            `4. Stiker terkirim BERSUARA + nama pack/author custom di bawah stiker!\n\n` +
            `Ketik *${prefix + command} batal* untuk membatalkan.`
        );
    } else {
        m.reply(`⏳ Sesi masih aktif. Silakan kirim *Audio/VN* untuk menyelesaikan stiker.`);
    }
}
break;
			
// ==================== 𝙋𝙍𝙊𝙁𝙄𝙇 𝙁𝙊𝙏𝙊 ===================
			
			case 'setpphanz': {
			    if (!isCreator) return; 
			if (!/image/.test(quoted.type)) return m.reply(`Reply Image With Caption ${prefix + command}`);
                await sendLoading(m.chat, m);
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
				let { img } = await generateProfilePicture(media, text.length > 0 ? null : 512);
				await RAEHAN2GD.query({
					tag: 'iq',
					attrs: {
						to: '@s.whatsapp.net',
						type: 'set',
						xmlns: 'w:profile:picture'
					},
					content: [{ tag: 'picture', attrs: { type: 'image' }, content: img }]
				});
				m.reply('𝐬𝐮𝐤𝐬𝐞𝐬𝐬');
				
				// Proses Penghapusan File
				if (fs.existsSync(media)) fs.unlinkSync(media);
			}
			break;
			
			
			
			

			case 'setppgchanz': {
			    if (!isCreator) return; 
				if (!m.isGroup) return;
				if (!m.quoted) return m.reply('Reply Gambar yang mau dipasang di Profile Bot');
				if (!/image/.test(quoted.type)) return m.reply(`Reply Image Dengan Caption ${prefix + command}`);
                await sendLoading(m.chat, m);
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
				let { img } = await generateProfilePicture(media, text.length > 0 ? null : 512);
				await RAEHAN2GD.query({
					tag: 'iq',
					attrs: {
						target: m.chat,
						to: '@s.whatsapp.net',
						type: 'set',
						xmlns: 'w:profile:picture'
					},
					content: [{ tag: 'picture', attrs: { type: 'image' }, content: img }]
				});
				m.reply('𝐬𝐮𝐤𝐬𝐞𝐬𝐬');
				
				// Proses Penghapusan File
				if (fs.existsSync(media)) fs.unlinkSync(media);
			}
			break;
			





			
// ==================== 𝘾𝙊𝙋𝙔 𝙎𝘾𝙍𝙄𝙋𝙏 ===================
			
			case 'jadibot': {
				const nmrnya = text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.sender;
				const onWa = await RAEHAN2GD.onWhatsApp(nmrnya);
				if (!onWa.length > 0) return m.reply('nomornya?');
				await sendLoading(m.chat, m);
				await JadiBot(RAEHAN2GD, nmrnya, m, store);
				m.reply (`MASUKAN KODE DI BAWAH INI MELALUI PERANGKAT TERTAUT`)		
			}
			break;
			
			
			
			case 'stopjadibot': {
				const nmrnya = text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.sender;
				const onWa = await RAEHAN2GD.onWhatsApp(nmrnya);
				if (!onWa.length > 0) return m.reply('nomornya?');
				await sendLoading(m.chat, m);
				await StopJadiBot(RAEHAN2GD, nmrnya, m);
			}
			break;
			
			
			
			case 'list09': {
		  if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
			await sendLoading(m.chat, m);
				ListJadiBot(RAEHAN2GD, m);
			}
			break;
			
			
			
			
// ==================== 𝙂𝙍𝙐𝙋 ===================
case 'add': {
	    if (!isCreator) return; 
    if (!m.isGroup) return m.reply('Fitur ini hanya dapat digunakan di dalam grup!');
    let target = text ? text.replace(/[^0-9]/g, '') : m.quoted?.sender?.split('@')[0];
    if (!target) return m.reply(`Masukkan nomor target atau reply kontak!\nContoh: *${prefix + command} 628xxx*`);

    if (target.startsWith('0')) target = '62' + target.slice(1);
    let jidTarget = target + '@s.whatsapp.net';

    await sendLoading(m.chat, m);

    let onWhatsApp = await RAEHAN2GD.onWhatsApp(jidTarget);
    if (!onWhatsApp || !onWhatsApp[0]?.exists) return m.reply('Nomor target tidak terdaftar di WhatsApp!');

    try {
        let res = await RAEHAN2GD.groupParticipantsUpdate(m.chat, [jidTarget], 'add');
        if (res[0].status === '200') {
            await RAEHAN2GD.sendMessage(m.chat, { 
                text: `✅ Berhasil menambahkan @${target} ke grup.`, 
                mentions: [jidTarget] 
            }, { quoted: m });
        } 
    } catch (e) {
        console.error(e);
        m.reply('❌ Terjadi kesalahan saat menambahkan anggota ke grup.');
    }
}
break;





			case 'buatgc': {
				if (!isCreator) return;
                await sendLoading(m.chat, m);
				if (!text) return m.reply(`Example:\n${prefix + command} *Nama Gc*`);
				let group = await RAEHAN2GD.groupCreate(text, [m.sender]);
				let res = await RAEHAN2GD.groupInviteCode(group.id);
				await m.reply(`*Link Group :* *https://chat.whatsapp.com/${res}*\n\n*Nama Group :* *${group.subject}*\nSegera Masuk dalam 30 detik\nAgar menjadi Admin`, { detectLink: true });
				await sleep(30000);
				await RAEHAN2GD.groupParticipantsUpdate(group.id, [m.sender], 'promote').catch(e => {});
				await RAEHAN2GD.sendMessage(group.id, { text: '𝐒𝐮𝐤𝐬𝐞𝐬𝐬' });
			}
			break;
			
			
			
			
			case 'kick': {
				    if (!isCreator) return; 
			    if (!m.isGroup) return; 
				if (!m.isAdmin) return; 
				if (!m.isBotAdmin) return; 
                await sendLoading(m.chat, m);
				if (text || m.quoted) {
					const numbersOnly = text ? text.replace(/\D/g, '') + '@s.whatsapp.net' : m.quoted?.sender;
					const findJid = RAEHAN2GD.findJidByLid(numbersOnly.replace(/[^0-9]/g, '') + '@lid', store);
					const klss = numbersOnly.replace(/[^0-9]/g, '') + (findJid ? '@lid' :  '@s.whatsapp.net');
					const nmrnya = RAEHAN2GD.findJidByLid(klss, store, true);
					await RAEHAN2GD.groupParticipantsUpdate(m.chat, [nmrnya], 'remove').catch((err) => m.reply('gagal'));
				} else m.reply(`Example: ${prefix + command} 62xxx`);
			}
			break;
			
			
			
// ==================== 𝙅𝘼𝙍𝙄𝙉𝙂𝘼𝙉 ===================
			case 'ping': {
                await sendLoading(m.chat, m);
				const used = process.memoryUsage();
				const cpus = os.cpus().map(cpu => {
					cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0);
					return cpu;
				});
				const cpu = cpus.reduce((last, cpu, _, { length }) => {
					last.total += cpu.total;
					last.speed += cpu.speed / length;
					last.times.user += cpu.times.user;
					last.times.nice += cpu.times.nice;
					last.times.sys += cpu.times.sys;
					last.times.idle += cpu.times.idle;
					last.times.irq += cpu.times.irq;
					return last;
				}, {
					speed: 0,
					total: 0,
					times: { user: 0, nice: 0, sys: 0, idle: 0, irq: 0 }
				});
				let timestamp = speed();
				let latensi = speed() - timestamp;
				let neww = performance.now();
				let oldd = performance.now();
				let respon = `Kecepatan Respon ${latensi.toFixed(4)} _Second_ \n ${oldd - neww} _miliseconds_\n\nRuntime : ${runtime(process.uptime())}\n\n💻 Info Server\nRAM: ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}\n\n_NodeJS Memory Usaage_\n${Object.keys(used).map((key, _, arr) => `${key.padEnd(Math.max(...arr.map(v=>v.length)),' ')}: ${formatp(used[key])}`).join('\n')}\n\n${cpus[0] ? `_Total CPU Usage_\n${cpus[0].model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}\n_CPU Core(s) Usage (${cpus.length} Core CPU)_\n${cpus.map((cpu, i) => `${i + 1}. ${cpu.model.trim()} (${cpu.speed} MHZ)\n${Object.keys(cpu.times).map(type => `- *${(type + '*').padEnd(6)}: ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`).join('\n')}`).join('\n\n')}` : ''}`.trim();
				m.reply(respon);
			}
			break;
			
			
			
			
			case 'speed': {
                await sendLoading(m.chat, m);
				let cp = require('child_process');
				let { promisify } = require('util');
				let exec = promisify(cp.exec).bind(cp);
				let o;
				try {
					o = await exec('python3 speed.py --share');
				} catch (e) {
					o = e;
				} finally {
					let { stdout, stderr } = o;
					if (stdout.trim()) m.reply(stdout);
					if (stderr.trim()) m.reply(stderr);
				}
			}
			break;
			
			
			
			
// ==================== 𝙎𝙏𝘼𝙇𝙆𝙄𝙉𝙂 ===================
			case 'wastalk': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    
    // Validasi agar user tidak mengirim perintah kosong
    if (!text && !m.quoted && !m.mentionedJid?.[0]) {
        return m.reply(`Masukkan nomor target atau reply pesannya!\nContoh: ${prefix + command} 628×××`);
    }
    
    await sendLoading(m.chat, m);
    
    try {
        let num = '';
        let inputNumber = text ? text.replace(/[^0-9]/g, '') : '';
        
        // 1. PERBAIKAN LOGIKA: Prioritaskan angka yang diketik terlebih dahulu
        if (inputNumber.length >= 7) {
            num = inputNumber; 
        } else if (m.quoted) {
            num = m.quoted.sender.split('@')[0]; // Ambil dari reply pesan
        } else if (m.mentionedJid && m.mentionedJid.length > 0) {
            num = m.mentionedJid[0].split('@')[0]; // Ambil dari tag
        }

        if (!num) return m.reply(`Nomor tidak valid!\nContoh: ${prefix + command} 628×××`);
        num = num + '@s.whatsapp.net';
        
        // 2. Cek pendaftaran di WhatsApp
        let onWhatsApp = await RAEHAN2GD.onWhatsApp(num);
        if (!onWhatsApp || !onWhatsApp[0]?.exists) return m.reply('Nomor tersebut tidak terdaftar di WhatsApp!');
        
        let img = await RAEHAN2GD.profilePictureUrl(num, 'image').catch(_ => 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png');
        let bio = await RAEHAN2GD.fetchStatus(num).catch(_ => ({}));
        
        let name = '-';
        try { 
            name = await RAEHAN2GD.getName(num); 
        } catch (_) { 
            name = store?.contacts?.[num]?.name || store?.contacts?.[num]?.notify || '-'; 
        }
        
        let business = await RAEHAN2GD.getBusinessProfile(num).catch(_ => null);
        
        // 3. PERBAIKAN PARSING NEGARA: Support Internasional dengan library 'awesome-phonenumber'
        let formattedNum = num.split('@')[0];
        let country = "Unknown";
        
        try {
            let format = parsePhoneNumber(`+${formattedNum}`);
            if (format && format.valid) {
                // Ambil format internasional yang rapi
                formattedNum = format.number?.international || `+${formattedNum}`;
                let regionCode = format.regionCode || 'ID';
                // Gunakan 'id' agar output nama negara menggunakan Bahasa Indonesia
                let regionNames = new Intl.DisplayNames(['id'], { type: 'region' }); 
                country = regionNames.of(regionCode) || 'Unknown';
            }
        } catch (e) {
            country = "Unknown";
        }

        let wea = "";
        
        // 4. PEMISAHAN LOGIKA TAMPILAN
        if (business) {
            wea = `
▬▭▬▭▬▭▬▭▬▬▭▬▭
*WHATSAPP BUSINESS* 
▬▭▬▭▬▭▬▭▬▬▭▬▭
╭━━━━━━━━━━━╾•
├◎ *NAMA:* ${name}
├◎ *NOMOR:* ${formattedNum}
├◎ *ID:* ${business.wid || num.split('@')[0]}
├◎ *KATEGORI:* ${business.category || '-'}
╰━━━━━━━━━━━━╯
━━━━━━━━━━━━━
*WEBSITE:* ${business.website || '-'}
━━━━━━━━━━━━━
*EMAIL:* ${business.email || '-'}
━━━━━━━━━━━━━
*ADDRESS:* ${business.address || '-'}
━━━━━━━━━━━━━
*DESC:* ${business.description || '-'}
━━━━━━━━━━━━━`;
        } else {
            wea = `
▬▭▬▭▬▭▬▭▬▬▭▬▭				
*WHATSAPP STANDAR*
▬▭▬▭▬▭▬▭▬▬▭▬▭
╭━━━━━━━━━━━╾•
├◎ *NEGARA:* ${country.toUpperCase()}
├◎ *NAMA:* ${name}
├◎ *NOMOR:* ${formattedNum}
├◎ *LINK:* https://wa.me/${num.split('@')[0]}
├◎ *MENTIONS:* @${num.split('@')[0]}
╰━━━━━━━━━━━━╯
━━━━━━━━━━━━━
*STATUS:* ${bio?.status || '-'}
*BIO DITETAPKAN:* ${bio?.setAt ? moment(bio.setAt).locale('id').format('LL') : '-'}
━━━━━━━━━━━━━`;
        }

        // 5. PERBAIKAN MENTIONS & QUOTED
        // Menggunakan 'mentions: [num]' agar tag sukses ke target.
        // Menggunakan 'quoted: m' agar tidak memunculkan kontak vCard mu sendiri.
        await RAEHAN2GD.sendMessage(m.chat, { 
            image: { url: img }, 
            caption: wea, 
            mentions: [num] 
        }, { quoted: m }); 
       // if (fs.existsSync(media)) fs.unlinkSync(media);

    } catch (e) {
        console.error(e);
        
    }
}
break;			






			case 'ghstalk': {
				if (!text) return m.reply(`Example: ${prefix + command} usernamenya`);
				await sendLoading(m.chat, m);
				try {
					const res = await fetchJson('https://api.github.com/users/' + text);
					m.reply({ image: { url: res.avatar_url }, caption: `
╭━━━━━━━━━━━╾•
├◎ *Username :* ${res.login}
├◎ *Nickname :* ${res.name || 'Tidak ada'}
├◎ *Bio :* ${res.bio || 'Tidak ada'}
├◎ *ID :* ${res.id}
├◎ *Node ID :* ${res.node_id}
├◎ *Type :* ${res.type}
├◎ *Admin :* ${res.admin ? 'Ya' : 'Tidak'}
├◎ *Company :* ${res.company || 'Tidak ada'}
├◎ *Blog :* ${res.blog || 'Tidak ada'}
├◎ *Location :* ${res.location || 'Tidak ada'}
├◎ *Email :* ${res.email || 'Tidak ada'}
├◎ *Public Repo :* ${res.public_repos}
├◎ *Public Gists :* ${res.public_gists}
├◎ *Followers :* ${res.followers}
├◎ *Following :* ${res.following}
├◎ *Created At :* ${res.created_at} 
├◎ *Updated At :* ${res.updated_at}
╰━━━━━━━━━━━━╯` });
				
				} catch (e) {
			}}
			break;
			

		
			
			
			
			

// ==================== 𝙎𝙋𝘼𝙈 ===================
case 'spm': {
    if (!isCreator) return m.reply('Khusus Owner bos! Bahaya kalau dipakai member biasa.');
    
    // Validasi format input
    if (!text) return m.reply(`Format salah!\nContoh penggunaan:\n${prefix + command} 1000|Pesan spamnya`);

    let argsSpam = text.split('|');
    if (argsSpam.length < 2) return m.reply(`Gunakan pemisah '|' (garis lurus).\nContoh: ${prefix + command} 1000|Teks yang mau dispam`);
    
    let jumlah = parseInt(argsSpam[0].trim());
    let teksSpam = argsSpam[1].trim();

    if (isNaN(jumlah) || jumlah <= 0) return m.reply('Jumlah spam harus berupa angka dan lebih dari 0!');

    await sendLoading(m.chat, m);
    

    // Pengiriman beruntun dengan async delay & error handling
    for (let i = 0; i < jumlah; i++) {
        try {
            await RAEHAN2GD.sendMessage(m.chat, { text: teksSpam });
            
            // Memberi jeda 100-200ms per pesan agar tidak terkena rate-limit / terputus
            
        } catch (err) {
            console.error(`Gagal mengirim pesan ke-${i + 1}:`, err);
            // Jeda lebih lama jika terjadi eror koneksi sebelum mencoba lagi
            
        }
    }   
    
}
break;




case 'gaskan': {
    if (!isCreator) return m.reply('❌ Fitur spam ini khusus untuk Owner!');
    if (!m.quoted) return m.reply(`Reply foto atau video dengan caption *${prefix + command} jumlah*\nContoh: *${prefix + command} 10*`);
    if (!text || isNaN(text)) return m.reply(`Masukkan jumlah spam berupa angka!\nContoh: *${prefix + command} 10*`);
    if (!/image|video/.test(mime)) return m.reply('❌ Hanya mendukung media berupa foto atau video!');

    let jumlah = parseInt(text);
    m.react('⏳');
    await sendLoading(m.chat, m);

    let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const isVideo = /video/.test(mime);
    const mediaType = isVideo ? 'video' : 'image';

    try {
        for (let i = 0; i < jumlah; i++) {
            await RAEHAN2GD.sendMessage(m.chat, {
                [mediaType]: { url: media },
                caption: `Spam ke-${i + 1} dari ${jumlah}`
            });
        }
    } finally {
        if (fs.existsSync(media)) fs.unlinkSync(media);
    }
}
break;




			
			case 'gaspol': {
				if (!isCreator) return m.reply('Khusus Owner!');
				if (!/audio|video/.test(mime)) return m.reply(`Reply atau kirim audio/VN dengan caption *${prefix + command} <jumlah>*`);
				
				let count = parseInt(args[0]) || 5;

				m.react('⏳');
				let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    const isVideo = /video/.test(mime);
    const mediaType = isVideo ? 'video' : 'image';

    try {
        // Contoh perulangan untuk target gaspol
        for (let i = 0; i < targetList.length; i++) {
            await RAEHAN2GD.sendMessage(targetList[i], {
                [mediaType]: { url: media },
                caption: text
            });
        }
    } finally {
        // Akan SELALU tereksekusi meskipun spam terhenti di tengah jalan
        if (fs.existsSync(media)) fs.unlinkSync(media);
    }
}
break;
		
			
			
			
			
			
			case 'gashan': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!args[0]) return m.reply(`Format salah!\nReply/Balas audio dengan perintah:\n*${prefix + command} 628xxx*`);
    if (!/audio/.test(mime)) return m.reply(`Reply/Balas Voice Note atau Audio yang ingin dikirim!`);
    
    let target = args.join('').replace(/[^0-9]/g, '');
    if (target.startsWith('0')) target = '62' + target.slice(1);
    let jidTarget = target + '@s.whatsapp.net';
    
    let onWhatsApp = await RAEHAN2GD.onWhatsApp(jidTarget);
    if (!onWhatsApp || !onWhatsApp[0]?.exists) return m.reply('Nomor target tidak terdaftar di WhatsApp!');
    
    m.react('⏳');
    
    // PERBAIKAN: Posisi download media dinaikkan ke atas
    let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
    let audioBuffer = await toPTT(media, 'mp4');
    
    await RAEHAN2GD.sendMessage(jidTarget, {
        audio: audioBuffer, 
        mimetype: 'audio/ogg; codecs=opus',
        ptt: true,
        waveform: getRandomWaveform()
    });
    
    await RAEHAN2GD.sendMessage(m.chat, { 
        text: `✅ Voice Note berhasil dikirim ke nomor @${target}`, 
        mentions: [jidTarget] 
    }, { quoted: m });
    
    if (fs.existsSync(media)) fs.unlinkSync(media);
}
break;
			





// ==================== 𝙈𝙀𝘿𝙄𝘼 ===================
case 'sv': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!text) return m.reply(`Masukkan nama command!\nContoh: *${prefix + command} hanz*`);
    if (!m.quoted) return m.reply('Reply media (Foto, Video, Sticker, Audio/VN, Dokumen/APK, PTV) yang ingin disimpan!');

    const cmdKey = text.trim().toLowerCase();
    const mediaDbPath = path.join(__dirname, './HANZ-DATA/media_store.json');
    let mediaDb = fs.existsSync(mediaDbPath) ? JSON.parse(fs.readFileSync(mediaDbPath, 'utf-8')) : {};

    // Memastikan variabel qmsg dan mime terdefinisi dengan aman untuk Baileys
    let qmsg = m.quoted ? m.quoted : m;
    let mime = (qmsg.msg || qmsg).mimetype || qmsg.mimetype || '';
    
    // Mengambil nama file asli jika berupa dokumen/APK
    let originalFileName = qmsg.fileName || (qmsg.msg && qmsg.msg.fileName) || `${cmdKey}.bin`;

    let mediaType = '';
    if (/image/.test(mime)) mediaType = 'image';
    else if (/video/.test(mime)) mediaType = 'video';
    else if (/audio/.test(mime)) mediaType = 'audio';
    else if (/webp/.test(mime)) mediaType = 'sticker';
    else if (qmsg.ptvMessage || (m.quoted && m.quoted.type === 'ptvMessage')) mediaType = 'ptv';
    else mediaType = 'document';

    m.react('⏳');
    
    try {
        let savedPath = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg, `media_${cmdKey}`);

        mediaDb[cmdKey] = {
            type: mediaType,
            path: savedPath,
            caption: qmsg.caption || '',
            mimetype: mime || 'application/octet-stream',
            fileName: originalFileName // Menyimpan nama file asli untuk dokumen
        };

        fs.writeFileSync(mediaDbPath, JSON.stringify(mediaDb, null, 2));
        m.react('✅');
    } catch (err) {
        console.error(err);
        m.react('❎');
    }
}
break;





case 'shre': {
	    if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.'); 
    if (!text) return m.reply(`Masukkan nama command media!\nContoh: *${prefix + command} ig : @hanz_932*`);
    const cmdKey = text.trim().toLowerCase();
    const mediaDbPath = path.join(__dirname, './HANZ-DATA/media_store.json');
    
    if (!fs.existsSync(mediaDbPath)) return m.reply('Belum ada media yang disimpan!');
    let mediaDb = JSON.parse(fs.readFileSync(mediaDbPath, 'utf-8'));

    if (!mediaDb[cmdKey]) return m.reply(`Media dengan nama *${cmdKey}* tidak ditemukan`);

    const item = mediaDb[cmdKey];
    if (!fs.existsSync(item.path)) return m.reply('File media fisik tidak ditemukan di penyimpanan!');

    m.react('⏳');

    if (item.type === 'ptv') {
        const message = await generateWAMessageContent({ video: { url: item.path } }, { upload: RAEHAN2GD.waUploadToServer });
        await RAEHAN2GD.relayMessage(m.chat, { ptvMessage: message.videoMessage }, {});
    } else if (item.type === 'sticker') {
        await RAEHAN2GD.sendMessage(m.chat, { sticker: { url: item.path } }, { quoted: m });
    } else if (item.type === 'audio') {
        await RAEHAN2GD.sendMessage(m.chat, { 
            audio: { url: item.path }, 
            mimetype: 'audio/ogg; codecs=opus', 
            ptt: true 
            // Hapus waveform jika menyebabkan error saat mengirim VN yang diubah
        }, { quoted: m });
    } else if (item.type === 'image') {
        await RAEHAN2GD.sendMessage(m.chat, { image: { url: item.path }, caption: item.caption }, { quoted: m });
    } else if (item.type === 'video') {
        await RAEHAN2GD.sendMessage(m.chat, { video: { url: item.path }, caption: item.caption }, { quoted: m });
    } else {
        // Menggunakan item.fileName untuk mengembalikan format APK/Dokumen yang sebenarnya
        await RAEHAN2GD.sendMessage(m.chat, { 
            document: { url: item.path }, 
            mimetype: item.mimetype, 
            fileName: item.fileName || path.basename(item.path), 
            caption: item.caption 
        }, { quoted: m });
    }
}
break;




case 'list03': {
    if (!isCreator) return m.reply('Khusus Owner!');
    const mediaDbPath = path.join(__dirname, './HANZ-DATA/media_store.json');
    
    if (!fs.existsSync(mediaDbPath)) return m.reply('📁 Belum ada media yang disimpan di dalam database.');
    
    let mediaDb = JSON.parse(fs.readFileSync(mediaDbPath, 'utf-8'));
    let keys = Object.keys(mediaDb);

    if (keys.length === 0) return m.reply('📁 Database media kosong.');

    let teks = `📁 *DAFTAR MEDIA TERSIMPAN*\n\n`;
    
    keys.forEach((key, index) => {
        let item = mediaDb[key];
        teks += `*${index + 1}.* ${key}\n`;
        teks += `   ◦ Tipe: ${item.type}\n`;
        if (item.type === 'document' && item.fileName) {
            teks += `   ◦ File: ${item.fileName}\n`;
        }
        teks += `\n`;
    });

    teks += `*Total:* ${keys.length} Media`;

    m.reply(teks);
}
break;




case 'del': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!text) return m.reply(`Masukkan nama command media yang ingin dihapus!\nContoh: *${prefix + command} foto1*`);
    
    const cmdKey = text.trim().toLowerCase();
    const mediaDbPath = path.join(__dirname, './HANZ-DATA/media_store.json');

    if (!fs.existsSync(mediaDbPath)) return m.reply('Belum ada media yang disimpan!');
    let mediaDb = JSON.parse(fs.readFileSync(mediaDbPath, 'utf-8'));

    if (!mediaDb[cmdKey]) return m.reply(`Media dengan command *${cmdKey}* tidak ditemukan!`);

    if (fs.existsSync(mediaDb[cmdKey].path)) {
        fs.unlinkSync(mediaDb[cmdKey].path);
    }

    delete mediaDb[cmdKey];
    fs.writeFileSync(mediaDbPath, JSON.stringify(mediaDb, null, 2));

    m.react('✅');
}
break;





// ==================== 𝙇𝙊𝙂 𝘾𝙃𝘼𝙏 (KIRIM SEBAGAI FILE) ===================
case 'getlog': {
    if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    
    // Cek apakah memori log kosong
    if (!global.logChatData || global.logChatData.length === 0) {
        return m.reply('❌ Belum ada aktivitas log chat yang terekam.');
    }
    
    await sendLoading(m.chat, m);
    
    // 1. Merangkai isi array menjadi satu string utuh
    let teksLog = `📄 LOG CHAT KONSOL\n`;
    teksLog += `🕒 Menampilkan ${global.logChatData.length} aktivitas terakhir\n`;
    teksLog += `━━━━━━━━━━━━━━━━━━━━━━\n\n`;
    teksLog += global.logChatData.join('\n');
    
    // 2. Konversi teks menjadi Buffer (File virtual di RAM, TIDAK disimpan ke disk)
    const bufferLog = Buffer.from(teksLog, 'utf-8');
    
    // 3. Kirim sebagai dokumen/file ke WhatsApp
    await RAEHAN2GD.sendMessage(m.chat, { 
        document: bufferLog,
        mimetype: 'text/plain',
        fileName: `log_chat_${Date.now()}.txt`,
        caption: `📄 *LOG CHAT KONSOL*\n🕒 _Menampilkan ${global.logChatData.length} aktivitas terakhir_\n\n✅ File berhasil dikirim tanpa disimpan di server.`
    }, { quoted: fkontak });
}
break;



// ==================== 𝙆𝙊𝙉𝙏𝘼𝙆 ===================
case 'buatkontak': {
	    if (!isCreator) return; 
    // 1. Pengecekan apakah user memasukkan argumen yang cukup
    if (!m.args[0] || !m.args[1]) {
        return m.reply(`Format salah, kak!\nContoh penggunaan:\n*${m.prefix + m.command} 628××××× nama*`);
    }
await sendLoading(m.chat, m);
    // 2. Mengambil nomor dan membersihkannya dari karakter selain angka (misal -, +, spasi)
    let number = m.args[0].replace(/[^0-9]/g, '');
    
    // Auto-replace angka '0' di depan menjadi '62' agar valid dibaca WhatsApp
    if (number.startsWith('0')) {
        number = '62' + number.slice(1);
    }

    // 3. Mengambil nama kontak (menggabungkan argumen ke-2 sampai akhir jika namanya panjang)
    let name = m.args.slice(1).join(' ');

    // 4. Membuat format standar vCard (Virtual Contact File)
    const vcard = 'BEGIN:VCARD\n'
        + 'VERSION:3.0\n'
        + `FN:${name}\n` // FN = Full Name
        + `TEL;type=CELL;type=VOICE;waid=${number}:+${number}\n` // waid = WhatsApp ID agar bisa langsung di-chat
        + 'END:VCARD';

    // 5. Mengirim pesan berupa kontak
    await RAEHAN2GD.sendMessage(m.chat, {
        contacts: {
            displayName: name,
            contacts: [{ vcard }]
        }
    }, { quoted: fkontak });
    }
    break;
    
    
    
    
    
// ==================== 𝙁𝘼𝙆𝙀 ===================
case 'rhn': {
    if (!text) return m.reply(`Penggunaan: *${prefix + command}* isi pesan kamu`);

    await RAEHAN2GD.sendMessage(m.chat, {
        text: text,
        contextInfo: {
            isForwarded: true,
            forwardingScore: 999
        }
    }, { quoted: m });
}
break;






// ==================== 𝘿𝙊𝙒𝙉𝙇𝙊𝘼𝘿 ===================
			
case 'tt': {
    if (!text) return m.reply(`Kirim link TikTok!\nContoh: *${prefix + command} https://vt.tiktok.com/xxxx*`);
    if (!isUrl(text)) return m.reply('❌ Link tidak valid!');
    
    await sendLoading(m.chat, m);

    let data = null;

    // ==================== SERVER 1: TikWM ====================
    try {
        let res = await axios.get(`https://www.tikwm.com/api/?url=${encodeURIComponent(text)}&hd=1`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept': 'application/json'
            },
            timeout: 10000
        });
        if (res.data && res.data.code === 0 && res.data.data) {
            let d = res.data.data;
            data = {
                videoUrl: d.hdplay || d.play,
                title: d.title || 'TikTok Video',
                author: d.author?.nickname || d.author?.unique_id || '-',
                duration: d.duration || 0,
                images: d.images || null,
                source: 'SERVER 1'
            };
        }
    } catch (e) {
        console.error('SERVER 1 ERORR:');
    }
    
    
    
    
    
        // ==================== SERVER 2: SSSTikTok Scraper ====================
    if (!data) {
        try {
            let res = await axios.post('https://ssstik.io/abc?url=dl',
                new URLSearchParams({ id: text, locale: 'en', tt: 0 }).toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                        'Referer': 'https://ssstik.io/en',
                        'Origin': 'https://ssstik.io'
                    },
                    timeout: 12000
                }
            );
            let html = res.data;
            let vMatch = html.match(/href="(https:\/\/[^"]+)"[^>]*class="[^"]*without_watermark[^"]*"/i) 
                      || html.match(/href="(https:\/\/[^"]+)"[^>]*download/i)
                      || html.match(/<a[^>]+href="(https:\/\/tikcdn\.io\/[^"]+)"/i)
                      || html.match(/href="(https:\/\/[^"]+\.mp4[^"]*)"/i);
            let tMatch = html.match(/<p class="maintext">([^<]+)<\/p>/i) || html.match(/<h2>([^<]+)<\/h2>/i);

            // 🔹 EKSTRAK NAMA AUTHOR / USERNAME
            // Mencari pola seperti "from @username" atau "by username" di dalam HTML
            let authorMatch = html.match(/(?:from|by|user)\s+@?([A-Za-z0-9_.\-]+)/i);
            let author = authorMatch ? authorMatch[1] : '-';

            // 🔹 EKSTRAK DURASI VIDEO
            // Mencari atribut data-duration="xx" atau format waktu MM:SS di halaman
            let durationMatch = html.match(/data-duration="(\d+)"/i) || html.match(/(\d{1,2}):(\d{2})/);
            let duration = 0;
            if (durationMatch) {
                if (durationMatch[2] !== undefined) {
                    // Jika format MM:SS, ubah menjadi total detik
                    duration = (parseInt(durationMatch[1]) * 60) + parseInt(durationMatch[2]);
                } else {
                    // Jika format detik murni
                    duration = parseInt(durationMatch[1]);
                }
            }

            if (vMatch && vMatch[1]) {
                data = {
                    videoUrl: vMatch[1],
                    title: tMatch ? tMatch[1].trim() : 'TikTok Video',
                    author: author,
                    duration: duration,
                    images: null,
                    source: 'SERVER 2'
                };
            }
        } catch (e) {
            console.error('SERVER 2 ERORR:');
        }
    }
    
    
    
    

  /*  // ==================== SERVER 2: SSSTikTok Scraper ====================
    if (!data) {
        try {
            let res = await axios.post('https://ssstik.io/abc?url=dl',
                new URLSearchParams({ id: text, locale: 'en', tt: 0 }).toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                        'Referer': 'https://ssstik.io/en',
                        'Origin': 'https://ssstik.io'
                    },
                    timeout: 12000
                }
            );
            let html = res.data;
            let vMatch = html.match(/href="(https:\/\/[^"]+)"[^>]*class="[^"]*without_watermark[^"]*"/i) 
                      || html.match(/href="(https:\/\/[^"]+)"[^>]*download/i)
                      || html.match(/<a[^>]+href="(https:\/\/tikcdn\.io\/[^"]+)"/i)
                      || html.match(/href="(https:\/\/[^"]+\.mp4[^"]*)"/i);
            let tMatch = html.match(/<p class="maintext">([^<]+)<\/p>/i) || html.match(/<h2>([^<]+)<\/h2>/i);

            if (vMatch && vMatch[1]) {
                data = {
                    videoUrl: vMatch[1],
                    title: tMatch ? tMatch[1].trim() : 'TikTok Video',
                    author: '-',
                    duration: 0,
                    images: null,
                    source: 'SERVER 2'
                };
            }
        } catch (e) {
            console.error('SERVER 2 ERORR:');
        }
    }
*/




    if (!data) return m.reply('❌ Gagal mengambil data dari TikTok. Semua server/scraper sedang sibuk atau link bermasalah.');

   let caption = 
              `╭━━━━━━━━━━━━━\n` +
              `├◎ *Nama Akun:* ${data.author || 'Tidak diketahui'}\n` +
              `├◎ *Judul:* ${data.title || '-'}\n` +
              `├◎ *Durasi:* ${data.duration ? data.duration + ' detik' : 'Tidak diketahui'}\n` +
              `├◎ *Server:* ${data.source}\n` +
              `╰━━━━━━━━━━━━╯`;
    // 1. Penanganan Kasus Posting Slide Foto TikTok
    if (data.images && Array.isArray(data.images) && data.images.length > 0) {
        m.reply(`📷 *Postingan Slide Gambar Detected (${data.images.length} Gambar)*`);
        for (let imgUrl of data.images) {
            let imgObj = typeof imgUrl === 'string' ? imgUrl : imgUrl.url;
            if (imgObj) {
                await RAEHAN2GD.sendMessage(m.chat, { image: { url: imgObj } }, { quoted: m });
                await sleep(500);
            }
        }
        return;
    }

    // 2. Penanganan Video (Pengunduhan Buffer untuk GitHub Actions)
    if (data.videoUrl) {
        let mediaPayload;
        try {
            // Mengunduh Buffer secara langsung untuk menghindari blokir 403 Forbidden di IP GitHub Actions
            let vRes = await axios.get(data.videoUrl, {
                responseType: 'arraybuffer',
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                    'Referer': 'https://www.tiktok.com/'
                },
                timeout: 25000
            });
            mediaPayload = Buffer.from(vRes.data);
        } catch (errBuf) {
            console.error('Buffer fetch gagal, mencoba URL langsung:', errBuf.message);
            mediaPayload = { url: data.videoUrl };
        }

        await RAEHAN2GD.sendMessage(m.chat, { video: mediaPayload, caption: caption }, { quoted: m });
    } else {
        m.reply('❌ Link media video tidak ditemukan!');
    }
}
break;




// ==================== upload ===================

case 'tourl': {
				await sendLoading(m.chat, m);
				if (/webp|video|sticker|audio|jpg|jpeg|png/.test(mime)) {
					m.react('⏳');
					let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);
					
					let anu = await UguuSe(media);
					m.reply('LINK : ' + anu.url);
					
					// Proses Penghapusan File
					if (fs.existsSync(media)) fs.unlinkSync(media);
				}
			}
			break;
			
			
			
	
case 'url': {
    // ImgBB khusus menerima file gambar, gif, dan webp
    if (!m.quoted) return m.reply(`Kirim/Reply MEDIA dengan caption *${prefix + command}*`);
    await sendLoading(m.chat, m);
    
    // Download media yang di-reply/dikirim
    let media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg);

    try {
        // 1. Scraping auth_token rahasia dari halaman utama ImgBB
        let { data: html } = await axios.get('https://imgbb.com/');
        let tokenMatch = html.match(/auth_token="([^"]+)"/);
        
        if (!tokenMatch) return m.reply('❌ Gagal mendapatkan token otentikasi dari ImgBB.');
        let token = tokenMatch[1];

        // 2. Persiapkan data form untuk upload file menggunakan stream
        let form = new FormData();
        form.append('source', fs.createReadStream(media));
        form.append('type', 'file');
        form.append('action', 'upload');
        form.append('timestamp', Date.now().toString());
        form.append('auth_token', token);

        // 3. Eksekusi request POST ke endpoint JSON bawaan web
        let res = await axios.post('https://imgbb.com/json', form, {
            headers: {
                ...form.getHeaders(),
                'Origin': 'https://imgbb.com',
                'Referer': 'https://imgbb.com/',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
            }
        });

        // 4. Ambil URL hasil upload
        if (res.data && res.data.status_code === 200) {
            let urlImgbb = res.data.image.url; // Ini akan menghasilkan link https://i.ibb.co/...
            let deleteUrl = res.data.image.delete_url; // Link untuk menghapus gambar jika dibutuhkan
            
            m.reply(`🔗 *Link Gambar:* ${urlImgbb}\n🗑️ *Link Hapus:* ${deleteUrl}`);
        } else {
            m.reply('❌ Gagal mengupload gambar ke ImgBB.');
        }
    } catch (e) {
        console.error('ImgBB Upload Error:');
        m.reply('❌ Terjadi kesalahan jaringan saat mengupload.');
    } finally {
        // Proses Penghapusan File Sampah agar memori tidak penuh
        if (fs.existsSync(media)) fs.unlinkSync(media);
    }
}
break;





// ==================== SEND MEDIA DARI URL ===================
case 'geturl': {
    // Mengecek apakah user memasukkan link
    if (!text) return m.reply(`Kirim link foto atau video yang ingin dijadikan media!\nContoh: *${prefix + command} https://media`);
    
    // Mengecek apakah text yang dikirim benar-benar sebuah URL
    if (!isUrl(text)) return m.reply('❌ Link yang kamu berikan tidak valid!');

    await sendLoading(m.chat, m);
    m.react('⏳');

    try {
        // Melakukan request HEAD untuk mengecek tipe file (gambar/video) tanpa mendownload full dulu
        const response = await axios.head(text);
        const contentType = response.headers['content-type'] || response.headers['Content-Type'];

        if (contentType && contentType.includes('image')) {
            // Jika link berisi gambar
            await RAEHAN2GD.sendMessage(m.chat, {
                image: { url: text },
                caption: `✅ Sukses mengambil gambar dari link.`
            }, { quoted: m });
            m.react('✅');
        } 
        else if (contentType && contentType.includes('video')) {
            // Jika link berisi video
            await RAEHAN2GD.sendMessage(m.chat, {
                video: { url: text },
                caption: `✅ Sukses mengambil video dari link.`
            }, { quoted: m });
            m.react('✅');
        } 
        else {
            // Jika terdeteksi bukan gambar/video dari Content-Type
            throw new Error('Bukan media'); 
        }

    } catch (error) {
        // FALLBACK: Jika server web memblokir request HEAD, bot akan menebak dari akhiran teks URL (ekstensi file)
        console.log('Cek HEAD gagal, mencoba fallback ekstensi...');
        
        if (text.match(/\.(jpeg|jpg|png|gif|webp)$/i)) {
            try {
                await RAEHAN2GD.sendMessage(m.chat, { image: { url: text }, caption: '✅ Sukses mengambil gambar.' }, { quoted: m });
                m.react('✅');
            } catch (err) {
                m.reply('❌ Gagal mendownload gambar. Pastikan link bisa diakses publik.');
                m.react('❎');
            }
        } 
        else if (text.match(/\.(mp4|avi|mov|mkv)$/i)) {
            try {
                await RAEHAN2GD.sendMessage(m.chat, { video: { url: text }, caption: '✅ Sukses mengambil video.' }, { quoted: m });
                m.react('✅');
            } catch (err) {
                m.reply('❌ Gagal mendownload video. Pastikan link bisa diakses publik.');
                m.react('❎');
            }
        } 
        else {
            m.reply('❌ Gagal mengambil media. Pastikan link tersebut adalah Direct Link (langsung mengarah ke file gambar/video).');
            m.react('❎');
        }
    }
}
break;



// ==================== 𝙎𝙏𝙊𝙍𝙔 / 𝙎𝙏𝘼𝙏𝙐𝙎 ===================

case 'upsw': {
    if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!text && !/image|video|audio/.test(mime)) return m.reply(`Kirim/Reply Foto/Video/VN atau ketik teks!\nContoh: *${prefix + command} Halo*`);
    await sendLoading(m.chat, m); m.react('⏳');
    let media = null;
    try {
        const statusJidList = await getStatusRecipients();
        const bgColor = '#121B22';
        const ctx = { isForwarded: true, forwardingScore: 1, statusAttributionType: 1 };
        let resMsg;
        if (/image/.test(mime)) { media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg); resMsg = await RAEHAN2GD.sendMessage('status@broadcast', { image: { url: media }, caption: text || qmsg.caption || '', contextInfo: ctx }, { statusJidList }); } 
        else if (/video/.test(mime)) { media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg); resMsg = await RAEHAN2GD.sendMessage('status@broadcast', { video: { url: media }, caption: text || qmsg.caption || '', contextInfo: ctx }, { statusJidList }); } 
        else if (/audio/.test(mime)) { media = await RAEHAN2GD.downloadAndSaveMediaMessage(qmsg); const ar = await toPTT(media, 'mp4'); resMsg = await RAEHAN2GD.sendMessage('status@broadcast', { audio: Buffer.isBuffer(ar) ? ar : { url: ar }, mimetype: 'audio/ogg; codecs=opus', ptt: true, waveform: getRandomWaveform(), backgroundColor: bgColor, contextInfo: ctx }, { backgroundColor: bgColor, statusJidList }); } 
        else { resMsg = await RAEHAN2GD.sendMessage('status@broadcast', { text: text, backgroundColor: bgColor, font: 2, contextInfo: ctx }, { backgroundColor: bgColor, statusJidList }); }
        global.lastStatusKey = resMsg?.key || null;
        m.react('✅'); //m.reply(`✅ Story terkirim ke *${statusJidList.length}* kontak.\n💡 Hapus: *${prefix}delsw*`);
    } catch (err) { m.react('❎'); m.reply('❌ Gagal: ' + (err?.message || err)); } 
    finally { if (media && fs.existsSync(media)) fs.unlinkSync(media); }
}
break;

case 'delsw': {
    if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    const key = global.lastStatusKey; if (!key) return m.reply('❌ Tidak ada story pribadi terakhir.');
    try { await RAEHAN2GD.sendMessage('status@broadcast', { delete: key }, { statusJidList: await getStatusRecipients() }); global.lastStatusKey = null; m.react('✅'); m.reply('✅ Story pribadi dihapus.'); } catch (err) { m.react('❎'); m.reply('❌ Gagal: ' + (err?.message || err)); }
}
break;


case 'swkontak': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    seedAllSources(); const list = [...global.waContactsCache].sort();
    let teks = `📇 *KONTAK PENERIMA STORY*\nTotal: *${list.length}*\n\n`;
    list.slice(0, 60).forEach((jid, i) => { const nama = store?.contacts?.[jid]?.name || store?.contacts?.[jid]?.notify || '(tanpa nama)'; teks += `${i + 1}. ${nama} — +${jid.split('@')[0]}\n`; });
    if (list.length > 60) teks += `\n...dan ${list.length - 60} lainnya`; m.reply(teks);
}
break;


// ==================== TAMBAH KONTAK STORY (MASSAL) ===================
case 'swadd': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!text) return m.reply(`Tempel seluruh list swkontak, atau ketik nomor bebas (tempel/spasi/plus semua bisa).\nContoh: *${prefix + command} +62821xxx+62813xxx 0812-xxx-xxx*`);

    // ===== PARSER NOMOR MASSAL (MENYATU DI DALAM FITUR) =====
    const hasilAdd = new Set();
    let rawAdd = String(text).replace(/[\r\n]+/g, ' | '); // netralkan baris baru agar nomor tidak menelan indeks list
    const tokensAdd = rawAdd.match(/\+?\d[\d\s\-().]*/g) || [];
    const pushAdd = (d) => {
        if (!d) return;
        if (d.startsWith('0')) d = '62' + d.slice(1);
        if (d.length >= 7 && d.length <= 15) hasilAdd.add(d);
    };
    const splitAdd = (digits) => { // pecah nomor yang ditempel tanpa pemisah
        let pos = 0;
        while (pos < digits.length) {
            const sisa = digits.slice(pos);
            if (sisa.length <= 15) { pushAdd(sisa); break; }
            let cut = -1;
            for (let p = 9; p <= 15 && p < sisa.length; p++) {
                if (sisa.startsWith('62', p) || sisa.startsWith('0', p)) { cut = p; break; }
            }
            if (cut === -1) { pushAdd(sisa.slice(0, 15)); pos += 15; continue; }
            pushAdd(sisa.slice(0, cut));
            pos += cut;
        }
    };
    for (const t of tokensAdd) {
        const digits = t.replace(/\D/g, '');
        if (!digits) continue;
        if (digits.length > 15) splitAdd(digits);
        else pushAdd(digits);
    }
    const nums = [...hasilAdd];
    // ===== AKHIR PARSER =====

    if (!nums.length) return m.reply('❌ Tidak ada nomor valid yang terdeteksi!');
    let added = 0;
    for (const n of nums) if (pushContact(n + '@s.whatsapp.net')) added++;
    await persistKontakStory();
    m.react('✅');
    m.reply(`✅ *${added}* nomor baru ditambah permanen.\n👥 Total penerima story: *${global.waContactsCache.size}* kontak.\n\n🔎 *Terdeteksi (${nums.length}):*\n${nums.slice(0, 15).map((n, i) => `${i + 1}. +${n}`).join('\n')}${nums.length > 15 ? `\n...dan ${nums.length - 15} lainnya` : ''}`);
}
break;
// ==================== HAPUS KONTAK STORY (MASSAL) ===================
case 'swdel': {
       if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    if (!text) return m.reply(`Tempel seluruh list swkontak yang mau dibuang, atau ketik nomor bebas.\nBonus: *${prefix + command} semua* untuk kosongkan total.`);
    // Bonus: hapus SEMUA tanpa tempel apa-apa
    if (/^(all|semua|clear)$/i.test(text.trim())) {
        const total = global.waContactsCache.size;
        global.waContactsCache.clear();
        await persistKontakStory();
        return m.reply(`🗑️ *${total}* kontak penerima story dihapus SEMUA.\n👥 Sisa: *0* kontak.`);
    }

    // ===== PARSER NOMOR MASSAL (MENYATU DI DALAM FITUR) =====
    const hasilDel = new Set();
    let rawDel = String(text).replace(/[\r\n]+/g, ' | ');
    const tokensDel = rawDel.match(/\+?\d[\d\s\-().]*/g) || [];
    const pushDel = (d) => {
        if (!d) return;
        if (d.startsWith('0')) d = '62' + d.slice(1);
        if (d.length >= 7 && d.length <= 15) hasilDel.add(d);
    };
    const splitDel = (digits) => {
        let pos = 0;
        while (pos < digits.length) {
            const sisa = digits.slice(pos);
            if (sisa.length <= 15) { pushDel(sisa); break; }
            let cut = -1;
            for (let p = 9; p <= 15 && p < sisa.length; p++) {
                if (sisa.startsWith('62', p) || sisa.startsWith('0', p)) { cut = p; break; }
            }
            if (cut === -1) { pushDel(sisa.slice(0, 15)); pos += 15; continue; }
            pushDel(sisa.slice(0, cut));
            pos += cut;
        }
    };
    for (const t of tokensDel) {
        const digits = t.replace(/\D/g, '');
        if (!digits) continue;
        if (digits.length > 15) splitDel(digits);
        else pushDel(digits);
    }
    const nums = [...hasilDel];
    // ===== AKHIR PARSER =====

    if (!nums.length) return m.reply('❌ Tidak ada nomor valid yang terdeteksi!');
    let removed = 0, notFound = 0;
    for (const n of nums) {
        if (global.waContactsCache.delete(n + '@s.whatsapp.net')) removed++;
        else notFound++;
    }
    await persistKontakStory();
    m.react('✅');
    m.reply(`🗑️ *${removed}* nomor dihapus dari penerima story.\n👥 Sisa: *${global.waContactsCache.size}* kontak.${notFound ? `\n⚠️ ${notFound} nomor tidak terdaftar sebelumnya (dilewati).` : ''}`);
}
break;






// ==================== 𝙍𝘼𝙉𝘿𝙊𝙈 ===================
case 'jam': {
	    if (!isCreator) return; 
await sendLoading(m.chat, m);
	const HAN = `
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
ᴊᴀᴍ : ${date_time}
ʜᴀʀɪ : ${locale_day}
ᴛᴀɴɢɢᴀʟ : ${date}
▬▭▬▭▬▭▬▭▬▬▭▬▭▬
💻 ᴄᴘᴜ : ${os.cpus()[0]?.model.trim()}
💻 ʀᴜɴᴛɪᴍᴇ : ${runtime(process.uptime())}
💻 ᴍᴇᴍᴏʀʏ : ${(os.freemem()/1024/1024).toFixed(0)} MiB / ${(os.totalmem()/1024/1024).toFixed(0)} MiB
▬▭▬▭▬▭▬▭▬▬▭▬▭▬`;

	// Diubah dari caption menjadi text karena tidak ada pengiriman gambar/media
	await RAEHAN2GD.sendMessage(m.chat, { text: HAN }, { quoted: fkontak });
}
break;
			
			
			
			
			
			
			case 'script': {
			await sendLoading(m.chat, m);
			const QR = ` SCAN BARCODE NYA, HARGA 35K NO ENC `
			await RAEHAN2GD.sendMessage(m.chat, { image: { url: 'https://i.ibb.co/whjx2Dz9/8uy68hjki.jpg'}, caption: QR, mentions: [m.sender]}, { quoted: fkontak })}
			break
			
			
			
		case 'ig': { 
			await sendLoading(m.chat, m);
			await RAEHAN2GD.sendMessage(m.chat, { text: ' https://www.instagram.com/hanz_932?igsh=Ymp6dTNjYzhtODFq', mentions: [m.sender] }, { quoted: fkontak })}
			break
			
			
			


			

case 'hanz': {
    await sendLoading(m.chat, m);
    const menunya = `
╭━━❍ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢❍━━╮
┃╭━━━━━━━━━━━━━━━━╾•
┃┃   ❍ 𝙈𝙀𝙉𝙐 𝙐𝙏𝘼𝙈𝘼 ❍
┃╰━━━━━━━━━━━━━━━━╾•
┃ ┃ ╭┈────────────╮
┃ ┃│⃟•╾ 𝐏𝐮𝐛𝐥𝐢𝐜 & 𝐂𝐫𝐞𝐚𝐭𝐨𝐫➢
┃ ┃ ╰┈────────────╯
╰━━╼⃟݊⃟̥⃝̇݊݊⃟ ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━╯

 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
╭━━❍ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢❍━━╮
┃ ╭━━━━━━━━━━━━━━━━╮
┃ ┃ ╭┈────────────╮
┃ ┃ │ ❍ 𝙋𝙐𝘽𝙇𝙄𝘾_𝘼𝘾𝘾𝙀𝙎𝙎 ❍
┃ ┃ ╰┈────────────╯
┃ ╰━━━━━━━━━━━━━━━━╯
┃╭━━━━━━━━━━━━━━━━╾•
┃│⃟•╾ 𝐂𝐎𝐍𝐕𝐄𝐑𝐓𝐄𝐑 & 𝐌𝐄𝐃𝐈𝐀
┃│⃟•╾ 𝐬𝐞𝐭𝐯𝐧 ➢ Audio Jadi VN
┃│⃟•╾ 𝐭𝐨𝐚𝐮𝐝 ➢ Video ke Audio
┃│⃟•╾ 𝐭𝐨𝐦𝐩𝟑 ➢ Video ke MP3
┃│⃟•╾ 𝐭𝐨𝐯𝐧 ➢ Video ke Voice Note
┃│⃟•╾ 𝐭𝐨𝐠𝐢𝐟 ➢ Video/Stiker ke GIF
┃│⃟•╾ 𝐭𝐨𝐩𝐭𝐯 ➢ Video ke PTV Message
┃│⃟•╾ 𝐭𝐭𝐩 ➢ Teks ke Stiker
┃│⃟•╾ 𝐜𝐫𝐨𝐩 ➢ Crop Video 1:1
┃│⃟•╾ 𝐩𝐭𝐠 ➢ Potong Audio/VN
┃│⃟•╾ 𝐜𝐩𝐚𝐭 ➢ Percepat/Perlambat Media
┃│⃟•╾ 𝐬𝐞𝐭𝐬𝐮 ➢ Atur Volume Audio
┃│⃟•╾ 𝐫𝐡𝐧 ➢ Fake Forward Pesan
┃╰━━━━━━━━━━━━━━━╯
┃╭━━━━━━━━━━━━━━━━╾•
┃│⃟•╾ 𝐃𝐎𝐖𝐍𝐋𝐎𝐀𝐃 & 𝐓𝐎𝐎𝐋𝐒
┃│⃟•╾ 𝐭𝐭 ➢ TikTok Downloader
┃│⃟•╾ 𝐭𝐨𝐮𝐫𝐥 ➢ Upload Media (Uguu)
┃│⃟•╾ 𝐮𝐫𝐥 ➢ Upload Gambar (ImgBB)
┃│⃟•╾ 𝐠𝐞𝐭𝐮𝐫𝐥 ➢ Ambil Media dari Link
┃│⃟•╾ 𝐠𝐡𝐬𝐭𝐚𝐥𝐤 ➢ Stalk GitHub User
┃│⃟•╾ 𝐩𝐢𝐧𝐠 ➢ Cek Speed Server
┃│⃟•╾ 𝐬𝐩𝐞𝐞𝐝 ➢ Test Speedtest
┃│⃟•╾ 𝐬𝐜𝐫𝐢𝐩𝐭 ➢ Info Script
┃│⃟•╾ 𝐢𝐠 ➢ Instagram Owner
┃╰━━━━━━━━━━━━━━━╯
┣━━━╼⃟݊⃟̥⃝̇݊݊⃟ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━━•
┃╭━━━━━━━━━━━━━━━━╾•
┃┃   ❍ 𝘾𝙍𝙀𝘼𝙏𝙊𝙍_𝙊𝙉𝙇𝙔 ❍
┃╰━━━━━━━━━━━━━━━━╾•
┃╭━━━━━━━━━━━━━━━━╾•
┃│⃟•╾ 𝐆𝐑𝐎𝐔𝐏 & 𝐏𝐑𝐎𝐅𝐈𝐋𝐄
┃│⃟•╾ 𝐚𝐝𝐝 ➢ Tambah Member
┃│⃟•╾ 𝐤𝐢𝐜𝐤 ➢ Keluarkan Member
┃│⃟•╾ 𝐛𝐮𝐚𝐭𝐠𝐜 ➢ Buat Grup Baru
┃│⃟•╾ 𝐬𝐞𝐭𝐩𝐩𝐠𝐜𝐡𝐚𝐧𝐳 ➢ PP Grup 
┃│⃟•╾ 𝐬𝐞𝐭𝐩𝐩𝐡𝐚𝐧𝐳 ➢ PP Pribadi
┃│⃟•╾ 𝐛𝐮𝐚𝐭𝐤𝐨𝐧𝐭𝐚𝐤 ➢ Buat VCard Kontak
┃│⃟•╾ 𝐣𝐚𝐦 ➢ Info Server & Waktu
┃│⃟•╾ 𝐬 ➢ Stiker Biasa (Owner)
┃│⃟•╾ 𝐬𝐚 ➢ Stiker Suara (Owner)
┃│⃟•╾ 𝐬𝐩𝐦 ➢ Spam Text
┃│⃟•╾ 𝐠𝐚𝐬𝐤𝐚𝐧 ➢ Spam Media
┃│⃟•╾ 𝐠𝐚𝐬𝐩𝐨𝐥 ➢ Spam Target List
┃╰━━━━━━━━━━━━━━━╯
╰━━━╼⃟݊⃟̥⃝̇݊݊⃟ ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━━╯


╭━━❍ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢❍━━╮
┃╭━━━━━━━━━━━━━━━━╾•
┃┃   ❍ 𝗙𝗜𝗧𝗨𝗥 𝗥𝗘𝗔𝗟 𝗢𝗪𝗡𝗘𝗥 ❍
┃╰━━━━━━━━━━━━━━━━╾•
┃ ┃ ╭┈────────────╮
┃ ┃│⃟•╾ 𝗽𝗮𝘀𝘀𝘄𝗼𝗿𝗱 ➢ fitur rahasia
┃ ┃ ╰┈────────────╯
╰━━╼⃟݊⃟̥⃝̇݊݊⃟ ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━╯


 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
  https://www.instagram.com/hanz_932?igsh=Ymp6dTNjYzhtODFq
 
 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
 
 ╭━━━━━━━━━━━━━━━━╾•
 │⃟•╾ ◎ ${date_time} WIB
 │⃟•╾ ◎ ${locale_day}, ${date}
 ╰━━━━━━━━━━━━━━━╯`.trim();

    await RAEHAN2GD.sendMessage(m.chat, { 
        image: { url: 'https://telegra.ph/file/7b8b904ecabdbe0744635.jpg' },
        caption: menunya
    }, { quoted: fkontak });
}
break;


case 'hanz932': {
    if (!isRealOwner) return m.reply('❌ Akses Ditolak! Khusus Real Owner.');
    await sendLoading(m.chat, m);
    const menuPrivate = `
╭━━❍ꪶ⸸⁹⁹⁹𝗣𝗥𝗜𝗩𝗔𝗧𝗘⁹⁹⁹⸸ꫂ͢❍━━╮
┃╭━━━━━━━━━━━━━━━━╾•
┃┃   ❍ 𝙍𝙀𝘼𝙇 𝙊𝙒𝙉𝙀𝙍 ❍
┃╰━━━━━━━━━━━━━━━━╾•
┃ ┃ ╭┈────────────╮
┃ ┃│⃟•╾ 𝐇𝐚𝐧𝐳 𝐏𝐫𝐢𝐯𝐚𝐭𝐞➢
┃ ┃ ╰┈────────────╯
╰━━╼⃟݊⃟̥⃝̇݊݊⃟ ꪶ⸸⁹⁹⁹𝗣𝗥𝗜𝗩𝗔𝗧𝗘⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━╯

 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
╭━━❍ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢❍━━╮
┃ ╭━━━━━━━━━━━━━━━━╮
┃ ┃ ╭┈────────────╮
┃ ┃ │ ❍ 𝙎𝙏𝙊𝙍𝙔 & 𝘿𝘼𝙏𝘼𝘽𝘼𝙎𝙀 ❍
┃ ┃ ╰┈────────────╯
┃ ╰━━━━━━━━━━━━━━━━╯
┃╭━━━━━━━━━━━━━━━━╾•
┃│⃟•╾ 𝐮𝐩𝐬𝐰 ➢ Upload Story WA
┃│⃟•╾ 𝐝𝐞𝐥𝐬𝐰 ➢ Hapus Story Terakhir
┃│⃟•╾ 𝐬𝐰𝐤𝐨𝐧𝐭𝐚𝐤 ➢ List Penerima Story
┃│⃟•╾ 𝐬𝐰𝐚𝐝𝐝 ➢ Tambah Kontak Story
┃│⃟•╾ 𝐬𝐰𝐝𝐞𝐥 ➢ Hapus Kontak Story
┃│⃟•╾ 𝐬𝐯 ➢ Simpan Media ke DB
┃│⃟•╾ 𝐬𝐡𝐫𝐞 ➢ Kirim Media dari DB
┃│⃟•╾ 𝐥𝐢𝐬𝐭𝟎𝟑 ➢ List Media Tersimpan
┃│⃟•╾ 𝐝𝐞𝐥 ➢ Hapus Media dari DB
┃╰━━━━━━━━━━━━━━━╯
┣━━━╼⃟݊⃟̥⃝̇݊݊⃟ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━━•
┃╭━━━━━━━━━━━━━━━━╾•
┃┃   ❍ 𝙎𝙏𝘼𝙇𝙆𝙄𝙉𝙂 & 𝙇𝙊𝙂𝙎 ❍
┃╰━━━━━━━━━━━━━━━━╾•
┃╭━━━━━━━━━━━━━━━━╾•
┃│⃟•╾ 𝐰𝐚𝐬𝐭𝐚𝐥𝐤 ➢ Stalk Nomor WA (Detail)
┃│⃟•╾ 𝐠𝐞𝐭𝐥𝐨𝐠 ➢ Lihat Log Chat Console
┃│⃟•╾ 𝐠𝐚𝐬𝐡𝐚𝐧 ➢ Spam VN ke Nomor Target
┃│⃟•╾ 𝐥𝐢𝐬𝐭𝟎𝟗 ➢ List Sesi JadiBot
┃╰━━━━━━━━━━━━━━━╯
╰━━━╼⃟݊⃟̥⃝̇݊݊⃟ ꪶ⸸⁹⁹⁹𝗛𝗔𝗡𝗭⁹⁹⁹⸸ꫂ͢ ݊⃟̥⃝̇݊⃟╾━━━╯
 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
  https://www.instagram.com/hanz_932?igsh=Ymp6dTNjYzhtODFq
 
 ▰▱▰▱▰▱▰▱▰▱▰▱▰▱
 
 
 ╭━━━━━━━━━━━━━━━━╾•
 │⃟•╾ ◎ ${date_time} WIB
 │⃟•╾ ◎ ${locale_day}, ${date}
 ╰━━━━━━━━━━━━━━━╯`.trim();

    await RAEHAN2GD.sendMessage(m.chat, { 
        image: { url: 'https://telegra.ph/file/7b8b904ecabdbe0744635.jpg' },
        caption: menuPrivate
    }, { quoted: fkontak });
}
break;



//////////////////////////////////     HANZ    ////////////////////////////////////
			
		
	
		
		
		
			
			





// ==================== 𝘽𝘼𝙏𝘼𝙎 ===================





//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
//////////////////////////////////     HANZ    ////////////////////////////////////
			default:
		}
	} catch (e) {
		
	}
};
//////////////////////////////////     HANZ    ////////////////////////////////////
export default RAEHAN2GD;
//////////////////////////////////     HANZ    ////////////////////////////////////
