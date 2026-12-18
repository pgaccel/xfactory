// The proxy mounts the app at …/app/ or …/app/<port>/; "/" when opened directly.
const MOUNT = /^.*?\/(?:sandboxes|deployments|projects)\/[^/]+\/app(?:\/\d+)?(?=\/|$)/;

export function appRoot(): string {
  const m = window.location.pathname.match(MOUNT);
  return m ? `${m[0]}/` : "/";
}

export function apiUrl(path: string, params?: Record<string, string>): URL {
  const url = new URL(path.replace(/^\/+/, ""), window.location.origin + appRoot());
  if (params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}
