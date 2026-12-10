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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          entity_id: string | null
          entity_type: string
          id: string
          metadata: NonNullable<Json>
          note: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: NonNullable<Json>
          note?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: NonNullable<Json>
          note?: string | null
        }
        Relationships: []
      }
      api_request_logs: {
        Row: {
          created_at: string
          endpoint: string
          id: string
          ip_hash: string | null
          method: string
          query_string: string | null
          response_time_ms: number | null
          status_code: number
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: string
          ip_hash?: string | null
          method: string
          query_string?: string | null
          response_time_ms?: number | null
          status_code: number
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: string
          ip_hash?: string | null
          method?: string
          query_string?: string | null
          response_time_ms?: number | null
          status_code?: number
          user_agent?: string | null
        }
        Relationships: []
      }
      assistant_reindex_runs: {
        Row: {
          chunks_deleted: number
          chunks_inserted: number
          chunks_total: number
          chunks_unchanged: number
          chunks_updated: number
          error: string | null
          finished_at: string | null
          id: string
          source_keys: string[]
          started_at: string
          trigger: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          chunks_deleted?: number
          chunks_inserted?: number
          chunks_total?: number
          chunks_unchanged?: number
          chunks_updated?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          source_keys?: string[]
          started_at?: string
          trigger?: string
          triggered_by?: string | null
        }
        Update: {
          chunks_deleted?: number
          chunks_inserted?: number
          chunks_total?: number
          chunks_unchanged?: number
          chunks_updated?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          source_keys?: string[]
          started_at?: string
          trigger?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      assistant_settings: {
        Row: {
          embedding_model: string
          id: string
          max_context_chunks: number
          model: string
          similarity_threshold: number
          singleton: boolean
          system_prompt: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          embedding_model?: string
          id?: string
          max_context_chunks?: number
          model?: string
          similarity_threshold?: number
          singleton?: boolean
          system_prompt: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          embedding_model?: string
          id?: string
          max_context_chunks?: number
          model?: string
          similarity_threshold?: number
          singleton?: boolean
          system_prompt?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      assistant_sources: {
        Row: {
          created_at: string
          description: string | null
          enabled: boolean
          id: string
          key: string
          label: string
          last_chunk_count: number
          last_error: string | null
          last_indexed_at: string | null
          max_items: number
          top_k: number
          updated_at: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key: string
          label: string
          last_chunk_count?: number
          last_error?: string | null
          last_indexed_at?: string | null
          max_items?: number
          top_k?: number
          updated_at?: string
          weight?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          enabled?: boolean
          id?: string
          key?: string
          label?: string
          last_chunk_count?: number
          last_error?: string | null
          last_indexed_at?: string | null
          max_items?: number
          top_k?: number
          updated_at?: string
          weight?: number
        }
        Relationships: []
      }
      candidate_contributions: {
        Row: {
          attendance_pct: number | null
          bills_cosponsored: number | null
          bills_sponsored: number | null
          candidate_id: string
          created_at: string
          id: string
          legislature_number: number
          pmqs_count: number | null
          source_url: string | null
          speeches_count: number | null
          summary_en: string | null
          summary_mt: string | null
          synced_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendance_pct?: number | null
          bills_cosponsored?: number | null
          bills_sponsored?: number | null
          candidate_id: string
          created_at?: string
          id?: string
          legislature_number: number
          pmqs_count?: number | null
          source_url?: string | null
          speeches_count?: number | null
          summary_en?: string | null
          summary_mt?: string | null
          synced_at?: string | null
          updated_at?: string
        }
        Update: {
          attendance_pct?: number | null
          bills_cosponsored?: number | null
          bills_sponsored?: number | null
          candidate_id?: string
          created_at?: string
          id?: string
          legislature_number?: number
          pmqs_count?: number | null
          source_url?: string | null
          speeches_count?: number | null
          summary_en?: string | null
          summary_mt?: string | null
          synced_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_contributions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_contributions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_discovery_runs: {
        Row: {
          ai_model: string | null
          candidate_id: string
          error: string | null
          finished_at: string | null
          id: string
          metadata: NonNullable<Json>
          source_urls: string[]
          started_at: string
          status: string
          suggestion_count: number
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          ai_model?: string | null
          candidate_id: string
          error?: string | null
          finished_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          source_urls?: string[]
          started_at?: string
          status?: string
          suggestion_count?: number
          triggered_by?: string | null
        }
        Update: {
          ai_model?: string | null
          candidate_id?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          source_urls?: string[]
          started_at?: string
          status?: string
          suggestion_count?: number
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_discovery_runs_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_discovery_runs_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_districts: {
        Row: {
          candidate_id: string
          created_at: string
          district_id: string
          elected: boolean
          elected_via_casual: boolean
          elected_via_gcm: boolean
          elected_via_proportionality: boolean
          election_year: number
          id: string
          relinquished: boolean
          updated_at: string
          votes_first_count: number | null
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          district_id: string
          elected?: boolean
          elected_via_casual?: boolean
          elected_via_gcm?: boolean
          elected_via_proportionality?: boolean
          election_year: number
          id?: string
          relinquished?: boolean
          updated_at?: string
          votes_first_count?: number | null
        }
        Update: {
          candidate_id?: string
          created_at?: string
          district_id?: string
          elected?: boolean
          elected_via_casual?: boolean
          elected_via_gcm?: boolean
          elected_via_proportionality?: boolean
          election_year?: number
          id?: string
          relinquished?: boolean
          updated_at?: string
          votes_first_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_districts_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_districts_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_districts_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_endorsements: {
        Row: {
          attributed_role: string | null
          attributed_to: string
          candidate_id: string
          created_at: string
          id: string
          published_at: string | null
          quote_en: string | null
          quote_mt: string | null
          sort_order: number
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attributed_role?: string | null
          attributed_to: string
          candidate_id: string
          created_at?: string
          id?: string
          published_at?: string | null
          quote_en?: string | null
          quote_mt?: string | null
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Update: {
          attributed_role?: string | null
          attributed_to?: string
          candidate_id?: string
          created_at?: string
          id?: string
          published_at?: string | null
          quote_en?: string | null
          quote_mt?: string | null
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_endorsements_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_endorsements_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_field_suggestions: {
        Row: {
          ai_confidence: string | null
          ai_model: string | null
          ai_reason: string | null
          candidate_id: string
          created_at: string
          current_value: string | null
          field_key: string
          id: string
          review_note: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          run_id: string | null
          source_urls: string[]
          status: Database["public"]["Enums"]["candidate_suggestion_status"]
          suggested_value: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: string | null
          ai_model?: string | null
          ai_reason?: string | null
          candidate_id: string
          created_at?: string
          current_value?: string | null
          field_key: string
          id?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          source_urls?: string[]
          status?: Database["public"]["Enums"]["candidate_suggestion_status"]
          suggested_value: string
          updated_at?: string
        }
        Update: {
          ai_confidence?: string | null
          ai_model?: string | null
          ai_reason?: string | null
          candidate_id?: string
          created_at?: string
          current_value?: string | null
          field_key?: string
          id?: string
          review_note?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          run_id?: string | null
          source_urls?: string[]
          status?: Database["public"]["Enums"]["candidate_suggestion_status"]
          suggested_value?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_field_suggestions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_field_suggestions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_local_council_terms: {
        Row: {
          candidate_id: string
          council_name: string
          created_at: string
          election_year: number | null
          end_date: string | null
          id: string
          is_current: boolean
          locality: string | null
          notes: string | null
          party_id: string | null
          role: Database["public"]["Enums"]["local_council_role"]
          source_url: string | null
          start_date: string | null
          updated_at: string
          votes_first_count: number | null
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          council_name: string
          created_at?: string
          election_year?: number | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          locality?: string | null
          notes?: string | null
          party_id?: string | null
          role?: Database["public"]["Enums"]["local_council_role"]
          source_url?: string | null
          start_date?: string | null
          updated_at?: string
          votes_first_count?: number | null
        }
        Update: {
          candidate_id?: string
          council_name?: string
          created_at?: string
          election_year?: number | null
          end_date?: string | null
          id?: string
          is_current?: boolean
          locality?: string | null
          notes?: string | null
          party_id?: string | null
          role?: Database["public"]["Enums"]["local_council_role"]
          source_url?: string | null
          start_date?: string | null
          updated_at?: string
          votes_first_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "candidate_local_council_terms_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_local_council_terms_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidate_local_council_terms_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_media: {
        Row: {
          candidate_id: string
          created_at: string
          description: string | null
          embed_id: string | null
          id: string
          kind: Database["public"]["Enums"]["candidate_media_kind"]
          language: string | null
          provider: string | null
          published_at: string | null
          sort_order: number
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          description?: string | null
          embed_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["candidate_media_kind"]
          language?: string | null
          provider?: string | null
          published_at?: string | null
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          description?: string | null
          embed_id?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["candidate_media_kind"]
          language?: string | null
          provider?: string | null
          published_at?: string | null
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_media_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_media_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_positions: {
        Row: {
          body: string | null
          candidate_id: string
          created_at: string
          end_date: string | null
          id: string
          is_current: boolean
          legislature_number: number | null
          portfolio: string | null
          position_kind: Database["public"]["Enums"]["position_kind"]
          source_url: string | null
          start_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          candidate_id: string
          created_at?: string
          end_date?: string | null
          id?: string
          is_current?: boolean
          legislature_number?: number | null
          portfolio?: string | null
          position_kind?: Database["public"]["Enums"]["position_kind"]
          source_url?: string | null
          start_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          body?: string | null
          candidate_id?: string
          created_at?: string
          end_date?: string | null
          id?: string
          is_current?: boolean
          legislature_number?: number | null
          portfolio?: string | null
          position_kind?: Database["public"]["Enums"]["position_kind"]
          source_url?: string | null
          start_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_positions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_positions_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidate_sources: {
        Row: {
          candidate_id: string
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["source_kind"]
          label: string
          note_en: string | null
          note_mt: string | null
          publisher: string | null
          retrieved_at: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["source_kind"]
          label: string
          note_en?: string | null
          note_mt?: string | null
          publisher?: string | null
          retrieved_at?: string
          updated_at?: string
          url: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["source_kind"]
          label?: string
          note_en?: string | null
          note_mt?: string | null
          publisher?: string | null
          retrieved_at?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidate_sources_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "candidate_sources_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      candidates: {
        Row: {
          bio_en: string | null
          bio_mt: string | null
          birthplace: string | null
          casual_nomination_date: string | null
          casual_nomination_district_id: string | null
          casual_nomination_note_en: string | null
          casual_nomination_note_mt: string | null
          casual_nomination_source_url: string | null
          casual_nomination_submitted: boolean
          commission_confirmed: boolean
          commission_confirmed_at: string | null
          created_at: string
          custom_fields: NonNullable<Json>
          date_of_birth: string | null
          education: string | null
          electoral_confirmed: boolean
          email: string | null
          facebook: string | null
          full_name: string
          id: string
          imported_from: string | null
          instagram: string | null
          is_incumbent: boolean
          languages: string[] | null
          leadership_role: string | null
          linkedin: string | null
          not_contesting_2026: boolean
          not_contesting_note_en: string | null
          not_contesting_note_mt: string | null
          not_contesting_source_url: string | null
          notes: string | null
          office_address: string | null
          parlament_mt_url: string | null
          parliament_member_id: string | null
          parliament_synced_at: string | null
          party_id: string | null
          phone: string | null
          photo_url: string | null
          primary_district_id: string | null
          profession: string | null
          profession_bucket: string | null
          profession_code: string | null
          slug: string
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          tiktok: string | null
          twitter: string | null
          updated_at: string
          website: string | null
          youtube: string | null
        }
        ComputedFields: never
        Insert: {
          bio_en?: string | null
          bio_mt?: string | null
          birthplace?: string | null
          casual_nomination_date?: string | null
          casual_nomination_district_id?: string | null
          casual_nomination_note_en?: string | null
          casual_nomination_note_mt?: string | null
          casual_nomination_source_url?: string | null
          casual_nomination_submitted?: boolean
          commission_confirmed?: boolean
          commission_confirmed_at?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          date_of_birth?: string | null
          education?: string | null
          electoral_confirmed?: boolean
          email?: string | null
          facebook?: string | null
          full_name: string
          id?: string
          imported_from?: string | null
          instagram?: string | null
          is_incumbent?: boolean
          languages?: string[] | null
          leadership_role?: string | null
          linkedin?: string | null
          not_contesting_2026?: boolean
          not_contesting_note_en?: string | null
          not_contesting_note_mt?: string | null
          not_contesting_source_url?: string | null
          notes?: string | null
          office_address?: string | null
          parlament_mt_url?: string | null
          parliament_member_id?: string | null
          parliament_synced_at?: string | null
          party_id?: string | null
          phone?: string | null
          photo_url?: string | null
          primary_district_id?: string | null
          profession?: string | null
          profession_bucket?: string | null
          profession_code?: string | null
          slug: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          tiktok?: string | null
          twitter?: string | null
          updated_at?: string
          website?: string | null
          youtube?: string | null
        }
        Update: {
          bio_en?: string | null
          bio_mt?: string | null
          birthplace?: string | null
          casual_nomination_date?: string | null
          casual_nomination_district_id?: string | null
          casual_nomination_note_en?: string | null
          casual_nomination_note_mt?: string | null
          casual_nomination_source_url?: string | null
          casual_nomination_submitted?: boolean
          commission_confirmed?: boolean
          commission_confirmed_at?: string | null
          created_at?: string
          custom_fields?: NonNullable<Json>
          date_of_birth?: string | null
          education?: string | null
          electoral_confirmed?: boolean
          email?: string | null
          facebook?: string | null
          full_name?: string
          id?: string
          imported_from?: string | null
          instagram?: string | null
          is_incumbent?: boolean
          languages?: string[] | null
          leadership_role?: string | null
          linkedin?: string | null
          not_contesting_2026?: boolean
          not_contesting_note_en?: string | null
          not_contesting_note_mt?: string | null
          not_contesting_source_url?: string | null
          notes?: string | null
          office_address?: string | null
          parlament_mt_url?: string | null
          parliament_member_id?: string | null
          parliament_synced_at?: string | null
          party_id?: string | null
          phone?: string | null
          photo_url?: string | null
          primary_district_id?: string | null
          profession?: string | null
          profession_bucket?: string | null
          profession_code?: string | null
          slug?: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          tiktok?: string | null
          twitter?: string | null
          updated_at?: string
          website?: string | null
          youtube?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidates_casual_nomination_district_id_fkey"
            columns: ["casual_nomination_district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_primary_district_id_fkey"
            columns: ["primary_district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidates_profession_bucket_fkey"
            columns: ["profession_bucket"]
            isOneToOne: false
            referencedRelation: "profession_buckets"
            referencedColumns: ["slug"]
          },
          {
            foreignKeyName: "candidates_profession_code_fkey"
            columns: ["profession_code"]
            isOneToOne: false
            referencedRelation: "profession_codes"
            referencedColumns: ["code"]
          },
        ]
      }
      casual_predictions: {
        Row: {
          computed_at: string
          district_number: number
          election_year: number
          full_name: string
          id: string
          scenario: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          computed_at?: string
          district_number: number
          election_year: number
          full_name: string
          id?: string
          scenario: NonNullable<Json>
        }
        Update: {
          computed_at?: string
          district_number?: number
          election_year?: number
          full_name?: string
          id?: string
          scenario?: NonNullable<Json>
        }
        Relationships: []
      }
      community_authors: {
        Row: {
          bio_en: string | null
          bio_mt: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["community_author_kind"]
          logo_url: string | null
          name: string
          slug: string
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          bio_en?: string | null
          bio_mt?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["community_author_kind"]
          logo_url?: string | null
          name: string
          slug: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
          website?: string | null
        }
        Update: {
          bio_en?: string | null
          bio_mt?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["community_author_kind"]
          logo_url?: string | null
          name?: string
          slug?: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      community_imports: {
        Row: {
          author_id: string
          created_at: string
          error: string | null
          error_stack: string | null
          extracted: NonNullable<Json>
          file_path: string | null
          finished_at: string | null
          id: string
          imported_by: string | null
          language: string
          logs: NonNullable<Json>
          page_count: number | null
          progress: number
          source_kind: string
          source_url: string | null
          stage: string | null
          status: string
          summary: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          created_at?: string
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          file_path?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          language?: string
          logs?: NonNullable<Json>
          page_count?: number | null
          progress?: number
          source_kind: string
          source_url?: string | null
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          author_id?: string
          created_at?: string
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          file_path?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          language?: string
          logs?: NonNullable<Json>
          page_count?: number | null
          progress?: number
          source_kind?: string
          source_url?: string | null
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_imports_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "community_authors"
            referencedColumns: ["id"]
          },
        ]
      }
      community_proposal_links: {
        Row: {
          community_proposal_id: string
          created_at: string
          id: string
          party_proposal_id: string
        }
        ComputedFields: never
        Insert: {
          community_proposal_id: string
          created_at?: string
          id?: string
          party_proposal_id: string
        }
        Update: {
          community_proposal_id?: string
          created_at?: string
          id?: string
          party_proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_proposal_links_community_proposal_id_fkey"
            columns: ["community_proposal_id"]
            isOneToOne: false
            referencedRelation: "community_proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_proposal_links_party_proposal_id_fkey"
            columns: ["party_proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      community_proposals: {
        Row: {
          author_id: string
          category: string | null
          community_import_id: string | null
          created_at: string
          description_en: string | null
          description_mt: string | null
          id: string
          sort_order: number
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id: string
          category?: string | null
          community_import_id?: string | null
          created_at?: string
          description_en?: string | null
          description_mt?: string | null
          id?: string
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt?: string | null
          updated_at?: string
        }
        Update: {
          author_id?: string
          category?: string | null
          community_import_id?: string | null
          created_at?: string
          description_en?: string | null
          description_mt?: string | null
          id?: string
          sort_order?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          title_en?: string
          title_mt?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_proposals_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "community_authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_proposals_community_import_id_fkey"
            columns: ["community_import_id"]
            isOneToOne: false
            referencedRelation: "community_imports"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_field_definitions: {
        Row: {
          created_at: string
          entity_type: Database["public"]["Enums"]["custom_field_entity"]
          field_type: Database["public"]["Enums"]["custom_field_type"]
          help_text: string | null
          id: string
          key: string
          label: string
          options: NonNullable<Json>
          public_visible: boolean
          required: boolean
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_type: Database["public"]["Enums"]["custom_field_entity"]
          field_type?: Database["public"]["Enums"]["custom_field_type"]
          help_text?: string | null
          id?: string
          key: string
          label: string
          options?: NonNullable<Json>
          public_visible?: boolean
          required?: boolean
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          entity_type?: Database["public"]["Enums"]["custom_field_entity"]
          field_type?: Database["public"]["Enums"]["custom_field_type"]
          help_text?: string | null
          id?: string
          key?: string
          label?: string
          options?: NonNullable<Json>
          public_visible?: boolean
          required?: boolean
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      districts: {
        Row: {
          created_at: string
          id: string
          localities_en: string | null
          localities_mt: string | null
          name_en: string
          name_mt: string | null
          number: number
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          localities_en?: string | null
          localities_mt?: string | null
          name_en: string
          name_mt?: string | null
          number: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          localities_en?: string | null
          localities_mt?: string | null
          name_en?: string
          name_mt?: string | null
          number?: number
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Relationships: []
      }
      elcom_results_cache: {
        Row: {
          count_range: number
          created_at: string
          data: NonNullable<Json>
          district_number: number
          fetched_at: string
          id: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          count_range: number
          created_at?: string
          data: NonNullable<Json>
          district_number: number
          fetched_at?: string
          id?: string
          updated_at?: string
          year: number
        }
        Update: {
          count_range?: number
          created_at?: string
          data?: NonNullable<Json>
          district_number?: number
          fetched_at?: string
          id?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      gcm_allocations: {
        Row: {
          created_at: string
          election_year: number
          gender: string
          id: string
          notes: string | null
          party_id: string | null
          seats: number
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          election_year: number
          gender: string
          id?: string
          notes?: string | null
          party_id?: string | null
          seats?: number
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          election_year?: number
          gender?: string
          id?: string
          notes?: string | null
          party_id?: string | null
          seats?: number
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gcm_allocations_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_chunks: {
        Row: {
          content: string
          content_hash: string
          created_at: string
          embedding: string | null
          entity_id: string | null
          entity_type: string
          external_ref: string | null
          id: string
          metadata: NonNullable<Json>
          search_tsv: unknown
          source_key: string
          title: string | null
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          content_hash: string
          created_at?: string
          embedding?: string | null
          entity_id?: string | null
          entity_type: string
          external_ref?: string | null
          id?: string
          metadata?: NonNullable<Json>
          search_tsv?: never
          source_key: string
          title?: string | null
          updated_at?: string
          url?: string | null
        }
        Update: {
          content?: string
          content_hash?: string
          created_at?: string
          embedding?: string | null
          entity_id?: string | null
          entity_type?: string
          external_ref?: string | null
          id?: string
          metadata?: NonNullable<Json>
          search_tsv?: never
          source_key?: string
          title?: string | null
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      local_council_import_rows: {
        Row: {
          candidate_id: string | null
          candidate_name: string
          council_name: string
          council_term_id: string | null
          created_at: string
          elected: boolean | null
          election_year: number | null
          id: string
          import_id: string
          locality: string | null
          match_confidence: number | null
          match_notes: string | null
          party_id: string | null
          party_name: string | null
          raw: NonNullable<Json>
          role: Database["public"]["Enums"]["local_council_role"] | null
          status: Database["public"]["Enums"]["lc_import_row_status"]
          updated_at: string
          votes_first_count: number | null
        }
        ComputedFields: never
        Insert: {
          candidate_id?: string | null
          candidate_name: string
          council_name: string
          council_term_id?: string | null
          created_at?: string
          elected?: boolean | null
          election_year?: number | null
          id?: string
          import_id: string
          locality?: string | null
          match_confidence?: number | null
          match_notes?: string | null
          party_id?: string | null
          party_name?: string | null
          raw?: NonNullable<Json>
          role?: Database["public"]["Enums"]["local_council_role"] | null
          status?: Database["public"]["Enums"]["lc_import_row_status"]
          updated_at?: string
          votes_first_count?: number | null
        }
        Update: {
          candidate_id?: string | null
          candidate_name?: string
          council_name?: string
          council_term_id?: string | null
          created_at?: string
          elected?: boolean | null
          election_year?: number | null
          id?: string
          import_id?: string
          locality?: string | null
          match_confidence?: number | null
          match_notes?: string | null
          party_id?: string | null
          party_name?: string | null
          raw?: NonNullable<Json>
          role?: Database["public"]["Enums"]["local_council_role"] | null
          status?: Database["public"]["Enums"]["lc_import_row_status"]
          updated_at?: string
          votes_first_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "local_council_import_rows_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "local_council_import_rows_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "local_council_import_rows_council_term_id_fkey"
            columns: ["council_term_id"]
            isOneToOne: false
            referencedRelation: "candidate_local_council_terms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "local_council_import_rows_import_id_fkey"
            columns: ["import_id"]
            isOneToOne: false
            referencedRelation: "local_council_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "local_council_import_rows_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      local_council_imports: {
        Row: {
          council_filter: string | null
          created_at: string
          election_year: number | null
          error: string | null
          error_stack: string | null
          extracted: NonNullable<Json>
          finished_at: string | null
          id: string
          imported_by: string | null
          logs: NonNullable<Json>
          page_count: number | null
          progress: number
          source_url: string
          stage: string | null
          status: string
          summary: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          council_filter?: string | null
          created_at?: string
          election_year?: number | null
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          logs?: NonNullable<Json>
          page_count?: number | null
          progress?: number
          source_url: string
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          council_filter?: string | null
          created_at?: string
          election_year?: number | null
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          logs?: NonNullable<Json>
          page_count?: number | null
          progress?: number
          source_url?: string
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      manifesto_imports: {
        Row: {
          created_at: string
          error: string | null
          error_stack: string | null
          extracted: NonNullable<Json>
          file_path: string | null
          finished_at: string | null
          id: string
          imported_by: string | null
          language: string
          logs: NonNullable<Json>
          page_count: number | null
          party_id: string
          progress: number
          source_kind: string
          source_url: string | null
          stage: string | null
          status: string
          summary: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          file_path?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          language?: string
          logs?: NonNullable<Json>
          page_count?: number | null
          party_id: string
          progress?: number
          source_kind: string
          source_url?: string | null
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          error?: string | null
          error_stack?: string | null
          extracted?: NonNullable<Json>
          file_path?: string | null
          finished_at?: string | null
          id?: string
          imported_by?: string | null
          language?: string
          logs?: NonNullable<Json>
          page_count?: number | null
          party_id?: string
          progress?: number
          source_kind?: string
          source_url?: string | null
          stage?: string | null
          status?: string
          summary?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "manifesto_imports_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      news_articles: {
        Row: {
          created_at: string
          error: string | null
          fetched_at: string
          id: string
          published_at: string | null
          scan_status: string
          source_id: string
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          fetched_at?: string
          id?: string
          published_at?: string | null
          scan_status?: string
          source_id: string
          title?: string | null
          url: string
        }
        Update: {
          created_at?: string
          error?: string | null
          fetched_at?: string
          id?: string
          published_at?: string | null
          scan_status?: string
          source_id?: string
          title?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_articles_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      news_findings: {
        Row: {
          alert_seen_at: string | null
          article_id: string
          candidate_id: string | null
          confidence: number
          created_at: string
          extracted: NonNullable<Json>
          id: string
          kind: Database["public"]["Enums"]["news_finding_kind"]
          proposal_id: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          source_id: string
          status: Database["public"]["Enums"]["news_finding_status"]
          summary_en: string | null
          summary_mt: string | null
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alert_seen_at?: string | null
          article_id: string
          candidate_id?: string | null
          confidence?: number
          created_at?: string
          extracted?: NonNullable<Json>
          id?: string
          kind: Database["public"]["Enums"]["news_finding_kind"]
          proposal_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id: string
          status?: Database["public"]["Enums"]["news_finding_status"]
          summary_en?: string | null
          summary_mt?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          alert_seen_at?: string | null
          article_id?: string
          candidate_id?: string | null
          confidence?: number
          created_at?: string
          extracted?: NonNullable<Json>
          id?: string
          kind?: Database["public"]["Enums"]["news_finding_kind"]
          proposal_id?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          source_id?: string
          status?: Database["public"]["Enums"]["news_finding_status"]
          summary_en?: string | null
          summary_mt?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_findings_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "news_articles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_findings_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "news_findings_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_findings_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "news_findings_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      news_scan_runs: {
        Row: {
          articles_discovered: number
          articles_scanned: number
          created_at: string
          error: string | null
          findings_created: number
          finished_at: string | null
          id: string
          source_id: string | null
          started_at: string
          trigger: Database["public"]["Enums"]["news_scan_trigger"]
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          articles_discovered?: number
          articles_scanned?: number
          created_at?: string
          error?: string | null
          findings_created?: number
          finished_at?: string | null
          id?: string
          source_id?: string | null
          started_at?: string
          trigger: Database["public"]["Enums"]["news_scan_trigger"]
          triggered_by?: string | null
        }
        Update: {
          articles_discovered?: number
          articles_scanned?: number
          created_at?: string
          error?: string | null
          findings_created?: number
          finished_at?: string | null
          id?: string
          source_id?: string | null
          started_at?: string
          trigger?: Database["public"]["Enums"]["news_scan_trigger"]
          triggered_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_scan_runs_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "news_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      news_sources: {
        Row: {
          base_url: string
          created_at: string
          enabled: boolean
          id: string
          last_scanned_at: string | null
          name: string
          sitemap_url: string | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_url: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_scanned_at?: string | null
          name: string
          sitemap_url?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          base_url?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_scanned_at?: string | null
          name?: string
          sitemap_url?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      page_seo: {
        Row: {
          description: string | null
          id: string
          keywords: string[]
          lang: string
          noindex: boolean
          notes: string | null
          og_image: string | null
          path: string
          title: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          id?: string
          keywords?: string[]
          lang: string
          noindex?: boolean
          notes?: string | null
          og_image?: string | null
          path: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          description?: string | null
          id?: string
          keywords?: string[]
          lang?: string
          noindex?: boolean
          notes?: string | null
          og_image?: string | null
          path?: string
          title?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      parliament_terms: {
        Row: {
          candidate_id: string
          created_at: string
          district_id: string | null
          end_date: string | null
          id: string
          legislature_number: number
          notes: string | null
          party_id: string | null
          role: string | null
          source_url: string | null
          start_date: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          created_at?: string
          district_id?: string | null
          end_date?: string | null
          id?: string
          legislature_number: number
          notes?: string | null
          party_id?: string | null
          role?: string | null
          source_url?: string | null
          start_date: string
          updated_at?: string
        }
        Update: {
          candidate_id?: string
          created_at?: string
          district_id?: string | null
          end_date?: string | null
          id?: string
          legislature_number?: number
          notes?: string | null
          party_id?: string | null
          role?: string | null
          source_url?: string | null
          start_date?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parliament_terms_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "parliament_terms_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parliament_terms_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parliament_terms_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      parties: {
        Row: {
          color: string | null
          cover_image_url: string | null
          created_at: string
          description_en: string | null
          description_mt: string | null
          founded_year: number | null
          id: string
          imported_from: string | null
          leader_name: string | null
          logo_url: string | null
          name_en: string
          name_mt: string | null
          short_name: string | null
          slogan_en: string | null
          slogan_mt: string | null
          slug: string
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
          website: string | null
          wikipedia_url: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          cover_image_url?: string | null
          created_at?: string
          description_en?: string | null
          description_mt?: string | null
          founded_year?: number | null
          id?: string
          imported_from?: string | null
          leader_name?: string | null
          logo_url?: string | null
          name_en: string
          name_mt?: string | null
          short_name?: string | null
          slogan_en?: string | null
          slogan_mt?: string | null
          slug: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
          website?: string | null
          wikipedia_url?: string | null
        }
        Update: {
          color?: string | null
          cover_image_url?: string | null
          created_at?: string
          description_en?: string | null
          description_mt?: string | null
          founded_year?: number | null
          id?: string
          imported_from?: string | null
          leader_name?: string | null
          logo_url?: string | null
          name_en?: string
          name_mt?: string | null
          short_name?: string | null
          slogan_en?: string | null
          slogan_mt?: string | null
          slug?: string
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
          website?: string | null
          wikipedia_url?: string | null
        }
        Relationships: []
      }
      patrons: {
        Row: {
          created_at: string
          disclosure_note: string | null
          id: string
          logo_url: string | null
          name: string
          published: boolean
          sort_order: number
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          disclosure_note?: string | null
          id?: string
          logo_url?: string | null
          name: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          disclosure_note?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          published?: boolean
          sort_order?: number
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      profession_buckets: {
        Row: {
          created_at: string
          description_en: string | null
          icon: string | null
          label_en: string
          label_mt: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_en?: string | null
          icon?: string | null
          label_en: string
          label_mt?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string | null
          icon?: string | null
          label_en?: string
          label_mt?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      profession_codes: {
        Row: {
          active: boolean
          bucket: string | null
          code: string
          created_at: string
          major_group: string | null
          title_en: string
          title_mt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          bucket?: string | null
          code: string
          created_at?: string
          major_group?: string | null
          title_en: string
          title_mt?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          bucket?: string | null
          code?: string
          created_at?: string
          major_group?: string | null
          title_en?: string
          title_mt?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profession_codes_bucket_fkey"
            columns: ["bucket"]
            isOneToOne: false
            referencedRelation: "profession_buckets"
            referencedColumns: ["slug"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      proportionality_allocations: {
        Row: {
          created_at: string
          election_year: number
          id: string
          notes: string | null
          party_id: string | null
          seats: number
          source_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          election_year: number
          id?: string
          notes?: string | null
          party_id?: string | null
          seats?: number
          source_url?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          election_year?: number
          id?: string
          notes?: string | null
          party_id?: string | null
          seats?: number
          source_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proportionality_allocations_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_categories: {
        Row: {
          created_at: string
          description_en: string | null
          id: string
          name_en: string
          name_mt: string | null
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_en?: string | null
          id?: string
          name_en: string
          name_mt?: string | null
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description_en?: string | null
          id?: string
          name_en?: string
          name_mt?: string | null
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      proposal_category_assignments: {
        Row: {
          ai_confidence: string | null
          ai_model: string | null
          ai_reason: string | null
          assigned_at: string
          assigned_by: string
          category_id: string
          created_at: string
          id: string
          proposal_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          ai_confidence?: string | null
          ai_model?: string | null
          ai_reason?: string | null
          assigned_at?: string
          assigned_by?: string
          category_id: string
          created_at?: string
          id?: string
          proposal_id: string
          sort_order?: number
        }
        Update: {
          ai_confidence?: string | null
          ai_model?: string | null
          ai_reason?: string | null
          assigned_at?: string
          assigned_by?: string
          category_id?: string
          created_at?: string
          id?: string
          proposal_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposal_category_assignments_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "proposal_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_category_assignments_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_sources: {
        Row: {
          added_by: string | null
          created_at: string
          file_size: number | null
          id: string
          kind: string
          label: string | null
          media_type: string | null
          note: string | null
          proposal_id: string
          storage_path: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          created_at?: string
          file_size?: number | null
          id?: string
          kind?: string
          label?: string | null
          media_type?: string | null
          note?: string | null
          proposal_id: string
          storage_path?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          added_by?: string | null
          created_at?: string
          file_size?: number | null
          id?: string
          kind?: string
          label?: string | null
          media_type?: string | null
          note?: string | null
          proposal_id?: string
          storage_path?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_sources_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposals: {
        Row: {
          ai_extracted: boolean
          candidate_id: string | null
          category: string | null
          confirmed_in_manifesto: boolean
          created_at: string
          custom_fields: NonNullable<Json>
          description_en: string | null
          description_mt: string | null
          district_ids: string[]
          geo_scope: Database["public"]["Enums"]["proposal_geo_scope"]
          geo_tagged_at: string | null
          geo_tagged_by: string | null
          id: string
          localities: string[]
          manifesto_import_id: string | null
          manually_edited_at: string | null
          merge_note: string | null
          merged_at: string | null
          merged_into_id: string | null
          notes: string | null
          party_id: string | null
          source_url: string | null
          status: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ai_extracted?: boolean
          candidate_id?: string | null
          category?: string | null
          confirmed_in_manifesto?: boolean
          created_at?: string
          custom_fields?: NonNullable<Json>
          description_en?: string | null
          description_mt?: string | null
          district_ids?: string[]
          geo_scope?: Database["public"]["Enums"]["proposal_geo_scope"]
          geo_tagged_at?: string | null
          geo_tagged_by?: string | null
          id?: string
          localities?: string[]
          manifesto_import_id?: string | null
          manually_edited_at?: string | null
          merge_note?: string | null
          merged_at?: string | null
          merged_into_id?: string | null
          notes?: string | null
          party_id?: string | null
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt?: string | null
          updated_at?: string
        }
        Update: {
          ai_extracted?: boolean
          candidate_id?: string | null
          category?: string | null
          confirmed_in_manifesto?: boolean
          created_at?: string
          custom_fields?: NonNullable<Json>
          description_en?: string | null
          description_mt?: string | null
          district_ids?: string[]
          geo_scope?: Database["public"]["Enums"]["proposal_geo_scope"]
          geo_tagged_at?: string | null
          geo_tagged_by?: string | null
          id?: string
          localities?: string[]
          manifesto_import_id?: string | null
          manually_edited_at?: string | null
          merge_note?: string | null
          merged_at?: string | null
          merged_into_id?: string | null
          notes?: string | null
          party_id?: string | null
          source_url?: string | null
          status?: Database["public"]["Enums"]["review_status"]
          title_en?: string
          title_mt?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposals_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidate_experience_summary"
            referencedColumns: ["candidate_id"]
          },
          {
            foreignKeyName: "proposals_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_manifesto_import_id_fkey"
            columns: ["manifesto_import_id"]
            isOneToOne: false
            referencedRelation: "manifesto_imports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_merged_into_id_fkey"
            columns: ["merged_into_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposals_party_id_fkey"
            columns: ["party_id"]
            isOneToOne: false
            referencedRelation: "parties"
            referencedColumns: ["id"]
          },
        ]
      }
      public_donations: {
        Row: {
          amount_eur: number | null
          created_at: string
          display_name: string
          id: string
          kind: string
          message: string | null
          show_publicly: boolean
          stripe_session_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_eur?: number | null
          created_at?: string
          display_name: string
          id?: string
          kind?: string
          message?: string | null
          show_publicly?: boolean
          stripe_session_id?: string | null
          updated_at?: string
        }
        Update: {
          amount_eur?: number | null
          created_at?: string
          display_name?: string
          id?: string
          kind?: string
          message?: string | null
          show_publicly?: boolean
          stripe_session_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      site_disclaimers: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          message: string
          placement: string[]
          title: string
          updated_at: string
          variant: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          is_active?: boolean
          message: string
          placement?: string[]
          title: string
          updated_at?: string
          variant?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          message?: string
          placement?: string[]
          title?: string
          updated_at?: string
          variant?: string
        }
        Relationships: []
      }
      site_finance: {
        Row: {
          currency: string
          id: string
          monthly_cost_eur: number
          notes: string | null
          singleton: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          currency?: string
          id?: string
          monthly_cost_eur?: number
          notes?: string | null
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          currency?: string
          id?: string
          monthly_cost_eur?: number
          notes?: string | null
          singleton?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      site_resources: {
        Row: {
          created_at: string
          description_en: string
          description_mt: string
          host: string
          icon: Database["public"]["Enums"]["resource_icon"]
          id: string
          is_published: boolean
          slug: string
          sort_order: number
          tag_en: string
          tag_mt: string
          title_en: string
          title_mt: string
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description_en?: string
          description_mt?: string
          host: string
          icon?: Database["public"]["Enums"]["resource_icon"]
          id?: string
          is_published?: boolean
          slug: string
          sort_order?: number
          tag_en?: string
          tag_mt?: string
          title_en: string
          title_mt?: string
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          description_en?: string
          description_mt?: string
          host?: string
          icon?: Database["public"]["Enums"]["resource_icon"]
          id?: string
          is_published?: boolean
          slug?: string
          sort_order?: number
          tag_en?: string
          tag_mt?: string
          title_en?: string
          title_mt?: string
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      telegram_bot_state: {
        Row: {
          id: number
          update_offset: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: number
          update_offset?: number
          updated_at?: string
        }
        Update: {
          id?: number
          update_offset?: number
          updated_at?: string
        }
        Relationships: []
      }
      telegram_feedback: {
        Row: {
          answer: string | null
          chat_id: number
          command: string | null
          created_at: string
          id: string
          message_id: number
          question: string | null
          rating: number
          user_id: number | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          answer?: string | null
          chat_id: number
          command?: string | null
          created_at?: string
          id?: string
          message_id: number
          question?: string | null
          rating: number
          user_id?: number | null
          username?: string | null
        }
        Update: {
          answer?: string | null
          chat_id?: number
          command?: string | null
          created_at?: string
          id?: string
          message_id?: number
          question?: string | null
          rating?: number
          user_id?: number | null
          username?: string | null
        }
        Relationships: []
      }
      telegram_messages: {
        Row: {
          chat_id: number
          command: string | null
          created_at: string
          raw_update: NonNullable<Json>
          response: string | null
          text: string | null
          update_id: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          command?: string | null
          created_at?: string
          raw_update: NonNullable<Json>
          response?: string | null
          text?: string | null
          update_id: number
          username?: string | null
        }
        Update: {
          chat_id?: number
          command?: string | null
          created_at?: string
          raw_update?: NonNullable<Json>
          response?: string | null
          text?: string | null
          update_id?: number
          username?: string | null
        }
        Relationships: []
      }
      translation_overrides: {
        Row: {
          id: string
          key: string
          lang: string
          notes: string | null
          updated_at: string
          updated_by: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          key: string
          lang: string
          notes?: string | null
          updated_at?: string
          updated_by?: string | null
          value: string
        }
        Update: {
          id?: string
          key?: string
          lang?: string
          notes?: string | null
          updated_at?: string
          updated_by?: string | null
          value?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      voting_faq_sync_runs: {
        Row: {
          created_at: string
          error: string | null
          finished_at: string | null
          id: string
          items_added: number
          items_found: number
          items_updated: number
          source_key: string
          started_at: string
          triggered_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          items_added?: number
          items_found?: number
          items_updated?: number
          source_key: string
          started_at?: string
          triggered_by?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          finished_at?: string | null
          id?: string
          items_added?: number
          items_found?: number
          items_updated?: number
          source_key?: string
          started_at?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      voting_faqs: {
        Row: {
          answer_en: string | null
          answer_mt: string | null
          created_at: string
          external_hash: string | null
          id: string
          last_synced_at: string | null
          question_en: string | null
          question_mt: string | null
          sort_order: number
          source_key: string
          source_label: string
          source_url: string
          status: Database["public"]["Enums"]["review_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer_en?: string | null
          answer_mt?: string | null
          created_at?: string
          external_hash?: string | null
          id?: string
          last_synced_at?: string | null
          question_en?: string | null
          question_mt?: string | null
          sort_order?: number
          source_key: string
          source_label: string
          source_url: string
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Update: {
          answer_en?: string | null
          answer_mt?: string | null
          created_at?: string
          external_hash?: string | null
          id?: string
          last_synced_at?: string | null
          question_en?: string | null
          question_mt?: string | null
          sort_order?: number
          source_key?: string
          source_label?: string
          source_url?: string
          status?: Database["public"]["Enums"]["review_status"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      candidate_experience_summary: {
        Row: {
          cabinet_terms_count: number | null
          candidate_id: string | null
          councils_served: string[] | null
          current_portfolio: string | null
          current_position_kind: string | null
          currently_sitting: boolean | null
          first_legislature: number | null
          has_ever_been_mep: boolean | null
          has_ever_been_minister: boolean | null
          has_ever_been_pm: boolean | null
          is_current_councillor: boolean | null
          is_current_mayor: boolean | null
          last_legislature: number | null
          local_council_terms_count: number | null
          parliamentary_terms_count: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      find_similar_community_proposals: {
        Args: {
          _author_id: string
          _limit?: number
          _threshold?: number
          _title: string
        }
        Returns: {
          description_en: string
          id: string
          score: number
          status: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt: string
        }[]
      }
      find_similar_proposals: {
        Args: {
          _limit?: number
          _party_id: string
          _threshold?: number
          _title: string
        }
        Returns: {
          description_en: string
          id: string
          score: number
          status: Database["public"]["Enums"]["review_status"]
          title_en: string
          title_mt: string
        }[]
      }
      get_my_roles: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["app_role"][]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_staff: { Args: { _user_id: string }; Returns: boolean }
      search_knowledge_chunks: {
        Args: {
          match_count?: number
          query_text: string
          source_filter?: string[]
        }
        Returns: {
          content: string
          entity_id: string
          entity_type: string
          id: string
          metadata: Json
          similarity: number
          source_key: string
          title: string
          url: string
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
    }
    Enums: {
      app_role: "admin" | "editor" | "viewer"
      candidate_media_kind:
        | "video"
        | "podcast"
        | "interview"
        | "speech"
        | "article"
      candidate_suggestion_status:
        | "pending"
        | "approved"
        | "rejected"
        | "superseded"
      community_author_kind:
        | "individual"
        | "ngo"
        | "union"
        | "business"
        | "academic"
        | "faith"
        | "other"
      custom_field_entity: "candidate" | "proposal"
      custom_field_type:
        | "text"
        | "textarea"
        | "number"
        | "boolean"
        | "date"
        | "url"
        | "select"
      lc_import_row_status:
        | "pending"
        | "matched"
        | "imported"
        | "rejected"
        | "duplicate"
      local_council_role: "mayor" | "deputy_mayor" | "councillor" | "co_opted"
      news_finding_kind:
        | "proposal"
        | "new_candidate"
        | "election_development"
        | "not_relevant"
      news_finding_status: "pending" | "accepted" | "dismissed" | "reviewed"
      news_scan_trigger: "cron" | "manual"
      position_kind:
        | "prime_minister"
        | "deputy_pm"
        | "minister"
        | "parliamentary_secretary"
        | "cabinet_member"
        | "opposition_leader"
        | "shadow_minister"
        | "speaker"
        | "deputy_speaker"
        | "whip"
        | "committee_chair"
        | "committee_member"
        | "mep"
        | "other"
      proposal_geo_scope: "national" | "regional" | "local"
      resource_icon:
        | "globe"
        | "landmark"
        | "barchart"
        | "newspaper"
        | "book"
        | "scale"
        | "users"
        | "flag"
        | "filetext"
        | "helpcircle"
        | "messages"
        | "map"
        | "network"
      review_status: "draft" | "pending_review" | "published" | "archived"
      source_kind: "official" | "manifesto" | "news" | "social" | "other"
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
      app_role: ["admin", "editor", "viewer"],
      candidate_media_kind: [
        "video",
        "podcast",
        "interview",
        "speech",
        "article",
      ],
      candidate_suggestion_status: [
        "pending",
        "approved",
        "rejected",
        "superseded",
      ],
      community_author_kind: [
        "individual",
        "ngo",
        "union",
        "business",
        "academic",
        "faith",
        "other",
      ],
      custom_field_entity: ["candidate", "proposal"],
      custom_field_type: [
        "text",
        "textarea",
        "number",
        "boolean",
        "date",
        "url",
        "select",
      ],
      lc_import_row_status: [
        "pending",
        "matched",
        "imported",
        "rejected",
        "duplicate",
      ],
      local_council_role: ["mayor", "deputy_mayor", "councillor", "co_opted"],
      news_finding_kind: [
        "proposal",
        "new_candidate",
        "election_development",
        "not_relevant",
      ],
      news_finding_status: ["pending", "accepted", "dismissed", "reviewed"],
      news_scan_trigger: ["cron", "manual"],
      position_kind: [
        "prime_minister",
        "deputy_pm",
        "minister",
        "parliamentary_secretary",
        "cabinet_member",
        "opposition_leader",
        "shadow_minister",
        "speaker",
        "deputy_speaker",
        "whip",
        "committee_chair",
        "committee_member",
        "mep",
        "other",
      ],
      proposal_geo_scope: ["national", "regional", "local"],
      resource_icon: [
        "globe",
        "landmark",
        "barchart",
        "newspaper",
        "book",
        "scale",
        "users",
        "flag",
        "filetext",
        "helpcircle",
        "messages",
        "map",
        "network",
      ],
      review_status: ["draft", "pending_review", "published", "archived"],
      source_kind: ["official", "manifesto", "news", "social", "other"],
    },
  },
} as const
