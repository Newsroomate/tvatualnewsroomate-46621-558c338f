
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Materia } from "@/types";
import { GCEntry } from "@/types/gc";
import { AllCapsGCButton } from "./AllCapsGCButton";
import { LinhaFinaButton } from "./LinhaFinaButton";
import { GCListEditor } from "./GCListEditor";
import { GCSendPanel } from "./GCSendPanel";
import { useRef } from "react";

interface EditorFormFieldsProps {
  formData: Partial<Materia>;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onGcsChange?: (gcs: GCEntry[]) => void;
  disabled?: boolean;
  telejornalId?: string | null;
}

export const EditorFormFields = ({
  formData,
  onInputChange,
  onGcsChange,
  disabled = false,
  telejornalId
}: EditorFormFieldsProps) => {
  const gcTextareaRef = useRef<HTMLTextAreaElement>(null);
  const cabecaTextareaRef = useRef<HTMLTextAreaElement>(null);
  const textoTextareaRef = useRef<HTMLTextAreaElement>(null);

  const handleGCTextChange = (newText: string) => {
    const syntheticEvent = {
      target: {
        id: 'gc',
        value: newText
      }
    } as React.ChangeEvent<HTMLTextAreaElement>;
    
    onInputChange(syntheticEvent);
  };

  const handleCabecaTextChange = (newText: string) => {
    const syntheticEvent = {
      target: {
        id: 'cabeca',
        value: newText
      }
    } as React.ChangeEvent<HTMLTextAreaElement>;
    
    onInputChange(syntheticEvent);
  };

  const handleTextoTextChange = (newText: string) => {
    const syntheticEvent = {
      target: {
        id: 'texto',
        value: newText
      }
    } as React.ChangeEvent<HTMLTextAreaElement>;
    
    onInputChange(syntheticEvent);
  };

  return (
    <>
      <div className="space-y-1.5">
        <Label htmlFor="retranca">Retranca</Label>
        <Input 
          id="retranca" 
          value={formData.retranca || ''} 
          onChange={onInputChange}
          disabled={disabled}
        />
      </div>
      
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <Label htmlFor="cabeca">Cabeça</Label>
          <AllCapsGCButton 
            textareaRef={cabecaTextareaRef}
            onTextChange={handleCabecaTextChange}
          />
        </div>
        <Textarea 
          ref={cabecaTextareaRef}
          id="cabeca" 
          rows={3} 
          value={formData.cabeca || ''} 
          onChange={onInputChange} 
          placeholder="Texto da cabeça do VT que será lido pelo apresentador."
          disabled={disabled}
        />
      </div>

      {onGcsChange ? (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center gap-2">
            <Label>GCs (Geradores de Caracteres)</Label>
            <GCSendPanel
              telejornalId={telejornalId}
              onApplyTemplate={handleGCTextChange}
              disabled={disabled}
            />
          </div>
          <GCListEditor
            telejornalId={telejornalId}
            formData={formData}
            gcs={Array.isArray(formData.gcs) ? (formData.gcs as GCEntry[]) : []}
            onChange={onGcsChange}
            disabled={disabled}
          />
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <Label htmlFor="gc">GC (Gerador de Caracteres)</Label>
            <div className="flex items-center gap-1">
              <LinhaFinaButton
                texto={formData.texto || ''}
                onApply={handleGCTextChange}
                disabled={disabled}
              />
              <AllCapsGCButton 
                textareaRef={gcTextareaRef}
                onTextChange={handleGCTextChange}
              />
            </div>
          </div>
          <Textarea 
            ref={gcTextareaRef}
            id="gc" 
            rows={4} 
            value={formData.gc || ''} 
            onChange={onInputChange} 
            placeholder="Texto do GC que será exibido na tela durante a matéria."
            disabled={disabled}
          />
        </div>
      )}
      
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <Label htmlFor="texto">Corpo da Matéria</Label>
          <AllCapsGCButton 
            textareaRef={textoTextareaRef}
            onTextChange={handleTextoTextChange}
          />
        </div>
        <Textarea 
          ref={textoTextareaRef}
          id="texto" 
          rows={10} 
          value={formData.texto || ''} 
          onChange={onInputChange} 
          placeholder="Texto completo da matéria."
          disabled={disabled}
        />
      </div>
    </>
  );
};
