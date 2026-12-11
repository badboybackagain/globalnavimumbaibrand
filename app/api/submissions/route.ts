import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AUTH_COOKIE_NAME,
  createSessionToken,
  getConfiguredPassword,
  verifyPasswordConstantTime,
  verifySessionToken,
} from "@/lib/submissionsAuth";
import {
  clearAllSubmissions,
  deleteSubmissionById,
  readSubmissions,
} from "@/lib/submissionsStore";

async function isAuthorized(req: Request): Promise<{ ok: boolean; misconfigured?: boolean }> {
  if (!getConfiguredPassword()) {
    return { ok: false, misconfigured: true };
  }
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
  if (verifySessionToken(token)) {
    return { ok: true };
  }
  const headerPw = req.headers.get("x-submissions-password")?.trim();
  if (headerPw && verifyPasswordConstantTime(headerPw)) {
    return { ok: true };
  }
  return { ok: false };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const auth = await isAuthorized(req);
  if (auth.misconfigured) {
    return NextResponse.json(
      { ok: false, error: "SUBMISSIONS_PASSWORD is not configured on the server." },
      { status: 503 }
    );
  }
  if (!auth.ok) {
    if (url.searchParams.get("check") === "1") {
      return NextResponse.json({ ok: true, authenticated: false, submissions: [] });
    }
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await readSubmissions();
  return NextResponse.json({ ok: true, authenticated: true, submissions });
}

export async function POST(req: Request) {
  if (!getConfiguredPassword()) {
    return NextResponse.json(
      { ok: false, error: "SUBMISSIONS_PASSWORD is not configured on the server." },
      { status: 503 }
    );
  }

  let password = "";
  try {
    const body = (await req.json()) as { password?: string };
    password = String(body.password || "");
  } catch {
    return NextResponse.json(
      { ok: false, error: "Password is required." },
      { status: 400 }
    );
  }

  if (!verifyPasswordConstantTime(password)) {
    return NextResponse.json(
      { ok: false, error: "Incorrect password. Please try again." },
      { status: 401 }
    );
  }

  const token = createSessionToken();
  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Failed to initialize session." },
      { status: 500 }
    );
  }

  const isHttps =
    req.headers.get("x-forwarded-proto") === "https" ||
    req.url.startsWith("https://");

  const res = NextResponse.json({ ok: true, authenticated: true });
  res.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: isHttps,
    maxAge: 12 * 60 * 60,
  });
  return res;
}

export async function DELETE(req: Request) {
  const url = new URL(req.url);
  if (url.searchParams.get("logout") === "1") {
    const res = NextResponse.json({ ok: true, loggedOut: true });
    res.cookies.delete(AUTH_COOKIE_NAME);
    return res;
  }

  const auth = await isAuthorized(req);
  if (auth.misconfigured) {
    return NextResponse.json(
      { ok: false, error: "SUBMISSIONS_PASSWORD is not configured on the server." },
      { status: 503 }
    );
  }
  if (!auth.ok) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const id = url.searchParams.get("id");
  const all = url.searchParams.get("all");

  if (all === "1") {
    await clearAllSubmissions();
    return NextResponse.json({ ok: true, cleared: true });
  }
  if (id) {
    const removed = await deleteSubmissionById(id);
    return NextResponse.json({ ok: true, removed });
  }

  return NextResponse.json(
    { ok: false, error: "Missing id or all parameter." },
    { status: 400 }
  );
}
