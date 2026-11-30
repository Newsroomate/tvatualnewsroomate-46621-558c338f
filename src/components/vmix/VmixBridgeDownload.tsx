import { Download, Cable, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { VmixSettings } from '@/types/vmix';
import { isBridgeOnline } from '@/services/vmix-bridge';

interface VmixBridgeDownloadProps {
  telejornalId?: string;
  settings: VmixSettings;
  isDownloading: boolean;
  onDownload: () => void;
}

export function VmixBridgeDownload({
  telejornalId,
  settings,
  isDownloading,
  onDownload,
}: VmixBridgeDownloadProps) {
  const isActive = settings.connection_mode === 'bridge';
  const isOnline = isActive && isBridgeOnline(settings);

  const status = !isActive
    ? { label: 'Não ativado', variant: 'secondary' as const }
    : !isOnline
      ? { label: 'Bridge offline', variant: 'destructive' as const }
      : settings.bridge_vmix_ok
        ? { label: `Bridge e vMix conectados${settings.bridge_latency_ms != null ? ` · ${settings.bridge_latency_ms} ms` : ''}`, variant: 'default' as const }
        : { label: 'Bridge online · vMix não encontrado', variant: 'secondary' as const };

  return (
    <section className="space-y-3 rounded-lg border p-4" aria-labelledby="bridge-download-title">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 id="bridge-download-title" className="flex items-center gap-2 text-sm font-medium">
          <Cable className="h-4 w-4" /> NewsRooMate Bridge
        </h4>
        <Badge variant={status.variant}>{status.label}</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        Instale no computador do vMix para controlar as tarjas de qualquer computador da redação, sem abrir portas na internet.
      </p>
      <ol className="list-decimal space-y-1 pl-4 text-xs text-muted-foreground">
        <li>Ative e baixe o pacote exclusivo deste telejornal.</li>
        <li>Extraia o ZIP no computador do vMix e instale o Node.js 18 ou superior.</li>
        <li>Dê dois cliques em <strong>iniciar-bridge.cmd</strong> e mantenha a janela aberta.</li>
      </ol>
      <Button
        type="button"
        variant="outline"
        className="h-auto min-h-10 max-w-full whitespace-normal text-left"
        onClick={onDownload}
        disabled={!telejornalId || isDownloading}
      >
        {isDownloading ? <Loader2 className="h-4 w-4 shrink-0 animate-spin" /> : <Download className="h-4 w-4 shrink-0" />}
        {isDownloading ? 'Preparando pacote configurado…' : 'Ativar Bridge e baixar pacote configurado'}
      </Button>
      <p className="text-xs text-muted-foreground">
        Ao baixar, as configurações atuais são salvas e este telejornal passa a usar o Bridge. O pacote contém uma chave exclusiva: não o compartilhe.
      </p>
    </section>
  );
}
