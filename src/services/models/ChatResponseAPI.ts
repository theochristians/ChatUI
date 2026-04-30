export interface RateLimit {
  allowed: boolean;
  limit: number;
  used: number;
  remaining: number;
  window_seconds: number;
  reset_after_seconds: number;
  reset_at_wib: string;
  available_at_wib: string;
  timezone: string;
}

export interface ChatResponse {
  status: string;
  model_used: string;
  res_ai?: string;
  message?: string;
  rate_limit?: RateLimit;
}