import crypto from 'crypto';

/**
 * Generate a secure random token for reschedule/cancel links
 * @param length Token length in bytes (default 32 = 64 hex chars)
 * @returns Secure random token as hex string
 */
export function generateSecureToken(length: number = 32): string {
  return crypto.randomBytes(length).toString('hex');
}

/**
 * Generate expiration timestamp (24 hours from now)
 * @param hoursFromNow Number of hours until expiration (default 24)
 * @returns Date object representing expiration time
 */
export function generateTokenExpiration(hoursFromNow: number = 24): Date {
  const expirationDate = new Date();
  expirationDate.setHours(expirationDate.getHours() + hoursFromNow);
  return expirationDate;
}

/**
 * Check if a token has expired
 * @param expiresAt Token expiration timestamp
 * @returns true if token has expired, false otherwise
 */
export function isTokenExpired(expiresAt: Date | null): boolean {
  if (!expiresAt) return true;
  return new Date() > new Date(expiresAt);
}

/**
 * Generate tokens for reschedule and cancel links
 * @returns Object with rescheduleToken, cancelToken, and tokenExpiresAt
 */
export function generateAppointmentTokens() {
  return {
    rescheduleToken: generateSecureToken(),
    cancelToken: generateSecureToken(),
    tokenExpiresAt: generateTokenExpiration(48), // 48 hours for more flexibility
  };
}
