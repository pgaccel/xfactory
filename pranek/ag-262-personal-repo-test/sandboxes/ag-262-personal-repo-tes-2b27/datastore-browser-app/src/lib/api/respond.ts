// Shared JSON helpers for API routes: never cached, errors shown in plain words.
export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export function errorResponse(err: unknown): Response {
  const message = err instanceof Error ? err.message : "Something went wrong";
  const status = /ticket|capability|not configured/i.test(message) ? 401 : 502;
  return jsonResponse({ error: message }, status);
}

export function param(request: Request, name: string): string {
  const value = new URL(request.url).searchParams.get(name)?.trim() ?? "";
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}
