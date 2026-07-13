import { NextResponse } from "next/server";

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface ApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;

export const HttpStatus = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const ErrorCodes = {
  VALIDATION_ERROR: "VALIDATION_ERROR",
  AUTHENTICATION_REQUIRED: "AUTHENTICATION_REQUIRED",
  INVALID_CREDENTIALS: "INVALID_CREDENTIALS",
  PERMISSION_DENIED: "PERMISSION_DENIED",
  RESOURCE_NOT_FOUND: "RESOURCE_NOT_FOUND",
  RESOURCE_ALREADY_EXISTS: "RESOURCE_ALREADY_EXISTS",
  RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  DATABASE_ERROR: "DATABASE_ERROR",
} as const;

export function successResponse<T>(data: T, status = HttpStatus.OK, meta?: ApiSuccessResponse["meta"]) {
  const body: ApiSuccessResponse<T> = { success: true, data };
  if (meta) body.meta = meta;
  return NextResponse.json(body, { status });
}

export function errorResponse(
  code: string,
  message: string,
  status: number,
  details?: unknown
) {
  const body: ApiErrorResponse = {
    success: false,
    error: { code, message },
  };
  if (details) body.error.details = details;
  return NextResponse.json(body, { status });
}

export function validationError(message: string, details?: unknown) {
  return errorResponse(ErrorCodes.VALIDATION_ERROR, message, HttpStatus.BAD_REQUEST, details);
}

export function unauthorizedError(message = "Authentication required") {
  return errorResponse(ErrorCodes.AUTHENTICATION_REQUIRED, message, HttpStatus.UNAUTHORIZED);
}

export function forbiddenError(message = "Permission denied") {
  return errorResponse(ErrorCodes.PERMISSION_DENIED, message, HttpStatus.FORBIDDEN);
}

export function notFoundError(resource = "Resource") {
  return errorResponse(ErrorCodes.RESOURCE_NOT_FOUND, `${resource} not found`, HttpStatus.NOT_FOUND);
}

export function conflictError(message: string) {
  return errorResponse(ErrorCodes.RESOURCE_ALREADY_EXISTS, message, HttpStatus.CONFLICT);
}

export function internalError(message = "Internal server error") {
  return errorResponse(ErrorCodes.INTERNAL_ERROR, message, HttpStatus.INTERNAL_SERVER_ERROR);
}

export function rateLimitError() {
  return errorResponse(ErrorCodes.RATE_LIMIT_EXCEEDED, "Rate limit exceeded", HttpStatus.TOO_MANY_REQUESTS);
}
