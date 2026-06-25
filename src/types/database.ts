export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          nickname: string;
          avatar_url: string | null;
          exam_date: string | null;
          level: "1급" | "2급" | null;
          is_public: boolean;
          premium_until: string | null;
          plan_type: "free" | "basic" | "pro";
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["users"]["Row"]> & { id: string };
        Update: Partial<Database["public"]["Tables"]["users"]["Row"]>;
      };
      study_logs: {
        Row: {
          id: string;
          user_id: string;
          date: string;
          questions_solved: number;
          correct_count: number;
          subject: string | null;
          duration: number | null;
          started_at: string | null;
          ended_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["study_logs"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["study_logs"]["Row"]>;
      };
      streaks: {
        Row: {
          id: string;
          user_id: string;
          current_streak: number;
          max_streak: number;
          last_study_date: string | null;
        };
        Insert: Omit<Database["public"]["Tables"]["streaks"]["Row"], "id"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["streaks"]["Row"]>;
      };
      badges: {
        Row: {
          id: string;
          user_id: string;
          badge_type: string;
          earned_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["badges"]["Row"], "id" | "earned_at"> & { id?: string; earned_at?: string };
        Update: Partial<Database["public"]["Tables"]["badges"]["Row"]>;
      };
      question_progress: {
        Row: {
          id: string;
          user_id: string;
          question_id: string;
          srs_stage: 0 | 1 | 2 | 3 | 4;
          next_review_date: string | null;
          last_answered: string | null;
          total_correct: number;
          total_wrong: number;
        };
        Insert: Omit<Database["public"]["Tables"]["question_progress"]["Row"], "id"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["question_progress"]["Row"]>;
      };
      study_presence: {
        Row: {
          id: string;
          user_id: string;
          nickname: string;
          current_subject: string | null;
          today_duration: number;
          last_seen: string;
          is_online: boolean;
        };
        Insert: Omit<Database["public"]["Tables"]["study_presence"]["Row"], "id"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["study_presence"]["Row"]>;
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          plan_type: "basic" | "pro";
          status: "pending" | "paid" | "refunded" | "failed";
          paid_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["payments"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["payments"]["Row"]>;
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          category: string;
          title: string;
          content: string;
          likes: number;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["posts"]["Row"], "id" | "created_at" | "likes"> & { id?: string; likes?: number };
        Update: Partial<Database["public"]["Tables"]["posts"]["Row"]>;
      };
      comments: {
        Row: {
          id: string;
          post_id: string;
          user_id: string;
          content: string;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["comments"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["comments"]["Row"]>;
      };
      groups: {
        Row: {
          id: string;
          name: string;
          owner_id: string;
          exam_date: string | null;
          max_members: number;
          is_public: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["groups"]["Row"], "id" | "created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["groups"]["Row"]>;
      };
      group_members: {
        Row: {
          id: string;
          group_id: string;
          user_id: string;
          joined_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["group_members"]["Row"], "id" | "joined_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["group_members"]["Row"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
