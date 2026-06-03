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

export interface PrizeSplit {
  first: number;
  second: number;
  third: number;
}

export interface League {
  id: string;
  name: string;
  description: string | null;
  owner_id: string;
  invite_code: string;
  is_public: boolean;
  entry_fee_cents: number;
  currency: string;
  prize_split: PrizeSplit;
  max_members: number | null;
  status: "active" | "closed" | "archived";
  logo_url: string | null;
  primary_color: string | null;
  accent_color: string | null;
  created_at: string;
}

export interface LeagueMember {
  id: string;
  league_id: string;
  user_id: string;
  role: "owner" | "member";
  paid: boolean;
  joined_at: string;
}

export interface LeagueLeaderboardEntry {
  user_id: string;
  username: string;
  avatar_url: string | null;
  country_code: string | null;
  total_points: number;
  exact_results: number;
  correct_winners: number;
  current_streak: number;
  best_streak: number;
  position: number;
}
