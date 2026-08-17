import { HttpStatus } from "../constants/http-status";

export class ApiError extends Error {
  public statusCode: number;
  public isOperational: boolean;

  constructor(statusCode: number, message: string, isOperational = true) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }

  // badRequest api-error
  static badRequest(message: string = "Bad Request"): ApiError {
    return new ApiError(HttpStatus.BAD_REQUEST, message);
  }

  // unauthorized api-error
  static unauthorized(message: string = "Unauthorized"): ApiError {
    return new ApiError(HttpStatus.UNAUTHORIZED, message);
  }

  // conflict api-error
  static conflict(message: string = "Conflict"): ApiError {
    return new ApiError(HttpStatus.CONFLICT, message);
  }

  // not-found api-error
  static notFound(message: string = "Not Found"): ApiError {
    return new ApiError(HttpStatus.NOT_FOUND, message);
  }

  // forbidden api-error
  static forbidden(message: string = "Forbidden"): ApiError {
    return new ApiError(HttpStatus.FORBIDDEN, message);
  }

  static unprocessable(message: string = "Unprocessable Entity"): ApiError {
    return new ApiError(HttpStatus.UNPROCESSABLE_ENTITY, message);
  }

  // internal-server api-error
  static internal(message: string = "Internal Server Error"): ApiError {
    return new ApiError(HttpStatus.INTERNAL_SERVER_ERROR, message);
  }
}
