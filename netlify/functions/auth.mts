import type { Config, Context } from "@netlify/functions";
import {
  clearAdminCookie,
  createSessionToken,
  getAdminPassword,
  isAdminRequest,
  setAdminCookie,
  verifyAdminPassword,
} from "../lib/auth.ts";

export default async (req: Request, context: Context) => {
  const configured = Boolean(getAdminPassword());

  if (req.method === "GET") {
    const authenticated = configured ? await isAdminRequest(req, context) : false;
    return Response.json(
      { authenticated, configured },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  if (req.method === "DELETE") {
    clearAdminCookie(context);
    return Response.json(
      { authenticated: false, configured },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  if (req.method === "POST") {
    if (!configured) {
      return Response.json(
        {
          error:
            "ADMIN_PASSWORD is not set in Netlify environment variables yet. Add ADMIN_PASSWORD in Netlify Dashboard and redeploy.",
        },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      );
    }

    let body: { password?: unknown };
    try {
      body = (await req.json()) as { password?: unknown };
    } catch {
      return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    const password = typeof body.password === "string" ? body.password : "";
    const ok = await verifyAdminPassword(password);
    if (!ok) {
      return Response.json(
        { error: "Invalid studio passcode." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      );
    }

    const token = await createSessionToken();
    setAdminCookie(req, context, token);
    return Response.json(
      { authenticated: true, configured: true, token },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return new Response("Method Not Allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/auth",
  method: ["GET", "POST", "DELETE"],
};
