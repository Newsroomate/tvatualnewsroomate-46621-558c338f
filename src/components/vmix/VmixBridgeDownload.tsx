import { Download, Cable } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function VmixBridgeDownload() {
  return (
    <section className="space-y-3 border-t pt-4" aria-labelledby="bridge-download-title">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 id="bridge-download-title" className="flex items-center gap-2 text-sm font-medium">
          <Cable className="h-4 w-4" /> NewsRooMate Bridge
        </h4>
        <Badge variant="secondary">Conexão ainda não habilitada</Badge>
      </div>
      <p className="text-sm text-muted-foreground">
        Pacote de instalação para o computador do vMix, com o programa, iniciador para Windows e instruções.
      </p>
      <p className="text-sm text-muted-foreground">
        O download não ativa a conexão: o serviço Bridge e o token do telejornal ainda precisam ser configurados neste sistema.
      </p>
      <Button asChild variant="outline" className="h-auto min-h-10 max-w-full whitespace-normal text-left">
        <a href="/downloads/newsroomate-bridge.zip" download="newsroomate-bridge.zip">
          <Download className="h-4 w-4 shrink-0" /> Baixar pacote NewsRooMate Bridge
        </a>
      </Button>
    </section>
  );
}