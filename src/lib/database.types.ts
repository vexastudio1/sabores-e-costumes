export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      sabores_admins: {
        Row: {
          created_at: string;
          email: string;
          user_id: string | null;
        };
        Insert: {
          created_at?: string;
          email: string;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
      sabores_highlights: {
        Row: {
          availability_label: string;
          category_slug: string;
          created_at: string;
          created_by: string | null;
          description: string;
          id: number;
          is_published: boolean;
          sort_order: number;
          title: string;
          updated_at: string;
        };
        Insert: {
          availability_label?: string;
          category_slug: string;
          created_at?: string;
          created_by?: string | null;
          description: string;
          id?: never;
          is_published?: boolean;
          sort_order?: number;
          title: string;
          updated_at?: string;
        };
        Update: {
          availability_label?: string;
          category_slug?: string;
          created_at?: string;
          created_by?: string | null;
          description?: string;
          id?: never;
          is_published?: boolean;
          sort_order?: number;
          title?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type HighlightRow = Database["public"]["Tables"]["sabores_highlights"]["Row"];
export type HighlightInsert = Database["public"]["Tables"]["sabores_highlights"]["Insert"];
export type HighlightUpdate = Database["public"]["Tables"]["sabores_highlights"]["Update"];
