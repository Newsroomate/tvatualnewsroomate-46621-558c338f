// NewsRooMate Bridge — pacote de instalação
// Requisitos: Node.js 18 ou superior (https://nodejs.org)
// Uso: node newsroomate-bridge.js
// Mantenha esta janela aberta durante o jornal. Não compartilhe este arquivo (contém o token).

const BRIDGE_URL = process.env.NEWSROOMATE_BRIDGE_URL;
const API_KEY = process.env.NEWSROOMATE_API_KEY;
const TOKEN = process.env.NEWSROOMATE_BRIDGE_TOKEN;
const VMIX = process.env.VMIX_URL || 'http://127.0.0.1:8088';

if (!BRIDGE_URL || !API_KEY || !TOKEN) {
  console.error('Bridge não configurado. Consulte LEIA-ME.txt e configure NEWSROOMATE_BRIDGE_URL, NEWSROOMATE_API_KEY e NEWSROOMATE_BRIDGE_TOKEN.');
  process.exit(1);
}
if (!BRIDGE_URL.startsWith('https://')) {
  console.error('NEWSROOMATE_BRIDGE_URL deve usar HTTPS.');
  process.exit(1);
}

const POLL_MS = 300;

let vmixOk = false;
let latency = 0;
let lastLog = '';

function log(msg) {
  if (msg === lastLog) return;
  lastLog = msg;
  console.log(new Date().toLocaleTimeString('pt-BR'), msg);
}

async function call(body) {
  const r = await fetch(BRIDGE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: API_KEY, Authorization: 'Bearer ' + API_KEY },
    body: JSON.stringify({ token: TOKEN, ...body }),
    signal: AbortSignal.timeout(8000),
  });
  if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()));
  return r.json();
}

async function checkVmix() {
  const t = Date.now();
  try {
    const r = await fetch(VMIX + '/api/', { signal: AbortSignal.timeout(2000) });
    await r.text();
    vmixOk = r.ok;
    latency = Date.now() - t;
  } catch {
    vmixOk = false;
  }
}

async function runCommand(cmd) {
  const t = Date.now();
  try {
    for (const q of cmd.urls || []) {
      const r = await fetch(VMIX + '/api/' + (q ? '?' + q : ''), { signal: AbortSignal.timeout(4000) });
      const text = await r.text();
      if (!r.ok) throw new Error('vMix respondeu ' + r.status + ': ' + text.slice(0, 200));
    }
    log('✔ ' + cmd.action + ' (' + (Date.now() - t) + 'ms)');
    await call({ action: 'result', id: cmd.id, success: true, latency_ms: Date.now() - t });
  } catch (e) {
    log('✖ ' + cmd.action + ': ' + e.message);
    await call({ action: 'result', id: cmd.id, success: false, message: String(e.message) }).catch(() => {});
  }
}

let ticks = 0;
async function loop() {
  try {
    if (ticks++ % 10 === 0) await checkVmix();
    const res = await call({ action: 'poll', vmix_ok: vmixOk, latency_ms: latency, info: { vmix: VMIX, platform: process.platform } });
    log(vmixOk ? '🟢 Conectado ao NewsRooMate e ao vMix (' + VMIX + ')' : '🟠 Conectado ao NewsRooMate — vMix não encontrado em ' + VMIX);
    for (const cmd of res.commands || []) await runCommand(cmd);
  } catch (e) {
    log('🔴 Sem conexão com o NewsRooMate: ' + e.message);
    await new Promise((r) => setTimeout(r, 2000));
  }
  setTimeout(loop, POLL_MS);
}

console.log('NewsRooMate Bridge iniciado. vMix:', VMIX);
loop();
