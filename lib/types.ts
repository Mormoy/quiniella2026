export type MatchStage =
  | "group"
  | "round_of_32"
  | "round_of_16"
  | "quarter_final"
  | "semi_final"
  | "third_place"
  | "final";

export type MatchStatus = "scheduled" | "live" | "finished" | "cancelled";

export interface User {
  id: string;
  username: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  country_code: string | null;
  total_points: number;
  exact_results: number;
  correct_winners: number;
  current_streak: number;
  best_streak: number;
  is_admin: boolean;
  paid: boolean;
  created_at: string;
}

export interface Match {
  id: string;
  stage: MatchStage;
  group_name: string | null;
  local_team: string;
  local_flag: string | null;
  away_team: string;
  away_flag: string | null;
  local_score: number | null;
  away_score: number | null;
  match_date: string;
  venue: string | null;
  status: MatchStatus;
  points_multiplier: number;
}

export interface Prediction {
  id: string;
  user_id: string;
  match_id: string;
  predicted_local: number;
  predicted_away: number;
  points_earned: number;
  is_exact: boolean;
  is_correct_winner: boolean;
  locked: boolean;
  created_at: string;
}

export interface LeaderboardEntry {
  user_id: string;
  username: string;
  avatar_url: string | null;
  country_code: string | null;
  total_points: number;
  exact_results: number;
  correct_winners: number;
  current_streak: number;
  best_streak: number;
  total_hits: number;
  total_predictions: number;
  position: number;
}
