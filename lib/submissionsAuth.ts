import crypto from "node:crypto";

export const AUTH_COOKIE_NAME = "gnm_submissions_session";
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000;

function sha256(val: string): Buffer {
  return crypto.createHash("sha256").update(val, "utf8").digest();
}

export function getConfiguredPassword(): string | null {
  const pw = process.env.SUBMISSIONS_PASSWORD?.trim();
  return pw || null;
}

export function verifyPasswordConstantTime(input: string): boolean {
  const expected = getConfiguredPassword();
  if (!expected) return false;
  const a = sha256(input);
  const b = sha256(expected);
  return crypto.timingSafeEqual(a, b);
}

function signPayload(payloadB64: string, secret: string): string {
  return crypto
    .createHmac("sha256", `${secret}::gnm-submissions-v1`)
    .update(payloadB64)
    .digest("base64url");
}

export function createSessionToken(): string | null {
  const secret = getConfiguredPassword();
  if (!secret) return null;
  const payload = JSON.stringify({
    exp: Date.now() + TOKEN_TTL_MS,
    nonce: crypto.randomBytes(8).toString("hex"),
  });
  const payloadB64 = Buffer.from(payload, "utf8").toString("base64url");
  const sig = signPayload(payloadB64, secret);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  const secret = getConfiguredPassword();
  if (!secret || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sig] = parts;
  const expectedSig = signPayload(payloadB64, secret);
  const a = Buffer.from(sig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    ) as { exp?: number };
    return typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}
