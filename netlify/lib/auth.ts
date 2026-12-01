import type { Context } from "@netlify/functions";

const COOKIE_NAME = "pol4nski_admin";
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

const encoder = new TextEncoder();

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return toHex(new Uint8Array(digest));
}

async function hmacHex(secret: string, message: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return toHex(new Uint8Array(sig));
}

export function getAdminPassword(): string | undefined {
  const raw = Netlify.env.get("ADMIN_PASSWORD");
  return raw && raw.trim().length > 0 ? raw.trim() : undefined;
}

export async function verifyAdminPassword(candidate: string): Promise<boolean> {
  const expected = getAdminPassword();
  if (!expected || !candidate) return false;
  const [a, b] = await Promise.all([sha256Hex(candidate), sha256Hex(expected)]);
  return timingSafeEqual(a, b);
}

export async function createSessionToken(): Promise<string> {
  const secret = getAdminPassword();
  if (!secret) throw new Error("ADMIN_PASSWORD is not configured");
  const exp = String(Date.now() + TOKEN_TTL_MS);
  const sig = await hmacHex(secret, `pol4nski-admin:${exp}`);
  return `${exp}.${sig}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  const secret = getAdminPassword();
  if (!secret || !token) return false;
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const exp = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expNum = Number(exp);
  if (!Number.isFinite(expNum) || expNum < Date.now()) return false;
  const expectedSig = await hmacHex(secret, `pol4nski-admin:${exp}`);
  return timingSafeEqual(sig, expectedSig);
}

export async function isAdminRequest(req: Request, context: Context): Promise<boolean> {
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    if (await verifySessionToken(token)) return true;
  }
  const cookieToken = context.cookies.get(COOKIE_NAME);
  if (cookieToken && (await verifySessionToken(cookieToken))) {
    return true;
  }
  return false;
}

export function setAdminCookie(req: Request, context: Context, token: string): void {
  const isHttps = new URL(req.url).protocol === "https:";
  context.cookies.set({
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: "Lax",
    secure: isHttps,
    path: "/",
    maxAge: Math.floor(TOKEN_TTL_MS / 1000),
  });
}

export function clearAdminCookie(context: Context): void {
  context.cookies.delete({
    name: COOKIE_NAME,
    path: "/",
  });
}

export function isValidId(id: string): boolean {
  return /^[a-z0-9-]{6,64}$/.test(id);
}
