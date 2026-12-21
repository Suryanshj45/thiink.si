
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "checker_assignments": {
                  Row: {
                    "answer": string | null,"assigned_at": string,"checker_id": string,"is_correct": boolean | null,"problem_id": string,"started_at": string | null,"submitted_at": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "answer"?: string | null,"assigned_at"?: string,"checker_id": string,"is_correct"?: boolean | null,"problem_id": string,"started_at"?: string | null,"submitted_at"?: string | null
                  }
                  Update: {
                    "answer"?: string | null,"assigned_at"?: string,"checker_id"?: string,"is_correct"?: boolean | null,"problem_id"?: string,"started_at"?: string | null,"submitted_at"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "checker_assignments_checker_id_fkey"
      columns: ["checker_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "checker_assignments_problem_id_fkey"
      columns: ["problem_id"]
isOneToOne: false
      referencedRelation: "problems"
      referencedColumns: ["id"]
    }
                  ]
                },"fairplay_events": {
                  Row: {
                    "created_at": string,"detail": string | null,"id": number,"kind": string,"problem_id": string | null,"round_id": number,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"detail"?: string | null,"id"?: never,"kind": string,"problem_id"?: string | null,"round_id": number,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"detail"?: string | null,"id"?: never,"kind"?: string,"problem_id"?: string | null,"round_id"?: number,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "fairplay_events_problem_id_fkey"
      columns: ["problem_id"]
isOneToOne: false
      referencedRelation: "problems"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "fairplay_events_round_id_fkey"
      columns: ["round_id"]
isOneToOne: false
      referencedRelation: "rounds"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "fairplay_events_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"gauntlet_attempts": {
                  Row: {
                    "id": number,"is_correct": boolean,"logged_at": string,"logged_by": string | null,"mode": string,"model": string,"model_answer": string,"problem_id": string,"tools_on": boolean,"try_number": number
                  }
                  ComputedFields: never
                  Insert: {
                    "id"?: never,"is_correct": boolean,"logged_at"?: string,"logged_by"?: string | null,"mode"?: string,"model": string,"model_answer"?: string,"problem_id": string,"tools_on"?: boolean,"try_number": number
                  }
                  Update: {
                    "id"?: never,"is_correct"?: boolean,"logged_at"?: string,"logged_by"?: string | null,"mode"?: string,"model"?: string,"model_answer"?: string,"problem_id"?: string,"tools_on"?: boolean,"try_number"?: number
                  }
                  Relationships: [
                    {
      foreignKeyName: "gauntlet_attempts_logged_by_fkey"
      columns: ["logged_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "gauntlet_attempts_problem_id_fkey"
      columns: ["problem_id"]
isOneToOne: false
      referencedRelation: "problems"
      referencedColumns: ["id"]
    }
                  ]
                },"problem_secrets": {
                  Row: {
                    "answer": string,"problem_id": string,"reference_solution": string,"tolerance": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": string,"problem_id": string,"reference_solution": string,"tolerance"?: number | null
                  }
                  Update: {
                    "answer"?: string,"problem_id"?: string,"reference_solution"?: string,"tolerance"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "problem_secrets_problem_id_fkey"
      columns: ["problem_id"]
isOneToOne: true
      referencedRelation: "problems"
      referencedColumns: ["id"]
    }
                  ]
                },"problems": {
                  Row: {
                    "admin_note": string | null,"answer_format": string,"answer_kind": string,"created_at": string,"field_tag": string,"gauntlet": string,"id": string,"image_alt": string | null,"image_path": string | null,"letter": string | null,"points": number | null,"round_id": number,"setter_id": string,"statement": string,"status": string,"title": string,"validation": string
                  }
                  ComputedFields: never
                  Insert: {
                    "admin_note"?: string | null,"answer_format": string,"answer_kind": string,"created_at"?: string,"field_tag": string,"gauntlet"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"letter"?: string | null,"points"?: number | null,"round_id": number,"setter_id": string,"statement": string,"status"?: string,"title": string,"validation"?: string
                  }
                  Update: {
                    "admin_note"?: string | null,"answer_format"?: string,"answer_kind"?: string,"created_at"?: string,"field_tag"?: string,"gauntlet"?: string,"id"?: string,"image_alt"?: string | null,"image_path"?: string | null,"letter"?: string | null,"points"?: number | null,"round_id"?: number,"setter_id"?: string,"statement"?: string,"status"?: string,"title"?: string,"validation"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "problems_round_id_fkey"
      columns: ["round_id"]
isOneToOne: false
      referencedRelation: "rounds"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "problems_setter_id_fkey"
      columns: ["setter_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "country": string | null,"created_at": string,"fields": (string)[],"handle": string,"id": string,"is_admin": boolean,"setter_rating": number | null,"solver_rating": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "country"?: string | null,"created_at"?: string,"fields"?: (string)[],"handle": string,"id": string,"is_admin"?: boolean,"setter_rating"?: number | null,"solver_rating"?: number | null
                  }
                  Update: {
                    "country"?: string | null,"created_at"?: string,"fields"?: (string)[],"handle"?: string,"id"?: string,"is_admin"?: boolean,"setter_rating"?: number | null,"solver_rating"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"registrations": {
                  Row: {
                    "as_setter": boolean,"as_solver": boolean,"division": number,"registered_at": string,"round_id": number,"source": string | null,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "as_setter"?: boolean,"as_solver"?: boolean,"division"?: number,"registered_at"?: string,"round_id": number,"source"?: string | null,"user_id": string
                  }
                  Update: {
                    "as_setter"?: boolean,"as_solver"?: boolean,"division"?: number,"registered_at"?: string,"round_id"?: number,"source"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "registrations_round_id_fkey"
      columns: ["round_id"]
isOneToOne: false
      referencedRelation: "rounds"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "registrations_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"rounds": {
                  Row: {
                    "check_minutes": number,"created_at": string,"id": number,"kind": string,"max_problems_per_setter": number,"phase": string,"setting_closes_at": string,"solve_ends_at": string | null,"solve_starts_at": string | null,"title": string
                  }
                  ComputedFields: never
                  Insert: {
                    "check_minutes"?: number,"created_at"?: string,"id"?: never,"kind"?: string,"max_problems_per_setter"?: number,"phase"?: string,"setting_closes_at": string,"solve_ends_at"?: string | null,"solve_starts_at"?: string | null,"title": string
                  }
                  Update: {
                    "check_minutes"?: number,"created_at"?: string,"id"?: never,"kind"?: string,"max_problems_per_setter"?: number,"phase"?: string,"setting_closes_at"?: string,"solve_ends_at"?: string | null,"solve_starts_at"?: string | null,"title"?: string
                  }
                  Relationships: [
                    
                  ]
                },"submissions": {
                  Row: {
                    "answer": string,"id": number,"problem_id": string,"round_id": number,"submitted_at": string,"user_id": string,"verdict": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": string,"id"?: never,"problem_id": string,"round_id": number,"submitted_at"?: string,"user_id": string,"verdict": string
                  }
                  Update: {
                    "answer"?: string,"id"?: never,"problem_id"?: string,"round_id"?: number,"submitted_at"?: string,"user_id"?: string,"verdict"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "submissions_problem_id_fkey"
      columns: ["problem_id"]
isOneToOne: false
      referencedRelation: "problems"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "submissions_round_id_fkey"
      columns: ["round_id"]
isOneToOne: false
      referencedRelation: "rounds"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "submissions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "admin_assign_checkers":
{ Args: { "p_max_per_checker"?: number,"p_per_problem"?: number,"p_round_id": number }; Returns: {
              "assigned": number,"missing": number,"problem_id": string,"title": string
            }[]
                           },
"admin_create_round":
{ Args: { "p_ai_allowed"?: boolean,"p_check_minutes"?: number,"p_kind": string,"p_max_problems_per_setter"?: number,"p_setting_closes_at": string,"p_solve_ends_at"?: string,"p_solve_starts_at"?: string,"p_title": string }; Returns: {
              "check_minutes": number,
"created_at": string,
"id": number,
"kind": string,
"max_problems_per_setter": number,
"phase": string,
"setting_closes_at": string,
"solve_ends_at": string | null,
"solve_starts_at": string | null,
"title": string
            }
                          SetofOptions: {
        from: "*"
        to: "rounds"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_delete_gauntlet_attempt":
{ Args: { "p_attempt_id": number }; Returns: string
                           },
"admin_log_gauntlet_attempt":
{ Args: { "p_is_correct": boolean,"p_mode"?: string,"p_model": string,"p_model_answer"?: string,"p_problem_id": string,"p_tools_on"?: boolean,"p_try_number": number }; Returns: string
                           },
"admin_remove_checker":
{ Args: { "p_checker_id": string,"p_problem_id": string }; Returns: undefined
                           },
"admin_set_phase":
{ Args: { "p_phase": string,"p_round_id": number }; Returns: {
              "check_minutes": number,
"created_at": string,
"id": number,
"kind": string,
"max_problems_per_setter": number,
"phase": string,
"setting_closes_at": string,
"solve_ends_at": string | null,
"solve_starts_at": string | null,
"title": string
            }
                          SetofOptions: {
        from: "*"
        to: "rounds"
        isOneToOne: true
        isSetofReturn: false
      } },
"admin_set_problem_invalid":
{ Args: { "p_invalid": boolean,"p_note"?: string,"p_problem_id": string }; Returns: undefined
                           },
"admin_set_round_problem":
{ Args: { "p_letter": string,"p_points"?: number,"p_problem_id": string }; Returns: undefined
                           },
"admin_update_round":
{ Args: { "p_ai_allowed"?: boolean,"p_check_minutes": number,"p_max_problems_per_setter": number,"p_round_id": number,"p_setting_closes_at": string,"p_solve_ends_at": string,"p_solve_starts_at": string,"p_title": string }; Returns: {
              "check_minutes": number,
"created_at": string,
"id": number,
"kind": string,
"max_problems_per_setter": number,
"phase": string,
"setting_closes_at": string,
"solve_ends_at": string | null,
"solve_starts_at": string | null,
"title": string
            }
                          SetofOptions: {
        from: "*"
        to: "rounds"
        isOneToOne: true
        isSetofReturn: false
      } },
"checker_start":
{ Args: { "p_problem_id": string }; Returns: string
                           },
"checker_submit":
{ Args: { "p_answer": string,"p_problem_id": string }; Returns: undefined
                           },
"claim_handle":
{ Args: { "p_country"?: string,"p_fields"?: (string)[],"p_handle": string }; Returns: {
              "country": string | null,
"created_at": string,
"fields": (string)[],
"handle": string,
"id": string,
"is_admin": boolean,
"setter_rating": number | null,
"solver_rating": number | null
            }
                          SetofOptions: {
        from: "*"
        to: "profiles"
        isOneToOne: true
        isSetofReturn: false
      } },
"get_checker_problem":
{ Args: { "p_problem_id": string }; Returns: {
              "answer_format": string,"deadline": string,"field_tag": string,"image_alt": string | null,"image_path": string | null,"started_at": string,"statement": string,"submitted_at": string,"title": string
            }[]
                           },
"get_my_checks":
{ Args: Record<PropertyKey, never>; Returns: {
              "answer_format": string,"check_minutes": number,"deadline": string,"field_tag": string,"phase": string,"problem_id": string,"round_id": number,"round_title": string,"started_at": string,"submitted_at": string,"title": string
            }[]
                           },
"get_problem_stats":
{ Args: { "p_round_id": number }; Returns: {
              "field_tag": string,"humans_solved": number,"letter": string,"points": number,"problem_id": string,"setter_handle": string,"title": string
            }[]
                           },
"get_round_overview":
{ Args: { "p_round_id": number }; Returns: Json
                           },
"get_round_problems":
{ Args: { "p_round_id": number }; Returns: {
              "answer_format": string,"field_tag": string,"image_alt": string | null,"image_path": string | null,"letter": string,"my_verdict": string,"points": number,"problem_id": string,"solved_count": number,"statement": string,"title": string
            }[]
                           },
"get_standings":
{ Args: { "p_round_id": number }; Returns: {
              "division": number,"handle": string,"last_accept_at": string,"penalty_minutes": number,"rank": number,"solved": number,"solver_rating": number,"user_id": string
            }[]
                           },
"is_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"list_rounds":
{ Args: Record<PropertyKey, never>; Returns: {
              "ai_allowed": boolean,"id": number,"kind": string,"phase": string,"problems_submitted": number,"setters": number,"setting_closes_at": string,"solve_ends_at": string,"solve_starts_at": string,"solvers": number,"survivors": number,"title": string
            }[]
                           },
"log_fairplay_event":
{ Args: { "p_detail"?: string,"p_kind": string,"p_problem_id"?: string,"p_round_id": number }; Returns: undefined
                           },
"admin_list_decision_logs":
{ Args: { "p_round_id": number }; Returns: Array<{ "approach": string,"failures": string,"feedback": string,"handle": string,"hardest": string,"submitted_at": string,"tools": string,"updated_at": string,"user_id": string,"verification": string }> },
"get_my_decision_log":
{ Args: { "p_round_id": number }; Returns: { "approach": string,"failures": string,"feedback": string,"hardest": string,"round_id": number,"submitted_at": string,"tools": string,"updated_at": string,"user_id": string,"verification": string } },
"upsert_decision_log":
{ Args: { "p_approach"?: string,"p_failures"?: string,"p_feedback"?: string,"p_hardest"?: string,"p_round_id": number,"p_tools"?: string,"p_verification"?: string }; Returns: { "approach": string,"failures": string,"feedback": string,"hardest": string,"round_id": number,"submitted_at": string,"tools": string,"updated_at": string,"user_id": string,"verification": string } },
"register_for_round":
{ Args: { "p_as_setter": boolean,"p_as_solver": boolean,"p_round_id": number,"p_source"?: string | null }; Returns: {
              "as_setter": boolean,
"as_solver": boolean,
"division": number,
"registered_at": string,
"round_id": number,
"source": string | null,
"user_id": string
            }
                          SetofOptions: {
        from: "*"
        to: "registrations"
        isOneToOne: true
        isSetofReturn: false
      } },
"round_zero_summary":
{ Args: { "p_round_id": number }; Returns: Json
                           },
"server_now":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"submit_answer":
{ Args: { "p_answer": string,"p_problem_id": string }; Returns: string
                           },
"submit_problem":
{ Args: { "p_answer": string,"p_answer_format": string,"p_answer_kind": string,"p_field_tag": string,"p_image_alt"?: string | null,"p_image_path"?: string | null,"p_original": boolean,"p_reference_solution": string,"p_round_id": number,"p_statement": string,"p_title": string,"p_tolerance": number }; Returns: string
                           },
"unregister_from_round":
{ Args: { "p_round_id": number }; Returns: undefined
                           },
"withdraw_problem":
{ Args: { "p_problem_id": string }; Returns: undefined
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const
