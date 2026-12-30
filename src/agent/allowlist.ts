/**
 * The explicit allowlist of current sources the agent may be grounded in, for
 * Nuveni Agency.
 */

export const ALLOWED_SOURCE_PREFIXES: readonly string[] = [
  '/',
  '/about',
  '/contact',
  '/cookie-policy',
  '/privacy',
  '/accessibility',
  '/sectors',
  '/services',
  '/work',
  '/demo',
];

export const FORBIDDEN_SOURCE_PREFIXES: readonly string[] = [
  '/archive',
  '/legacy',
  '/old',
  '/deprecated',
  '/held',
];

export function isAllowedSource(routePath: string): boolean {
  const p = (routePath || '').trim();
  if (!p.startsWith('/')) return false;
  if (FORBIDDEN_SOURCE_PREFIXES.some(f => p === f || p.startsWith(f.endsWith('/') ? f : `${f}/`))) {
    return false;
  }
  if (p === '/') return true;
  return ALLOWED_SOURCE_PREFIXES.some(a => a !== '/' && (p === a || p.startsWith(`${a}/`)));
}
