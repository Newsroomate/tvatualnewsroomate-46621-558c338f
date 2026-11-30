import JSZip from 'jszip';
import { VmixSettings } from '@/types/vmix';

const BRIDGE_URL = 'https://rigluylhplrrlfkssrur.supabase.co/functions/v1/vmix-bridge';

interface BridgePackageOptions {
  settings: VmixSettings;
  vmixHost: string;
  vmixPort: number;
  telejornalNome?: string;
}

export function generateBridgeScript({
  settings,
  vmixHost,
  vmixPort,
  telejornalNome,
}: BridgePackageOptions): string {
  if (!settings.bridge_token) throw new Error('Salve as configurações para gerar a chave do Bridge');

  return `// NewsRooMate Bridge — ${telejornalNome || 'telejornal'}
// Requisitos: Node.js 18 ou superior (https://nodejs.org)
// Mantenha esta janela aberta durante o jornal.
// Não compartilhe este arquivo: ele contém a chave exclusiva deste telejornal.

const BRIDGE_URL = ${JSON.stringify(BRIDGE_URL)};
const TOKEN = ${JSON.stringify(settings.bridge_token)};
const VMIX = process.env.VMIX_URL || ${JSON.stringify(`http://${vmixHost}:${vmixPort}`)};
const POLL_MS = 300;

let vmixOk = false;
let latency = 0;
let lastLog = '';

function log(message) {
  if (message === lastLog) return;
  lastLog = message;
  console.log(new Date().toLocaleTimeString('pt-BR'), message);
}

async function call(body) {
  const response = await fetch(BRIDGE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: TOKEN, ...body }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('HTTP ' + response.status + ' ' + (await response.text()));
  return response.json();
}

async function checkVmix() {
  const startedAt = Date.now();
  try {
    const response = await fetch(VMIX + '/api/', { signal: AbortSignal.timeout(2000) });
    await response.text();
    vmixOk = response.ok;
    latency = Date.now() - startedAt;
  } catch {
    vmixOk = false;
  }
}

async function runCommand(command) {
  const startedAt = Date.now();
  try {
    let data;
    for (const query of command.urls || []) {
      const response = await fetch(VMIX + '/api/' + (query ? '?' + query : ''), {
        signal: AbortSignal.timeout(4000),
      });
      data = await response.text();
      if (!response.ok) throw new Error('vMix respondeu ' + response.status + ': ' + data.slice(0, 200));
    }
    log('✔ ' + command.action + ' (' + (Date.now() - startedAt) + 'ms)');
    await call({
      action: 'result',
      id: command.id,
      success: true,
      latency_ms: Date.now() - startedAt,
      data: command.action === 'get_state' ? data : undefined,
    });
  } catch (error) {
    log('✖ ' + command.action + ': ' + error.message);
    await call({
      action: 'result',
      id: command.id,
      success: false,
      message: String(error.message),
    }).catch(() => {});
  }
}

let ticks = 0;
async function loop() {
  try {
    if (ticks++ % 10 === 0) await checkVmix();
    const response = await call({
      action: 'poll',
      vmix_ok: vmixOk,
      latency_ms: latency,
      info: { vmix: VMIX, platform: process.platform },
    });
    log(vmixOk
      ? '🟢 Conectado ao NewsRooMate e ao vMix (' + VMIX + ')'
      : '🟠 Conectado ao NewsRooMate — vMix não encontrado em ' + VMIX);
    for (const command of response.commands || []) await runCommand(command);
  } catch (error) {
    log('🔴 Sem conexão com o NewsRooMate: ' + error.message);
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  setTimeout(loop, POLL_MS);
}

console.log('NewsRooMate Bridge iniciado. vMix:', VMIX);
loop();
`;
}

export async function downloadVmixBridgePackage(options: BridgePackageOptions): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder('newsroomate-bridge');
  if (!folder) throw new Error('Não foi possível montar o pacote');

  folder.file('newsroomate-bridge.js', generateBridgeScript(options));
  folder.file('iniciar-bridge.cmd', `@echo off\r\ncd /d "%~dp0"\r\nnode --version >nul 2>&1\r\nif errorlevel 1 (\r\n  echo Instale o Node.js 18 ou superior em https://nodejs.org\r\n  pause\r\n  exit /b 1\r\n)\r\nnode newsroomate-bridge.js\r\npause\r\n`);
  folder.file('LEIA-ME.txt', `NEWSROOMATE BRIDGE — ${options.telejornalNome || 'TELEJORNAL'}\r\n\r\nEste pacote já está configurado exclusivamente para este telejornal.\r\nNão é necessário informar URL, chave ou token no Prompt de Comando.\r\n\r\nINSTALAÇÃO NO COMPUTADOR DO VMIX\r\n1. Instale o Node.js 18 ou superior: https://nodejs.org\r\n2. Extraia todo o conteúdo deste ZIP em uma pasta.\r\n3. No vMix, habilite Settings > Web Controller (porta ${options.vmixPort}).\r\n4. Dê dois cliques em iniciar-bridge.cmd.\r\n5. Aguarde a mensagem "Conectado ao NewsRooMate".\r\n\r\nMantenha a janela aberta durante o jornal. Para encerrar, pressione Ctrl+C.\r\nO Bridge só faz conexões de saída; não é necessário abrir portas na internet.\r\nNão compartilhe estes arquivos: o programa contém a chave exclusiva do telejornal.\r\n`);

  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'newsroomate-bridge.zip';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
