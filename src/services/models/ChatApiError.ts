export class ChatApiError extends Error {
  statusCode?: number;
  retryAfterSeconds?: number;
  isRateLimited: boolean;
  retryable: boolean;

  constructor(
    message: string,
    statusCode?: number,
    retryAfterSeconds?: number,
    isRateLimited = false,
    retryable = true
  ) {
    super(message);
    this.name = "ChatApiError";
    this.statusCode = statusCode;
    this.retryAfterSeconds = retryAfterSeconds;
    this.isRateLimited = isRateLimited;
    this.retryable = retryable;
  }
}