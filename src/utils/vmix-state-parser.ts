import { VmixInputInfo, VmixStateResult } from '@/types/vmix';

/** Interpreta a resposta XML da API local do vMix recebida pelo Bridge. */
export function parseVmixStateXml(xml: string, latencyMs?: number): VmixStateResult {
  const documentXml = new DOMParser().parseFromString(xml, 'application/xml');
  if (documentXml.querySelector('parsererror') || !documentXml.querySelector('vmix')) {
    return {
      reachable: false,
      message: 'O vMix retornou uma resposta inválida',
      latency_ms: latencyMs ?? null,
    };
  }

  const inputs: VmixInputInfo[] = Array.from(documentXml.querySelectorAll('inputs > input')).map((input) => ({
    number: Number(input.getAttribute('number') || 0),
    title: input.getAttribute('title') || '',
    key: input.getAttribute('key') || undefined,
    type: input.getAttribute('type') || undefined,
  })).filter((input) => input.number > 0);

  const activeNumber = Number(documentXml.querySelector('active')?.textContent || 0) || null;
  const previewNumber = Number(documentXml.querySelector('preview')?.textContent || 0) || null;
  const overlays = Array.from(documentXml.querySelectorAll('overlays > overlay'))
    .map((overlay) => Number(overlay.getAttribute('number') || 0))
    .filter(Boolean);

  return {
    reachable: true,
    message: 'Conectado ao vMix pelo Bridge',
    latency_ms: latencyMs ?? null,
    version: documentXml.querySelector('version')?.textContent || null,
    edition: documentXml.querySelector('edition')?.textContent || null,
    active_title: inputs.find((input) => input.number === activeNumber)?.title || null,
    active_number: activeNumber,
    preview_title: inputs.find((input) => input.number === previewNumber)?.title || null,
    preview_number: previewNumber,
    inputs,
    playlists: inputs.filter((input) => input.type?.toLowerCase() === 'videolist').map((input) => input.title),
    overlays,
  };
}
