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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          entity_id: string | null
          entity_type: string
          id: number
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type: string
          id?: never
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          entity_id?: string | null
          entity_type?: string
          id?: never
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_contacts: {
        Row: {
          bank_id: string
          created_at: string
          department: string | null
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          created_at?: string
          department?: string | null
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
        }
        Update: {
          bank_id?: string
          created_at?: string
          department?: string | null
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_contacts_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_product_installations: {
        Row: {
          bank_id: string
          current_version: string | null
          environment: Database["public"]["Enums"]["environment_type"]
          id: string
          notes: string | null
          product_id: string
          target_version: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          current_version?: string | null
          environment?: Database["public"]["Enums"]["environment_type"]
          id?: string
          notes?: string | null
          product_id: string
          target_version?: string | null
          updated_at?: string
        }
        Update: {
          bank_id?: string
          current_version?: string | null
          environment?: Database["public"]["Enums"]["environment_type"]
          id?: string
          notes?: string | null
          product_id?: string
          target_version?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bank_product_installations_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bank_product_installations_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      bank_projects: {
        Row: {
          bank_id: string
          created_at: string
          description: string | null
          id: string
          name: string
          start_date: string | null
          status: string
          target_date: string | null
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          created_at?: string
          description?: string | null
          id?: string
          name: string
          start_date?: string | null
          status?: string
          target_date?: string | null
        }
        Update: {
          bank_id?: string
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          start_date?: string | null
          status?: string
          target_date?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bank_projects_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
        ]
      }
      banks: {
        Row: {
          country: string
          created_at: string
          id: string
          name: string
          notes: string | null
          short_name: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country?: string
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          short_name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          short_name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      dn_ticket_updates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          new_status: Database["public"]["Enums"]["ticket_status"] | null
          previous_status: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id: string
          update_type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          id?: string
          new_status?: Database["public"]["Enums"]["ticket_status"] | null
          previous_status?: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id: string
          update_type: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          new_status?: Database["public"]["Enums"]["ticket_status"] | null
          previous_status?: Database["public"]["Enums"]["ticket_status"] | null
          ticket_id?: string
          update_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "dn_ticket_updates_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dn_ticket_updates_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "dn_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      dn_tickets: {
        Row: {
          bank_id: string | null
          description: string | null
          escalation_level: string | null
          id: string
          last_dn_response: string | null
          last_dn_response_at: string | null
          opened_at: string
          owner_id: string | null
          priority: Database["public"]["Enums"]["priority_level"]
          product_id: string | null
          resolution: string | null
          resolved_at: string | null
          status: Database["public"]["Enums"]["ticket_status"]
          ticket_number: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          description?: string | null
          escalation_level?: string | null
          id?: string
          last_dn_response?: string | null
          last_dn_response_at?: string | null
          opened_at?: string
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          product_id?: string | null
          resolution?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          ticket_number: string
          title: string
          updated_at?: string
        }
        Update: {
          bank_id?: string | null
          description?: string | null
          escalation_level?: string | null
          id?: string
          last_dn_response?: string | null
          last_dn_response_at?: string | null
          opened_at?: string
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          product_id?: string | null
          resolution?: string | null
          resolved_at?: string | null
          status?: Database["public"]["Enums"]["ticket_status"]
          ticket_number?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dn_tickets_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dn_tickets_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dn_tickets_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      fixes: {
        Row: {
          applied_at: string | null
          artifact_path: string | null
          bank_id: string | null
          created_at: string
          created_by: string | null
          environment: Database["public"]["Enums"]["environment_type"] | null
          id: string
          notes: string | null
          product_id: string | null
          promoted_to_production: boolean
          test_result: string | null
          title: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          applied_at?: string | null
          artifact_path?: string | null
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          environment?: Database["public"]["Enums"]["environment_type"] | null
          id?: string
          notes?: string | null
          product_id?: string | null
          promoted_to_production?: boolean
          test_result?: string | null
          title: string
          version?: string | null
        }
        Update: {
          applied_at?: string | null
          artifact_path?: string | null
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          environment?: Database["public"]["Enums"]["environment_type"] | null
          id?: string
          notes?: string | null
          product_id?: string | null
          promoted_to_production?: boolean
          test_result?: string | null
          title?: string
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fixes_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fixes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fixes_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_files: {
        Row: {
          bank_id: string | null
          category: string
          created_at: string
          description: string | null
          id: string
          product_id: string | null
          storage_path: string
          title: string
          uploaded_by: string | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          category: string
          created_at?: string
          description?: string | null
          id?: string
          product_id?: string | null
          storage_path: string
          title: string
          uploaded_by?: string | null
          version?: string | null
        }
        Update: {
          bank_id?: string | null
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          product_id?: string | null
          storage_path?: string
          title?: string
          uploaded_by?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_files_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_files_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      license_events: {
        Row: {
          created_by: string | null
          details: string | null
          event_date: string
          event_type: string
          id: string
          license_id: string
        }
        ComputedFields: never
        Insert: {
          created_by?: string | null
          details?: string | null
          event_date?: string
          event_type: string
          id?: string
          license_id: string
        }
        Update: {
          created_by?: string | null
          details?: string | null
          event_date?: string
          event_type?: string
          id?: string
          license_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "license_events_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "license_events_license_id_fkey"
            columns: ["license_id"]
            isOneToOne: false
            referencedRelation: "licenses"
            referencedColumns: ["id"]
          },
        ]
      }
      licenses: {
        Row: {
          bank_id: string
          created_at: string
          expires_at: string | null
          id: string
          issued_at: string | null
          license_reference: string | null
          notes: string | null
          product_id: string | null
          reminder_days: number
          server_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          license_reference?: string | null
          notes?: string | null
          product_id?: string | null
          reminder_days?: number
          server_id?: string | null
          status?: string
        }
        Update: {
          bank_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          issued_at?: string | null
          license_reference?: string | null
          notes?: string | null
          product_id?: string | null
          reminder_days?: number
          server_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "licenses_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "licenses_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "servers"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_windows: {
        Row: {
          bank_id: string
          created_at: string
          created_by: string | null
          description: string | null
          ends_at: string
          id: string
          server_id: string | null
          starts_at: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at: string
          id?: string
          server_id?: string | null
          starts_at: string
          status?: string
          title: string
        }
        Update: {
          bank_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          ends_at?: string
          id?: string
          server_id?: string | null
          starts_at?: string
          status?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_windows_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_windows_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_windows_server_id_fkey"
            columns: ["server_id"]
            isOneToOne: false
            referencedRelation: "servers"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          category: string
          created_at: string
          id: string
          read_at: string | null
          recipient_id: string
          target_url: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          body: string
          category?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id: string
          target_url?: string | null
          title: string
        }
        Update: {
          body?: string
          category?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id?: string
          target_url?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          vendor?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          vendor?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          is_active: boolean
          job_title: string | null
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id: string
          is_active?: boolean
          job_title?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          is_active?: boolean
          job_title?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      servers: {
        Row: {
          bank_id: string
          created_at: string
          environment: Database["public"]["Enums"]["environment_type"]
          hostname: string | null
          id: string
          ip_address: unknown
          notes: string | null
          operating_system: string | null
          product_id: string | null
          product_version: string | null
        }
        ComputedFields: never
        Insert: {
          bank_id: string
          created_at?: string
          environment: Database["public"]["Enums"]["environment_type"]
          hostname?: string | null
          id?: string
          ip_address?: unknown
          notes?: string | null
          operating_system?: string | null
          product_id?: string | null
          product_version?: string | null
        }
        Update: {
          bank_id?: string
          created_at?: string
          environment?: Database["public"]["Enums"]["environment_type"]
          hostname?: string | null
          id?: string
          ip_address?: unknown
          notes?: string | null
          operating_system?: string | null
          product_id?: string | null
          product_version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "servers_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "servers_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      task_comments: {
        Row: {
          author_id: string | null
          body: string
          created_at: string
          id: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          created_at?: string
          id?: string
          task_id: string
        }
        Update: {
          author_id?: string | null
          body?: string
          created_at?: string
          id?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_comments_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_status_history: {
        Row: {
          changed_by: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["task_status"] | null
          id: string
          note: string | null
          task_id: string
          to_status: Database["public"]["Enums"]["task_status"]
        }
        ComputedFields: never
        Insert: {
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["task_status"] | null
          id?: string
          note?: string | null
          task_id: string
          to_status: Database["public"]["Enums"]["task_status"]
        }
        Update: {
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["task_status"] | null
          id?: string
          note?: string | null
          task_id?: string
          to_status?: Database["public"]["Enums"]["task_status"]
        }
        Relationships: [
          {
            foreignKeyName: "task_status_history_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "task_status_history_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          bank_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_at: string | null
          id: string
          owner_id: string | null
          priority: Database["public"]["Enums"]["priority_level"]
          project_id: string | null
          status: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title: string
          updated_at?: string
        }
        Update: {
          bank_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_at?: string | null
          id?: string
          owner_id?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          project_id?: string | null
          status?: Database["public"]["Enums"]["task_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "bank_projects"
            referencedColumns: ["id"]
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
      app_role: "admin" | "manager" | "engineer" | "viewer"
      environment_type: "production" | "uat" | "development" | "dr"
      priority_level: "low" | "medium" | "high" | "critical"
      task_status:
        | "open"
        | "in_progress"
        | "pending"
        | "completed"
        | "cancelled"
      ticket_status:
        | "open"
        | "in_progress"
        | "waiting_dn"
        | "waiting_bank"
        | "resolved"
        | "closed"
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
      app_role: ["admin", "manager", "engineer", "viewer"],
      environment_type: ["production", "uat", "development", "dr"],
      priority_level: ["low", "medium", "high", "critical"],
      task_status: ["open", "in_progress", "pending", "completed", "cancelled"],
      ticket_status: [
        "open",
        "in_progress",
        "waiting_dn",
        "waiting_bank",
        "resolved",
        "closed",
      ],
    },
  },
} as const
