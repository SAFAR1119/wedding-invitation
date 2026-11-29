/**
 * Guest invitation tokens: the secret part of /i/<token> links.
 *
 * New tokens use only letters and digits. Links ending in "-" or "_"
 * are often cut short when they are linkified in WhatsApp, Messenger
 * or SMS, so those characters are avoided.
 * 24 base62 characters ≈ 143 bits of randomness: impossible to guess.
 *
 * Validation still accepts the older base64url tokens (20–60 chars,
 * including "-" and "_"), so links that are already shared keep working.
 */

const ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const TOKEN_LENGTH = 24;

const INVITATION_TOKEN_RE = /^[A-Za-z0-9_-]{20,60}$/;

export function isValidInvitationToken(token: unknown): token is string {
  return typeof token === "string" && INVITATION_TOKEN_RE.test(token);
}

/** Cryptographically secure, unbiased base62 token (Web Crypto). */
export function generateInvitationToken(): string {
  // 62 * 4 = 248: bytes >= 248 are rejected so every character is equally likely.
  const limit = 248;
  let token = "";

  while (token.length < TOKEN_LENGTH) {
    const bytes = crypto.getRandomValues(new Uint8Array(TOKEN_LENGTH * 2));

    for (const byte of bytes) {
      if (byte < limit) {
        token += ALPHABET[byte % ALPHABET.length];
        if (token.length === TOKEN_LENGTH) break;
      }
    }
  }

  return token;
}
