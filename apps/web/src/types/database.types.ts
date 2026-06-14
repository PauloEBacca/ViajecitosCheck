export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5'
  }
  public: {
    Tables: {
      blog_post_images: {
        Row: {
          id: string
          post_id: string
          sort_order: number
          storage_path: string
        }
        Insert: {
          id?: string
          post_id: string
          sort_order?: number
          storage_path: string
        }
        Update: {
          id?: string
          post_id?: string
          sort_order?: number
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: 'blog_post_images_post_id_fkey'
            columns: ['post_id']
            isOneToOne: false
            referencedRelation: 'blog_posts'
            referencedColumns: ['id']
          },
        ]
      }
      blog_posts: {
        Row: {
          body: string | null
          created_at: string
          destination: string | null
          id: string
          title: string
          trip_date: string | null
          user_id: string
        }
        Insert: {
          body?: string | null
          created_at?: string
          destination?: string | null
          id?: string
          title: string
          trip_date?: string | null
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          destination?: string | null
          id?: string
          title?: string
          trip_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      blog_reflections: {
        Row: {
          after_text: string | null
          before_text: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          after_text?: string | null
          before_text?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          after_text?: string | null
          before_text?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      checklist_items: {
        Row: {
          checked: boolean
          item_id: string
          user_id: string
        }
        Insert: {
          checked?: boolean
          item_id: string
          user_id: string
        }
        Update: {
          checked?: boolean
          item_id?: string
          user_id?: string
        }
        Relationships: []
      }
      dreams: {
        Row: {
          created_at: string
          id: string
          image_path: string
          mood: Database['public']['Enums']['dream_mood']
          note: string | null
          place: string
          priority: Database['public']['Enums']['dream_priority']
          status: Database['public']['Enums']['dream_status']
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          image_path: string
          mood?: Database['public']['Enums']['dream_mood']
          note?: string | null
          place: string
          priority?: Database['public']['Enums']['dream_priority']
          status?: Database['public']['Enums']['dream_status']
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_path?: string
          mood?: Database['public']['Enums']['dream_mood']
          note?: string | null
          place?: string
          priority?: Database['public']['Enums']['dream_priority']
          status?: Database['public']['Enums']['dream_status']
          user_id?: string
        }
        Relationships: []
      }
      future_self_messages: {
        Row: {
          message: string | null
          reveal_at: string | null
          user_id: string
        }
        Insert: {
          message?: string | null
          reveal_at?: string | null
          user_id: string
        }
        Update: {
          message?: string | null
          reveal_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      happiness_stats: {
        Row: {
          count: number
          streak_days: string[]
          user_id: string
        }
        Insert: {
          count?: number
          streak_days?: string[]
          user_id: string
        }
        Update: {
          count?: number
          streak_days?: string[]
          user_id?: string
        }
        Relationships: []
      }
      home_countdowns: {
        Row: {
          trip_date: string | null
          user_id: string
        }
        Insert: {
          trip_date?: string | null
          user_id: string
        }
        Update: {
          trip_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string
          id: string
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name: string
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      quiz_results: {
        Row: {
          completed_at: string
          id: string
          user_id: string
          winner: string
        }
        Insert: {
          completed_at?: string
          id?: string
          user_id: string
          winner: string
        }
        Update: {
          completed_at?: string
          id?: string
          user_id?: string
          winner?: string
        }
        Relationships: []
      }
      quotes: {
        Row: {
          author: string | null
          id: number
          text: string
        }
        Insert: {
          author?: string | null
          id?: number
          text: string
        }
        Update: {
          author?: string | null
          id?: number
          text?: string
        }
        Relationships: []
      }
      travel_moments: {
        Row: {
          created_at: string
          id: string
          text: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          text: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      travel_retos: {
        Row: {
          done: boolean
          id: string
          sort_order: number
          text: string
          user_id: string
        }
        Insert: {
          done?: boolean
          id?: string
          sort_order?: number
          text: string
          user_id: string
        }
        Update: {
          done?: boolean
          id?: string
          sort_order?: number
          text?: string
          user_id?: string
        }
        Relationships: []
      }
      trip_budgets: {
        Row: {
          reserve: number
          rows: Json
          total: number
          user_id: string
        }
        Insert: {
          reserve?: number
          rows?: Json
          total?: number
          user_id: string
        }
        Update: {
          reserve?: number
          rows?: Json
          total?: number
          user_id?: string
        }
        Relationships: []
      }
      trip_energy: {
        Row: {
          user_id: string
          value: number
        }
        Insert: {
          user_id: string
          value?: number
        }
        Update: {
          user_id?: string
          value?: number
        }
        Relationships: []
      }
      user_favorite_quotes: {
        Row: {
          created_at: string
          quote_id: number
          user_id: string
        }
        Insert: {
          created_at?: string
          quote_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          quote_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'user_favorite_quotes_quote_id_fkey'
            columns: ['quote_id']
            isOneToOne: false
            referencedRelation: 'quotes'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      dream_mood: 'relax' | 'aventura' | 'social' | 'desconexion'
      dream_priority: 'alta' | 'media' | 'baja'
      dream_status: 'sueno' | 'en_proceso' | 'logrado'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row']
