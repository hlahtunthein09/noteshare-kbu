import { NextRequest, NextResponse } from "next/server";
import { setSavedAction } from "@/lib/saved/actions";

export async function POST(request: NextRequest) {
  const reply = (body: object, status: number) => NextResponse.json(body, {status, headers: {"Cache-Control": "private, no-store"}});
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({error: "Use a JSON save request."}, 415);
  const origin = request.headers.get("origin");
  // Next may normalize nextUrl to localhost even when the browser uses 127.0.0.1.
  // Match the incoming browser-facing host, as Next Server Actions do behind a proxy.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const protocol = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  const expectedOrigin = host ? `${protocol}://${host}` : request.nextUrl.origin;
  if (origin && origin !== expectedOrigin) return reply({error: "Invalid request origin."}, 403);
  let input;
  try { input = await request.json(); }
  catch { return reply({error: "Invalid save request."}, 400); }
  const result = await setSavedAction(input);
  return reply(result.ok ? {ok: true} : {error: result.error}, result.status);
}
