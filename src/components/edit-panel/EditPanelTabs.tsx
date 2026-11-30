
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Materia } from "@/types";
import { GCEntry } from "@/types/gc";
import { EditorTab } from "./EditorTab";
import { TeleprompterTab } from "./TeleprompterTab";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { resolveMateriaTelejornal } from "@/services/materia-telejornal";

interface EditPanelTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  formData: Partial<Materia>;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  onTagsChange: (tags: string[]) => void;
  onGcsChange?: (gcs: GCEntry[]) => void;
  onSave: () => void;
  onClose: () => void;
  isSaving: boolean;
  disabled?: boolean;
}

export const EditPanelTabs = ({
  activeTab,
  onTabChange,
  formData,
  onInputChange,
  onTagsChange,
  onGcsChange,
  onSave,
  onClose,
  isSaving,
  disabled = false
}: EditPanelTabsProps) => {
  const { data: telejornalId } = useQuery({
    queryKey: ['materia-telejornal', formData.bloco_id],
    enabled: Boolean(formData.bloco_id),
    queryFn: () => resolveMateriaTelejornal(formData.bloco_id, async (blocoId) => {
      const { data, error } = await supabase
        .from('blocos')
        .select('telejornal_id')
        .eq('id', blocoId)
        .maybeSingle();
      if (error) throw error;
      return data?.telejornal_id ?? null;
    }),
  });

  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <div className="border-b border-gray-200 sticky top-14 bg-white z-10">
        <TabsList className="w-full">
          <TabsTrigger value="editor" className="w-1/2">Editor</TabsTrigger>
          <TabsTrigger value="teleprompter" className="w-1/2">Lauda</TabsTrigger>
        </TabsList>
      </div>
      
      <EditorTab 
        telejornalId={telejornalId}
        formData={formData} 
        onInputChange={onInputChange} 
        onTagsChange={onTagsChange} 
        onGcsChange={onGcsChange}
        onSave={onSave} 
        onClose={onClose} 
        isSaving={isSaving}
        disabled={disabled}
      />
      
      <TeleprompterTab formData={formData} />
    </Tabs>
  );
};
