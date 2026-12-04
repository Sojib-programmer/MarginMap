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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          target_id: string | null
          target_type: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          workspace_id: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          target_id?: string | null
          target_type?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      alerts: {
        Row: {
          channel: string
          created_at: string
          enabled: boolean
          id: string
          last_triggered_at: string | null
          rule_config: NonNullable<Json>
          rule_type: string
          saved_search: NonNullable<Json>
          user_id: string
          variant_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          channel?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_triggered_at?: string | null
          rule_config?: NonNullable<Json>
          rule_type: string
          saved_search?: NonNullable<Json>
          user_id: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          channel?: string
          created_at?: string
          enabled?: boolean
          id?: string
          last_triggered_at?: string | null
          rule_config?: NonNullable<Json>
          rule_type?: string
          saved_search?: NonNullable<Json>
          user_id?: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alerts_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alerts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      api_keys: {
        Row: {
          created_at: string
          created_by: string
          id: string
          key_hash: string
          key_prefix: string
          last_used_at: string | null
          name: string
          revoked_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          key_hash: string
          key_prefix: string
          last_used_at?: string | null
          name: string
          revoked_at?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          key_hash?: string
          key_prefix?: string
          last_used_at?: string | null
          name?: string
          revoked_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_keys_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      api_requests: {
        Row: {
          created_at: string
          endpoint: string
          id: number
          key_id: string | null
          latency_ms: number | null
          status: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: never
          key_id?: string | null
          latency_ms?: number | null
          status: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: never
          key_id?: string | null
          latency_ms?: number | null
          status?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "api_requests_key_id_fkey"
            columns: ["key_id"]
            isOneToOne: false
            referencedRelation: "api_keys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "api_requests_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      brands: {
        Row: {
          id: string
          name: string
          normalized_name: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          normalized_name: string
          website_url?: string | null
        }
        Update: {
          id?: string
          name?: string
          normalized_name?: string
          website_url?: string | null
        }
        Relationships: []
      }
      categories: {
        Row: {
          attribute_schema: NonNullable<Json>
          id: string
          name: string
          parent_id: string | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          attribute_schema?: NonNullable<Json>
          id?: string
          name: string
          parent_id?: string | null
          slug: string
        }
        Update: {
          attribute_schema?: NonNullable<Json>
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          handled: boolean
          id: string
          message: string
          name: string
          topic: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          handled?: boolean
          id?: string
          message: string
          name: string
          topic: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          handled?: boolean
          id?: string
          message?: string
          name?: string
          topic?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      data_sources: {
        Row: {
          active: boolean
          attribution_text: string | null
          base_url: string | null
          id: string
          is_live: boolean
          last_error_at: string | null
          last_error_text: string | null
          last_refreshed_at: string | null
          marketplace: string | null
          name: string
          refresh_interval_minutes: number | null
          refresh_policy: string | null
          snapshot_date: string | null
          source_type: Database["public"]["Enums"]["record_source_type"]
          terms_url: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          attribution_text?: string | null
          base_url?: string | null
          id?: string
          is_live?: boolean
          last_error_at?: string | null
          last_error_text?: string | null
          last_refreshed_at?: string | null
          marketplace?: string | null
          name: string
          refresh_interval_minutes?: number | null
          refresh_policy?: string | null
          snapshot_date?: string | null
          source_type: Database["public"]["Enums"]["record_source_type"]
          terms_url?: string | null
        }
        Update: {
          active?: boolean
          attribution_text?: string | null
          base_url?: string | null
          id?: string
          is_live?: boolean
          last_error_at?: string | null
          last_error_text?: string | null
          last_refreshed_at?: string | null
          marketplace?: string | null
          name?: string
          refresh_interval_minutes?: number | null
          refresh_policy?: string | null
          snapshot_date?: string | null
          source_type?: Database["public"]["Enums"]["record_source_type"]
          terms_url?: string | null
        }
        Relationships: []
      }
      deal_evaluations: {
        Row: {
          assumptions: NonNullable<Json>
          confidence: number | null
          created_at: string
          days_to_sell_estimate: number | null
          expected_sale_high: number | null
          expected_sale_low: number | null
          expected_sale_mid: number | null
          id: string
          input: NonNullable<Json>
          label: string | null
          net_proceeds: number | null
          offer_id: string | null
          profit: number | null
          roi_pct: number | null
          score: number | null
          user_id: string
          variant_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          assumptions?: NonNullable<Json>
          confidence?: number | null
          created_at?: string
          days_to_sell_estimate?: number | null
          expected_sale_high?: number | null
          expected_sale_low?: number | null
          expected_sale_mid?: number | null
          id?: string
          input?: NonNullable<Json>
          label?: string | null
          net_proceeds?: number | null
          offer_id?: string | null
          profit?: number | null
          roi_pct?: number | null
          score?: number | null
          user_id: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          assumptions?: NonNullable<Json>
          confidence?: number | null
          created_at?: string
          days_to_sell_estimate?: number | null
          expected_sale_high?: number | null
          expected_sale_low?: number | null
          expected_sale_mid?: number | null
          id?: string
          input?: NonNullable<Json>
          label?: string | null
          net_proceeds?: number | null
          offer_id?: string | null
          profit?: number | null
          roi_pct?: number | null
          score?: number | null
          user_id?: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "deal_evaluations_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_evaluations_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deal_evaluations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback: {
        Row: {
          created_at: string
          detail: string | null
          entity_id: string | null
          entity_type: string
          id: string
          reason: string
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          reason: string
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          reason?: string
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feedback_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_items: {
        Row: {
          acquired_at: string | null
          actual_profit: number | null
          condition_grade: string | null
          cost_basis: number | null
          created_at: string
          id: string
          listed_price: number | null
          quantity: number
          sold_at: string | null
          sold_price: number | null
          source_evaluation_id: string | null
          status: Database["public"]["Enums"]["pipeline_status"]
          storage_location: string | null
          title: string
          updated_at: string
          user_id: string
          variant_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string | null
          actual_profit?: number | null
          condition_grade?: string | null
          cost_basis?: number | null
          created_at?: string
          id?: string
          listed_price?: number | null
          quantity?: number
          sold_at?: string | null
          sold_price?: number | null
          source_evaluation_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"]
          storage_location?: string | null
          title: string
          updated_at?: string
          user_id: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          acquired_at?: string | null
          actual_profit?: number | null
          condition_grade?: string | null
          cost_basis?: number | null
          created_at?: string
          id?: string
          listed_price?: number | null
          quantity?: number
          sold_at?: string | null
          sold_price?: number | null
          source_evaluation_id?: string | null
          status?: Database["public"]["Enums"]["pipeline_status"]
          storage_location?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_source_evaluation_id_fkey"
            columns: ["source_evaluation_id"]
            isOneToOne: false
            referencedRelation: "deal_evaluations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      market_snapshots: {
        Row: {
          active_listing_count: number
          completed_sale_count: number
          computed_at: string
          data_confidence: number
          days_to_sell_estimate: number | null
          high_sold_price: number | null
          id: string
          low_sold_price: number | null
          mean_sold_price: number | null
          median_sold_price: number | null
          period_end: string
          period_start: string
          region_code: string
          variant_id: string
        }
        ComputedFields: never
        Insert: {
          active_listing_count?: number
          completed_sale_count?: number
          computed_at?: string
          data_confidence?: number
          days_to_sell_estimate?: number | null
          high_sold_price?: number | null
          id?: string
          low_sold_price?: number | null
          mean_sold_price?: number | null
          median_sold_price?: number | null
          period_end: string
          period_start: string
          region_code?: string
          variant_id: string
        }
        Update: {
          active_listing_count?: number
          completed_sale_count?: number
          computed_at?: string
          data_confidence?: number
          days_to_sell_estimate?: number | null
          high_sold_price?: number | null
          id?: string
          low_sold_price?: number | null
          mean_sold_price?: number | null
          median_sold_price?: number | null
          period_end?: string
          period_start?: string
          region_code?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "market_snapshots_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      mfa_backup_codes: {
        Row: {
          code_hash: string
          created_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code_hash?: string
          created_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      offers: {
        Row: {
          availability: string
          condition_grade: string
          condition_notes: string | null
          currency_code: string
          data_source_id: string
          estimated_tax: number
          external_url: string | null
          id: string
          is_active: boolean
          item_price: number
          listed_at: string | null
          listing_url: string | null
          location_text: string | null
          match_confidence: number
          retrieved_at: string
          seller_name: string | null
          seller_rating: number | null
          shipping_price: number
          title: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string
          condition_grade?: string
          condition_notes?: string | null
          currency_code?: string
          data_source_id: string
          estimated_tax?: number
          external_url?: string | null
          id?: string
          is_active?: boolean
          item_price: number
          listed_at?: string | null
          listing_url?: string | null
          location_text?: string | null
          match_confidence?: number
          retrieved_at?: string
          seller_name?: string | null
          seller_rating?: number | null
          shipping_price?: number
          title: string
          variant_id?: string | null
        }
        Update: {
          availability?: string
          condition_grade?: string
          condition_notes?: string | null
          currency_code?: string
          data_source_id?: string
          estimated_tax?: number
          external_url?: string | null
          id?: string
          is_active?: boolean
          item_price?: number
          listed_at?: string | null
          listing_url?: string | null
          location_text?: string | null
          match_confidence?: number
          retrieved_at?: string
          seller_name?: string | null
          seller_rating?: number | null
          shipping_price?: number
          title?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "offers_data_source_id_fkey"
            columns: ["data_source_id"]
            isOneToOne: false
            referencedRelation: "data_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offers_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_events: {
        Row: {
          environment: string
          event_id: string
          event_type: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          environment: string
          event_id: string
          event_type: string
          processed_at?: string
        }
        Update: {
          environment?: string
          event_id?: string
          event_type?: string
          processed_at?: string
        }
        Relationships: []
      }
      product_variants: {
        Row: {
          attributes: NonNullable<Json>
          canonical_key: string
          gtin: string | null
          id: string
          image_url: string | null
          product_id: string
          sku_or_mpn: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          attributes?: NonNullable<Json>
          canonical_key: string
          gtin?: string | null
          id?: string
          image_url?: string | null
          product_id: string
          sku_or_mpn?: string | null
          title: string
        }
        Update: {
          attributes?: NonNullable<Json>
          canonical_key?: string
          gtin?: string | null
          id?: string
          image_url?: string | null
          product_id?: string
          sku_or_mpn?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          brand_id: string | null
          canonical_name: string
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          identity_confidence: number
          image_url: string | null
          slug: string
          specs: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          brand_id?: string | null
          canonical_name: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          identity_confidence?: number
          image_url?: string | null
          slug: string
          specs?: NonNullable<Json>
        }
        Update: {
          brand_id?: string | null
          canonical_name?: string
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          identity_confidence?: number
          image_url?: string | null
          slug?: string
          specs?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "products_brand_id_fkey"
            columns: ["brand_id"]
            isOneToOne: false
            referencedRelation: "brands"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          country_code: string
          created_at: string
          currency_code: string
          default_role: Database["public"]["Enums"]["role_mode"]
          display_name: string | null
          id: string
          onboarding_completed_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          created_at?: string
          currency_code?: string
          default_role?: Database["public"]["Enums"]["role_mode"]
          display_name?: string | null
          id: string
          onboarding_completed_at?: string | null
          updated_at?: string
        }
        Update: {
          country_code?: string
          created_at?: string
          currency_code?: string
          default_role?: Database["public"]["Enums"]["role_mode"]
          display_name?: string | null
          id?: string
          onboarding_completed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          bucket_key: string
          count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket_key: string
          count?: number
          window_start: string
        }
        Update: {
          bucket_key?: string
          count?: number
          window_start?: string
        }
        Relationships: []
      }
      research_evidence: {
        Row: {
          evidence_type: string | null
          excerpt: string | null
          id: string
          research_report_id: string
          retrieved_at: string | null
          supports_claim: string | null
          title: string | null
          url: string | null
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          evidence_type?: string | null
          excerpt?: string | null
          id?: string
          research_report_id: string
          retrieved_at?: string | null
          supports_claim?: string | null
          title?: string | null
          url?: string | null
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          evidence_type?: string | null
          excerpt?: string | null
          id?: string
          research_report_id?: string
          retrieved_at?: string | null
          supports_claim?: string | null
          title?: string | null
          url?: string | null
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "research_evidence_research_report_id_fkey"
            columns: ["research_report_id"]
            isOneToOne: false
            referencedRelation: "research_reports"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "research_evidence_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      research_reports: {
        Row: {
          answer_markdown: string | null
          created_at: string
          id: string
          model_name: string | null
          query: string
          role_mode: Database["public"]["Enums"]["role_mode"]
          structured_output: NonNullable<Json>
          user_id: string
          variant_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          answer_markdown?: string | null
          created_at?: string
          id?: string
          model_name?: string | null
          query: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          structured_output?: NonNullable<Json>
          user_id: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          answer_markdown?: string | null
          created_at?: string
          id?: string
          model_name?: string | null
          query?: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          structured_output?: NonNullable<Json>
          user_id?: string
          variant_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "research_reports_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "research_reports_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_comps: {
        Row: {
          condition_grade: string
          currency_code: string
          data_source_id: string
          id: string
          is_verified_completed_sale: boolean
          match_confidence: number
          sale_url: string | null
          shipping_paid: number
          sold_at: string
          sold_price: number
          title: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          condition_grade?: string
          currency_code?: string
          data_source_id: string
          id?: string
          is_verified_completed_sale?: boolean
          match_confidence?: number
          sale_url?: string | null
          shipping_paid?: number
          sold_at: string
          sold_price: number
          title: string
          variant_id?: string | null
        }
        Update: {
          condition_grade?: string
          currency_code?: string
          data_source_id?: string
          id?: string
          is_verified_completed_sale?: boolean
          match_confidence?: number
          sale_url?: string | null
          shipping_paid?: number
          sold_at?: string
          sold_price?: number
          title?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_comps_data_source_id_fkey"
            columns: ["data_source_id"]
            isOneToOne: false
            referencedRelation: "data_sources"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_comps_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      searches: {
        Row: {
          created_at: string
          id: string
          parsed_intent: NonNullable<Json>
          raw_query: string
          role_mode: Database["public"]["Enums"]["role_mode"]
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          parsed_intent?: NonNullable<Json>
          raw_query: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          parsed_intent?: NonNullable<Json>
          raw_query?: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "searches_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      source_refresh_runs: {
        Row: {
          data_source_id: string
          error_text: string | null
          finished_at: string | null
          id: string
          rows_upserted: number
          started_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          data_source_id: string
          error_text?: string | null
          finished_at?: string | null
          id?: string
          rows_upserted?: number
          started_at?: string
          status?: string
        }
        Update: {
          data_source_id?: string
          error_text?: string | null
          finished_at?: string | null
          id?: string
          rows_upserted?: number
          started_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "source_refresh_runs_data_source_id_fkey"
            columns: ["data_source_id"]
            isOneToOne: false
            referencedRelation: "data_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          billing_interval: string
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          last_event_at: string | null
          plan: Database["public"]["Enums"]["plan_tier"]
          price_id: string
          product_id: string | null
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          billing_interval: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment: string
          id?: string
          last_event_at?: string | null
          plan: Database["public"]["Enums"]["plan_tier"]
          price_id: string
          product_id?: string | null
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          billing_interval?: string
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          last_event_at?: string | null
          plan?: Database["public"]["Enums"]["plan_tier"]
          price_id?: string
          product_id?: string | null
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_counters: {
        Row: {
          created_at: string
          id: string
          metric: string
          period_start: string
          updated_at: string
          used: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metric: string
          period_start: string
          updated_at?: string
          used?: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metric?: string
          period_start?: string
          updated_at?: string
          used?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "usage_counters_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      watchlist_items: {
        Row: {
          created_at: string
          id: string
          note: string | null
          offer_id: string | null
          target_price: number | null
          user_id: string
          variant_id: string | null
          watchlist_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          note?: string | null
          offer_id?: string | null
          target_price?: number | null
          user_id: string
          variant_id?: string | null
          watchlist_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          note?: string | null
          offer_id?: string | null
          target_price?: number | null
          user_id?: string
          variant_id?: string | null
          watchlist_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "watchlist_items_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlist_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlist_items_watchlist_id_fkey"
            columns: ["watchlist_id"]
            isOneToOne: false
            referencedRelation: "watchlists"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "watchlist_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      watchlists: {
        Row: {
          created_at: string
          id: string
          name: string
          role_mode: Database["public"]["Enums"]["role_mode"]
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          role_mode?: Database["public"]["Enums"]["role_mode"]
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "watchlists_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          revoked_at: string | null
          role: Database["public"]["Enums"]["workspace_role"]
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["workspace_role"]
          workspace_id: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["workspace_role"]
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_invitations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["workspace_role"]
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["workspace_role"]
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          billing_cycle_end: string | null
          billing_cycle_start: string | null
          billing_interval: string
          created_at: string
          id: string
          name: string
          owner_id: string
          plan: Database["public"]["Enums"]["plan_tier"]
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          tier_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_cycle_end?: string | null
          billing_cycle_start?: string | null
          billing_interval?: string
          created_at?: string
          id?: string
          name: string
          owner_id: string
          plan?: Database["public"]["Enums"]["plan_tier"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          billing_cycle_end?: string | null
          billing_cycle_start?: string | null
          billing_interval?: string
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          plan?: Database["public"]["Enums"]["plan_tier"]
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          tier_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_workspace_invitation: {
        Args: { _invitation_id: string }
        Returns: string
      }
      api_gateway: {
        Args: { _endpoint: string; _token: string }
        Returns: Json
      }
      api_list_watchlists: { Args: { _token: string }; Returns: Json }
      api_log: {
        Args: {
          _endpoint: string
          _latency: number
          _status: number
          _token: string
        }
        Returns: undefined
      }
      consume_quota: {
        Args: { _amount?: number; _metric: string; _workspace_id: string }
        Returns: Json
      }
      create_api_key: {
        Args: { _name: string; _workspace_id: string }
        Returns: Json
      }
      current_tier_limits: { Args: { _workspace_id: string }; Returns: Json }
      decline_workspace_invitation: {
        Args: { _invitation_id: string }
        Returns: undefined
      }
      hit_rate_limit: {
        Args: { _key: string; _limit: number; _window_seconds: number }
        Returns: boolean
      }
      log_activity: {
        Args: {
          _action: string
          _metadata?: Json
          _target_id?: string
          _target_type?: string
          _workspace_id: string
        }
        Returns: string
      }
      revoke_api_key: { Args: { _key_id: string }; Returns: undefined }
      transfer_workspace_ownership: {
        Args: { _new_owner: string; _workspace_id: string }
        Returns: undefined
      }
    }
    Enums: {
      pipeline_status:
        | "watch"
        | "researching"
        | "source_now"
        | "acquired"
        | "listed"
        | "sold"
        | "passed"
      plan_tier: "free" | "pro" | "business" | "enterprise"
      record_source_type:
        | "affiliate_api"
        | "partner_api"
        | "user_input"
        | "public_api"
        | "manual"
      role_mode: "buyer" | "reseller"
      workspace_role: "owner" | "admin" | "editor" | "auditor"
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
      pipeline_status: [
        "watch",
        "researching",
        "source_now",
        "acquired",
        "listed",
        "sold",
        "passed",
      ],
      plan_tier: ["free", "pro", "business", "enterprise"],
      record_source_type: [
        "affiliate_api",
        "partner_api",
        "user_input",
        "public_api",
        "manual",
      ],
      role_mode: ["buyer", "reseller"],
      workspace_role: ["owner", "admin", "editor", "auditor"],
    },
  },
} as const
