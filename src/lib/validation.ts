// Input validation utilities for secure API handling

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function validatePassword(password: string): ValidationResult {
  const errors: ValidationError[] = [];
  
  if (password.length < 8) {
    errors.push({ field: "password", message: "Password must be at least 8 characters" });
  }
  if (!/[A-Z]/.test(password)) {
    errors.push({ field: "password", message: "Password must contain at least one uppercase letter" });
  }
  if (!/[a-z]/.test(password)) {
    errors.push({ field: "password", message: "Password must contain at least one lowercase letter" });
  }
  if (!/\d/.test(password)) {
    errors.push({ field: "password", message: "Password must contain at least one number" });
  }
  
  return { valid: errors.length === 0, errors };
}

export function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, "") // Remove angle brackets
    .replace(/javascript:/gi, "") // Remove javascript: protocol
    .replace(/on\w+=/gi, "") // Remove event handlers
    .trim();
}

export function validateRequired(fields: Record<string, unknown>, required: string[]): ValidationResult {
  const errors: ValidationError[] = [];
  
  for (const field of required) {
    const value = fields[field];
    if (value === undefined || value === null || value === "") {
      errors.push({ field, message: `${field} is required` });
    }
  }
  
  return { valid: errors.length === 0, errors };
}

export function validateNumber(value: unknown, field: string, min?: number, max?: number): ValidationResult {
  const errors: ValidationError[] = [];
  const num = Number(value);
  
  if (isNaN(num)) {
    errors.push({ field, message: `${field} must be a valid number` });
  } else {
    if (min !== undefined && num < min) {
      errors.push({ field, message: `${field} must be at least ${min}` });
    }
    if (max !== undefined && num > max) {
      errors.push({ field, message: `${field} must be at most ${max}` });
    }
  }
  
  return { valid: errors.length === 0, errors };
}

export function validateDate(value: string, field: string): ValidationResult {
  const errors: ValidationError[] = [];
  const date = new Date(value);
  
  if (isNaN(date.getTime())) {
    errors.push({ field, message: `${field} must be a valid date` });
  }
  
  return { valid: errors.length === 0, errors };
}

export function validateUUID(value: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(value);
}

// XSS Protection - escape HTML entities
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// SQL Injection Protection - parameterized queries should be used, but this adds extra safety
export function sanitizeSqlInput(input: string): string {
  return input.replace(/['";\\]/g, "");
}
