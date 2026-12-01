// Validates a "where to go next" value taken from a query string, so that a
// redirect built from it can only ever stay on this site (no open redirect).
//
// Pure function, no dependencies: the candidate is parsed against a base
// origin that no real request can have, and it is accepted only if the parsed
// URL is still on that origin.
const INTERNAL_ORIGIN = "http://internal.invalid";

export function safeNextPath(next: string | null | undefined, fallback = "/"): string {
  if (typeof next !== "string") return fallback;

  // Must be a path: exactly one leading "/". "//host" and "/\host" are read by
  // browsers as protocol-relative URLs, i.e. as another site.
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;

  // Browsers treat "\" like "/" in http(s) URLs: never needed in a real path.
  if (next.includes("\\")) return fallback;

  let url: URL;
  try {
    url = new URL(next, INTERNAL_ORIGIN);
  } catch {
    return fallback;
  }

  // The parser drops tabs and newlines, so "/<tab>/evil.com" is "//evil.com"
  // by the time it gets here and resolves to another origin.
  if (url.origin !== INTERNAL_ORIGIN) return fallback;

  // The parser also removes "." and ".." segments, so "/.//evil.com" keeps the
  // origin above but normalises to the path "//evil.com". Returning that would
  // hand the caller a protocol-relative URL again.
  if (url.pathname.startsWith("//")) return fallback;

  return url.pathname + url.search + url.hash;
}
