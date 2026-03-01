export type ApiErrorDetails = Record<string, string[]>;

export class ApiError extends Error {
  public statusCode: number;
  public details?: ApiErrorDetails;
  public messages?: { text: string; type: number }[];

  constructor(
    statusCode: number,
    message: string,
    details?: ApiErrorDetails,
    messages?: { text: string; type: number }[],
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.details = details;
    this.messages = messages;

    // Fix prototype chain for instanceOf checks
    Object.setPrototypeOf(this, ApiError.prototype);
  }

  /**
   * Helper to identify if error is a validation error (400)
   */
  public isValidationError(): boolean {
    return this.statusCode === 400;
  }

  /**
   * Helper to identify if user needs to be logged out (401)
   */
  public isUnauthorized(): boolean {
    return this.statusCode === 401;
  }
}
