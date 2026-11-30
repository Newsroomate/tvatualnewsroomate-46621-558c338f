export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      blocos: {
        Row: {
          created_at: string | null
          id: string
          nome: string
          ordem: number
          telejornal_id: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          nome: string
          ordem: number
          telejornal_id?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          nome?: string
          ordem?: number
          telejornal_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blocos_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      contatos_entrevistados: {
        Row: {
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          nome: string
          telefone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          nome: string
          telefone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          nome?: string
          telefone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      deleted_items_trash: {
        Row: {
          created_at: string
          deleted_at: string
          deleted_by: string
          entity_id: string
          entity_name: string | null
          entity_type: string
          expires_at: string
          id: string
          restored_at: string | null
          snapshot: Json
        }
        Insert: {
          created_at?: string
          deleted_at?: string
          deleted_by: string
          entity_id: string
          entity_name?: string | null
          entity_type: string
          expires_at?: string
          id?: string
          restored_at?: string | null
          snapshot: Json
        }
        Update: {
          created_at?: string
          deleted_at?: string
          deleted_by?: string
          entity_id?: string
          entity_name?: string | null
          entity_type?: string
          expires_at?: string
          id?: string
          restored_at?: string | null
          snapshot?: Json
        }
        Relationships: []
      }
      entrevistas: {
        Row: {
          created_at: string | null
          data_entrevista: string | null
          descricao: string | null
          duracao: number | null
          entrevistado: string
          id: string
          local: string | null
          observacoes: string | null
          reporter: string | null
          status: string | null
          tema: string | null
          titulo: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          data_entrevista?: string | null
          descricao?: string | null
          duracao?: number | null
          entrevistado: string
          id?: string
          local?: string | null
          observacoes?: string | null
          reporter?: string | null
          status?: string | null
          tema?: string | null
          titulo: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data_entrevista?: string | null
          descricao?: string | null
          duracao?: number | null
          entrevistado?: string
          id?: string
          local?: string | null
          observacoes?: string | null
          reporter?: string | null
          status?: string | null
          tema?: string | null
          titulo?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      entrevistas_telejornal: {
        Row: {
          created_at: string | null
          entrevista_id: string
          id: string
          telejornal_id: string
        }
        Insert: {
          created_at?: string | null
          entrevista_id: string
          id?: string
          telejornal_id: string
        }
        Update: {
          created_at?: string | null
          entrevista_id?: string
          id?: string
          telejornal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_telejornal_entrevista_id_fkey"
            columns: ["entrevista_id"]
            isOneToOne: false
            referencedRelation: "entrevistas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_telejornal_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      espelhos_backup: {
        Row: {
          backup_type: string
          created_at: string
          created_by: string | null
          data: Json
          id: string
          notes: string | null
          scope: string
          total_blocos: number
          total_espelhos: number
          total_materias: number
          total_pautas: number
          total_telejornais: number
        }
        Insert: {
          backup_type?: string
          created_at?: string
          created_by?: string | null
          data: Json
          id?: string
          notes?: string | null
          scope?: string
          total_blocos?: number
          total_espelhos?: number
          total_materias?: number
          total_pautas?: number
          total_telejornais?: number
        }
        Update: {
          backup_type?: string
          created_at?: string
          created_by?: string | null
          data?: Json
          id?: string
          notes?: string | null
          scope?: string
          total_blocos?: number
          total_espelhos?: number
          total_materias?: number
          total_pautas?: number
          total_telejornais?: number
        }
        Relationships: []
      }
      espelhos_salvos: {
        Row: {
          created_at: string
          data_referencia: string
          data_salvamento: string
          estrutura: Json
          id: string
          nome: string
          telejornal_id: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          data_referencia: string
          data_salvamento?: string
          estrutura: Json
          id?: string
          nome: string
          telejornal_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          data_referencia?: string
          data_salvamento?: string
          estrutura?: Json
          id?: string
          nome?: string
          telejornal_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      gc_pacote_grafico: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          layout: Json
          media_type: string | null
          media_url: string | null
          telejornal_id: string | null
          tipo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          layout?: Json
          media_type?: string | null
          media_url?: string | null
          telejornal_id?: string | null
          tipo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          layout?: Json
          media_type?: string | null
          media_url?: string | null
          telejornal_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      gc_saved_entries: {
        Row: {
          created_at: string
          id: string
          linha1: string
          linha2: string | null
          tipo: string
          updated_at: string
          use_count: number
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          linha1: string
          linha2?: string | null
          tipo: string
          updated_at?: string
          use_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          linha1?: string
          linha2?: string | null
          tipo?: string
          updated_at?: string
          use_count?: number
          user_id?: string
        }
        Relationships: []
      }
      gc_templates: {
        Row: {
          campos: Json
          categoria: string
          created_at: string
          created_by: string | null
          id: string
          nome: string
          telejornal_id: string | null
          updated_at: string
        }
        Insert: {
          campos?: Json
          categoria?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome: string
          telejornal_id?: string | null
          updated_at?: string
        }
        Update: {
          campos?: Json
          categoria?: string
          created_at?: string
          created_by?: string | null
          id?: string
          nome?: string
          telejornal_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      materia_edit_history: {
        Row: {
          action: string
          bloco_id: string | null
          changed_fields: string[] | null
          created_at: string
          diff: Json | null
          id: string
          materia_id: string
          restored_at: string | null
          retranca: string | null
          snapshot: Json | null
          telejornal_id: string | null
          user_id: string
        }
        Insert: {
          action?: string
          bloco_id?: string | null
          changed_fields?: string[] | null
          created_at?: string
          diff?: Json | null
          id?: string
          materia_id: string
          restored_at?: string | null
          retranca?: string | null
          snapshot?: Json | null
          telejornal_id?: string | null
          user_id: string
        }
        Update: {
          action?: string
          bloco_id?: string | null
          changed_fields?: string[] | null
          created_at?: string
          diff?: Json | null
          id?: string
          materia_id?: string
          restored_at?: string | null
          retranca?: string | null
          snapshot?: Json | null
          telejornal_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      materias: {
        Row: {
          bloco_id: string | null
          cabeca: string | null
          clip: string | null
          created_at: string | null
          duracao: number | null
          editor: string | null
          equipamento: string | null
          gc: string | null
          gcs: Json
          horario_exibicao: string | null
          id: string
          is_from_snapshot: boolean | null
          local_gravacao: string | null
          ordem: number
          pagina: string | null
          reporter: string | null
          retranca: string
          status: string | null
          tags: string[] | null
          tempo_clip: string | null
          texto: string | null
          tipo_material: string | null
          updated_at: string | null
          vmix_link_type: string | null
          vmix_target: string | null
        }
        Insert: {
          bloco_id?: string | null
          cabeca?: string | null
          clip?: string | null
          created_at?: string | null
          duracao?: number | null
          editor?: string | null
          equipamento?: string | null
          gc?: string | null
          gcs?: Json
          horario_exibicao?: string | null
          id?: string
          is_from_snapshot?: boolean | null
          local_gravacao?: string | null
          ordem: number
          pagina?: string | null
          reporter?: string | null
          retranca: string
          status?: string | null
          tags?: string[] | null
          tempo_clip?: string | null
          texto?: string | null
          tipo_material?: string | null
          updated_at?: string | null
          vmix_link_type?: string | null
          vmix_target?: string | null
        }
        Update: {
          bloco_id?: string | null
          cabeca?: string | null
          clip?: string | null
          created_at?: string | null
          duracao?: number | null
          editor?: string | null
          equipamento?: string | null
          gc?: string | null
          gcs?: Json
          horario_exibicao?: string | null
          id?: string
          is_from_snapshot?: boolean | null
          local_gravacao?: string | null
          ordem?: number
          pagina?: string | null
          reporter?: string | null
          retranca?: string
          status?: string | null
          tags?: string[] | null
          tempo_clip?: string | null
          texto?: string | null
          tipo_material?: string | null
          updated_at?: string | null
          vmix_link_type?: string | null
          vmix_target?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "materias_bloco_id_fkey"
            columns: ["bloco_id"]
            isOneToOne: false
            referencedRelation: "blocos"
            referencedColumns: ["id"]
          },
        ]
      }
      materias_locks: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          locked_at: string
          materia_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          locked_at?: string
          materia_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          locked_at?: string
          materia_id?: string
          user_id?: string
        }
        Relationships: []
      }
      materias_snapshots: {
        Row: {
          bloco_nome: string | null
          bloco_ordem: number | null
          cabeca: string | null
          clip: string | null
          created_at: string | null
          created_by: string | null
          duracao: number | null
          equipamento: string | null
          gc: string | null
          horario_exibicao: string | null
          id: string
          is_snapshot: boolean | null
          local_gravacao: string | null
          materia_original_id: string | null
          ordem: number
          pagina: string | null
          reporter: string | null
          retranca: string
          snapshot_id: string | null
          status: string | null
          tags: string[] | null
          tempo_clip: string | null
          texto: string | null
          tipo_material: string | null
          updated_at: string | null
          vmix_link_type: string | null
          vmix_target: string | null
        }
        Insert: {
          bloco_nome?: string | null
          bloco_ordem?: number | null
          cabeca?: string | null
          clip?: string | null
          created_at?: string | null
          created_by?: string | null
          duracao?: number | null
          equipamento?: string | null
          gc?: string | null
          horario_exibicao?: string | null
          id?: string
          is_snapshot?: boolean | null
          local_gravacao?: string | null
          materia_original_id?: string | null
          ordem?: number
          pagina?: string | null
          reporter?: string | null
          retranca: string
          snapshot_id?: string | null
          status?: string | null
          tags?: string[] | null
          tempo_clip?: string | null
          texto?: string | null
          tipo_material?: string | null
          updated_at?: string | null
          vmix_link_type?: string | null
          vmix_target?: string | null
        }
        Update: {
          bloco_nome?: string | null
          bloco_ordem?: number | null
          cabeca?: string | null
          clip?: string | null
          created_at?: string | null
          created_by?: string | null
          duracao?: number | null
          equipamento?: string | null
          gc?: string | null
          horario_exibicao?: string | null
          id?: string
          is_snapshot?: boolean | null
          local_gravacao?: string | null
          materia_original_id?: string | null
          ordem?: number
          pagina?: string | null
          reporter?: string | null
          retranca?: string
          snapshot_id?: string | null
          status?: string | null
          tags?: string[] | null
          tempo_clip?: string | null
          texto?: string | null
          tipo_material?: string | null
          updated_at?: string | null
          vmix_link_type?: string | null
          vmix_target?: string | null
        }
        Relationships: []
      }
      modelos_salvos: {
        Row: {
          created_at: string
          descricao: string | null
          estrutura: Json
          id: string
          nome: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          descricao?: string | null
          estrutura: Json
          id?: string
          nome: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descricao?: string | null
          estrutura?: Json
          id?: string
          nome?: string
          updated_at?: string
        }
        Relationships: []
      }
      pautas: {
        Row: {
          created_at: string | null
          data_cobertura: string | null
          deleted_at: string | null
          deleted_by: string | null
          descricao: string | null
          encaminhamento: string | null
          entrevistado: string | null
          entrevistados_contatos: Json
          horario: string | null
          id: string
          informacoes: string | null
          local: string | null
          produtor: string | null
          programa: string | null
          proposta: string | null
          reporter: string | null
          status: string | null
          titulo: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          data_cobertura?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          descricao?: string | null
          encaminhamento?: string | null
          entrevistado?: string | null
          entrevistados_contatos?: Json
          horario?: string | null
          id?: string
          informacoes?: string | null
          local?: string | null
          produtor?: string | null
          programa?: string | null
          proposta?: string | null
          reporter?: string | null
          status?: string | null
          titulo: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data_cobertura?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          descricao?: string | null
          encaminhamento?: string | null
          entrevistado?: string | null
          entrevistados_contatos?: Json
          horario?: string | null
          id?: string
          informacoes?: string | null
          local?: string | null
          produtor?: string | null
          programa?: string | null
          proposta?: string | null
          reporter?: string | null
          status?: string | null
          titulo?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      pautas_telejornal: {
        Row: {
          created_at: string | null
          id: string
          pauta_id: string
          telejornal_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          pauta_id: string
          telejornal_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          pauta_id?: string
          telejornal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "pautas_telejornal_pauta_id_fkey"
            columns: ["pauta_id"]
            isOneToOne: false
            referencedRelation: "pautas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pautas_telejornal_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      permission_audit_logs: {
        Row: {
          action: string
          actor_user_id: string
          created_at: string
          details: Json | null
          id: string
          new_role: Database["public"]["Enums"]["user_role"] | null
          old_role: Database["public"]["Enums"]["user_role"] | null
          permission_type: Database["public"]["Enums"]["permission_type"] | null
          target_user_id: string
          telejornal_id: string | null
          timestamp: string
        }
        Insert: {
          action: string
          actor_user_id: string
          created_at?: string
          details?: Json | null
          id?: string
          new_role?: Database["public"]["Enums"]["user_role"] | null
          old_role?: Database["public"]["Enums"]["user_role"] | null
          permission_type?:
            | Database["public"]["Enums"]["permission_type"]
            | null
          target_user_id: string
          telejornal_id?: string | null
          timestamp?: string
        }
        Update: {
          action?: string
          actor_user_id?: string
          created_at?: string
          details?: Json | null
          id?: string
          new_role?: Database["public"]["Enums"]["user_role"] | null
          old_role?: Database["public"]["Enums"]["user_role"] | null
          permission_type?:
            | Database["public"]["Enums"]["permission_type"]
            | null
          target_user_id?: string
          telejornal_id?: string | null
          timestamp?: string
        }
        Relationships: []
      }
      playlist_items: {
        Row: {
          clip: string | null
          created_at: string
          created_by: string | null
          duracao: number | null
          id: string
          materia_id: string | null
          notas: string | null
          ordem: number
          status: string
          telejornal_id: string
          tipo: string | null
          titulo: string
          updated_at: string
        }
        Insert: {
          clip?: string | null
          created_at?: string
          created_by?: string | null
          duracao?: number | null
          id?: string
          materia_id?: string | null
          notas?: string | null
          ordem?: number
          status?: string
          telejornal_id: string
          tipo?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          clip?: string | null
          created_at?: string
          created_by?: string | null
          duracao?: number | null
          id?: string
          materia_id?: string | null
          notas?: string | null
          ordem?: number
          status?: string
          telejornal_id?: string
          tipo?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      playout_status: {
        Row: {
          created_at: string
          current_item_started_at: string | null
          current_materia_id: string | null
          id: string
          started_at: string | null
          status: Database["public"]["Enums"]["playout_status_type"]
          telejornal_id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          current_item_started_at?: string | null
          current_materia_id?: string | null
          id?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["playout_status_type"]
          telejornal_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          current_item_started_at?: string | null
          current_materia_id?: string | null
          id?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["playout_status_type"]
          telejornal_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      playout_triggers: {
        Row: {
          created_at: string
          created_by: string | null
          execute_at: string
          id: string
          materia_id: string
          offset_ms: number
          ordem: number
          trigger_data: Json
          trigger_type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          execute_at?: string
          id?: string
          materia_id: string
          offset_ms?: number
          ordem?: number
          trigger_data?: Json
          trigger_type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          execute_at?: string
          id?: string
          materia_id?: string
          offset_ms?: number
          ordem?: number
          trigger_data?: Json
          trigger_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name?: string | null
          id: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      reportagens: {
        Row: {
          created_at: string | null
          data_gravacao: string | null
          descricao: string | null
          duracao: number | null
          editor: string | null
          equipamento: string | null
          id: string
          local_gravacao: string | null
          observacoes: string | null
          reporter: string | null
          status: string | null
          titulo: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          data_gravacao?: string | null
          descricao?: string | null
          duracao?: number | null
          editor?: string | null
          equipamento?: string | null
          id?: string
          local_gravacao?: string | null
          observacoes?: string | null
          reporter?: string | null
          status?: string | null
          titulo: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data_gravacao?: string | null
          descricao?: string | null
          duracao?: number | null
          editor?: string | null
          equipamento?: string | null
          id?: string
          local_gravacao?: string | null
          observacoes?: string | null
          reporter?: string | null
          status?: string | null
          titulo?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      reportagens_telejornal: {
        Row: {
          created_at: string | null
          id: string
          reportagem_id: string
          telejornal_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          reportagem_id: string
          telejornal_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          reportagem_id?: string
          telejornal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reportagens_telejornal_reportagem_id_fkey"
            columns: ["reportagem_id"]
            isOneToOne: false
            referencedRelation: "reportagens"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reportagens_telejornal_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      telejornais: {
        Row: {
          created_at: string | null
          espelho_aberto: boolean | null
          hora_fim: string | null
          hora_inicio: string | null
          horario: string | null
          id: string
          nome: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          espelho_aberto?: boolean | null
          hora_fim?: string | null
          hora_inicio?: string | null
          horario?: string | null
          id?: string
          nome: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          espelho_aberto?: boolean | null
          hora_fim?: string | null
          hora_inicio?: string | null
          horario?: string | null
          id?: string
          nome?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      user_permissions: {
        Row: {
          assigned_by: string | null
          created_at: string | null
          id: string
          is_granted: boolean
          permission: Database["public"]["Enums"]["permission_type"]
          user_id: string
        }
        Insert: {
          assigned_by?: string | null
          created_at?: string | null
          id?: string
          is_granted?: boolean
          permission: Database["public"]["Enums"]["permission_type"]
          user_id: string
        }
        Update: {
          assigned_by?: string | null
          created_at?: string | null
          id?: string
          is_granted?: boolean
          permission?: Database["public"]["Enums"]["permission_type"]
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          assigned_at: string | null
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Insert: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string | null
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_telejornal_access: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["user_role"]
          telejornal_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["user_role"]
          telejornal_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["user_role"]
          telejornal_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_telejornal_access_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      viewer_messages: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string | null
          id: string
          media_url: string | null
          message_text: string
          message_type: string | null
          phone_number: string
          profile_photo_url: string | null
          received_at: string | null
          sender_name: string | null
          sent_to_vmix_at: string | null
          status: string | null
          telejornal_id: string | null
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          media_url?: string | null
          message_text: string
          message_type?: string | null
          phone_number: string
          profile_photo_url?: string | null
          received_at?: string | null
          sender_name?: string | null
          sent_to_vmix_at?: string | null
          status?: string | null
          telejornal_id?: string | null
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string | null
          id?: string
          media_url?: string | null
          message_text?: string
          message_type?: string | null
          phone_number?: string
          profile_photo_url?: string | null
          received_at?: string | null
          sender_name?: string | null
          sent_to_vmix_at?: string | null
          status?: string | null
          telejornal_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "viewer_messages_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      vmix_commands: {
        Row: {
          action: string
          created_at: string
          created_by: string | null
          executed_at: string | null
          id: string
          result: Json | null
          status: string
          telejornal_id: string
          urls: Json
        }
        Insert: {
          action: string
          created_at?: string
          created_by?: string | null
          executed_at?: string | null
          id?: string
          result?: Json | null
          status?: string
          telejornal_id: string
          urls?: Json
        }
        Update: {
          action?: string
          created_at?: string
          created_by?: string | null
          executed_at?: string | null
          id?: string
          result?: Json | null
          status?: string
          telejornal_id?: string
          urls?: Json
        }
        Relationships: [
          {
            foreignKeyName: "vmix_commands_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      vmix_settings: {
        Row: {
          bridge_info: Json | null
          bridge_last_seen: string | null
          bridge_latency_ms: number | null
          bridge_token: string
          bridge_vmix_ok: boolean | null
          connection_mode: string
          created_at: string | null
          gc_field_mappings: Json
          id: string
          is_active: boolean | null
          message_field: string
          name_field: string
          overlay_number: number
          photo_field: string
          telejornal_id: string | null
          title_input_name: string
          updated_at: string | null
          vmix_host: string
          vmix_port: number
        }
        Insert: {
          bridge_info?: Json | null
          bridge_last_seen?: string | null
          bridge_latency_ms?: number | null
          bridge_token?: string
          bridge_vmix_ok?: boolean | null
          connection_mode?: string
          created_at?: string | null
          gc_field_mappings?: Json
          id?: string
          is_active?: boolean | null
          message_field?: string
          name_field?: string
          overlay_number?: number
          photo_field?: string
          telejornal_id?: string | null
          title_input_name?: string
          updated_at?: string | null
          vmix_host?: string
          vmix_port?: number
        }
        Update: {
          bridge_info?: Json | null
          bridge_last_seen?: string | null
          bridge_latency_ms?: number | null
          bridge_token?: string
          bridge_vmix_ok?: boolean | null
          connection_mode?: string
          created_at?: string | null
          gc_field_mappings?: Json
          id?: string
          is_active?: boolean | null
          message_field?: string
          name_field?: string
          overlay_number?: number
          photo_field?: string
          telejornal_id?: string | null
          title_input_name?: string
          updated_at?: string | null
          vmix_host?: string
          vmix_port?: number
        }
        Relationships: [
          {
            foreignKeyName: "vmix_settings_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: true
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
      vmix_trigger_logs: {
        Row: {
          action: string
          created_at: string
          duration_ms: number | null
          error_detail: string | null
          id: string
          link_type: string | null
          materia_id: string | null
          materia_retranca: string | null
          message: string | null
          source: string
          success: boolean
          target: string | null
          telejornal_id: string | null
          user_id: string | null
          user_name: string | null
          vmix_host: string | null
          vmix_port: number | null
        }
        Insert: {
          action?: string
          created_at?: string
          duration_ms?: number | null
          error_detail?: string | null
          id?: string
          link_type?: string | null
          materia_id?: string | null
          materia_retranca?: string | null
          message?: string | null
          source?: string
          success?: boolean
          target?: string | null
          telejornal_id?: string | null
          user_id?: string | null
          user_name?: string | null
          vmix_host?: string | null
          vmix_port?: number | null
        }
        Update: {
          action?: string
          created_at?: string
          duration_ms?: number | null
          error_detail?: string | null
          id?: string
          link_type?: string | null
          materia_id?: string | null
          materia_retranca?: string | null
          message?: string | null
          source?: string
          success?: boolean
          target?: string | null
          telejornal_id?: string | null
          user_id?: string | null
          user_name?: string | null
          vmix_host?: string | null
          vmix_port?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "vmix_trigger_logs_materia_id_fkey"
            columns: ["materia_id"]
            isOneToOne: false
            referencedRelation: "materias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vmix_trigger_logs_telejornal_id_fkey"
            columns: ["telejornal_id"]
            isOneToOne: false
            referencedRelation: "telejornais"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_update_user_role: {
        Args: {
          _new_role: Database["public"]["Enums"]["user_role"]
          _target_user_id: string
        }
        Returns: undefined
      }
      can_access_telejornal: {
        Args: { _telejornal_id: string; _user_id: string }
        Returns: boolean
      }
      can_view_audit: { Args: { _user_id: string }; Returns: boolean }
      cleanup_expired_locks: { Args: never; Returns: undefined }
      cleanup_expired_trash: { Args: never; Returns: number }
      cleanup_old_backups: { Args: never; Returns: undefined }
      cleanup_old_materia_history: { Args: never; Returns: number }
      create_full_backup: {
        Args: { _created_by?: string; _notes?: string; _type?: string }
        Returns: string
      }
      enable_realtime: { Args: { table_name: string }; Returns: boolean }
      force_release_materia_lock: {
        Args: { p_materia_id: string }
        Returns: boolean
      }
      get_current_user_role: { Args: never; Returns: string }
      get_effective_telejornal_role: {
        Args: { _telejornal_id: string; _user_id: string }
        Returns: string
      }
      get_user_permissions: {
        Args: { _user_id: string }
        Returns: {
          permission: string
        }[]
      }
      has_effective_permission: {
        Args: {
          _permission: Database["public"]["Enums"]["permission_type"]
          _telejornal_id?: string
          _user_id: string
        }
        Returns: boolean
      }
      has_permission: {
        Args: {
          _permission: Database["public"]["Enums"]["permission_type"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_trash_manager: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      permission_type:
        | "criar_materia"
        | "editar_materia"
        | "excluir_materia"
        | "criar_bloco"
        | "editar_bloco"
        | "excluir_bloco"
        | "criar_telejornal"
        | "editar_telejornal"
        | "excluir_telejornal"
        | "gerenciar_espelho"
        | "fechar_espelho"
        | "criar_pauta"
        | "editar_pauta"
        | "excluir_pauta"
        | "visualizar_todas_pautas"
        | "gerenciar_usuarios"
        | "gerenciar_permissoes"
        | "visualizar_snapshots"
        | "excluir_snapshots"
        | "duplicar_materia"
        | "copiar_materia"
        | "colar_materia"
        | "reordenar_materias"
        | "transferir_materias"
        | "copiar_bloco"
        | "colar_bloco"
        | "renomear_bloco"
        | "salvar_modelo"
        | "aplicar_modelo"
        | "excluir_modelo"
        | "visualizar_modelos"
        | "exportar_gc"
        | "exportar_playout"
        | "exportar_lauda"
        | "exportar_clip_retranca"
        | "exportar_rss"
        | "visualizar_teleprompter"
        | "visualizar_laudas"
        | "busca_profunda"
        | "visualizar_historico_espelhos"
        | "abrir_espelho"
        | "salvar_espelho"
        | "editar_espelho_salvo"
        | "excluir_espelho_salvo"
        | "criar_snapshot"
        | "editar_snapshot"
      playout_status_type: "idle" | "running" | "paused"
      user_role: "reporter" | "editor" | "editor_chefe" | "produtor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      permission_type: [
        "criar_materia",
        "editar_materia",
        "excluir_materia",
        "criar_bloco",
        "editar_bloco",
        "excluir_bloco",
        "criar_telejornal",
        "editar_telejornal",
        "excluir_telejornal",
        "gerenciar_espelho",
        "fechar_espelho",
        "criar_pauta",
        "editar_pauta",
        "excluir_pauta",
        "visualizar_todas_pautas",
        "gerenciar_usuarios",
        "gerenciar_permissoes",
        "visualizar_snapshots",
        "excluir_snapshots",
        "duplicar_materia",
        "copiar_materia",
        "colar_materia",
        "reordenar_materias",
        "transferir_materias",
        "copiar_bloco",
        "colar_bloco",
        "renomear_bloco",
        "salvar_modelo",
        "aplicar_modelo",
        "excluir_modelo",
        "visualizar_modelos",
        "exportar_gc",
        "exportar_playout",
        "exportar_lauda",
        "exportar_clip_retranca",
        "exportar_rss",
        "visualizar_teleprompter",
        "visualizar_laudas",
        "busca_profunda",
        "visualizar_historico_espelhos",
        "abrir_espelho",
        "salvar_espelho",
        "editar_espelho_salvo",
        "excluir_espelho_salvo",
        "criar_snapshot",
        "editar_snapshot",
      ],
      playout_status_type: ["idle", "running", "paused"],
      user_role: ["reporter", "editor", "editor_chefe", "produtor"],
    },
  },
} as const
