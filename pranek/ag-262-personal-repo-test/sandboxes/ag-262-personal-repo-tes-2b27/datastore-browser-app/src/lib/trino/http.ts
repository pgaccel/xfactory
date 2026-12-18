import { readFileSync, statSync } from "node:fs";

const CAP_FILE = "/var/run/agentry/xdp/XFACTORY_PROXY_CAP";
let cached = { mtimeMs: 0, cap: "" };

function sandboxCapability(): string {
  try {
    const { mtimeMs } = statSync(CAP_FILE);
    if (mtimeMs !== cached.mtimeMs) cached = { mtimeMs, cap: readFileSync(CAP_FILE, "utf8").trim() };
    return cached.cap;
  } catch {
    return process.env.XFACTORY_PROXY_CAP ?? "";
  }
}

// Viewer requests run as the viewer's ticket; the creator capability is only
// used for requests with no forwarded user (build-time checks). Fails closed.
export function trinoProof(request: Request): string {
  const viewer = request.headers.get("x-forwarded-user")?.trim() ?? "";
  const ticket = request.headers.get("x-agentry-gateway-ticket")?.trim() ?? "";
  if (viewer) {
    if (!ticket) throw new Error("Viewer ticket required");
    return ticket;
  }
  const cap = sandboxCapability();
  if (!cap) throw new Error("Sandbox creator capability unavailable");
  return cap;
}
