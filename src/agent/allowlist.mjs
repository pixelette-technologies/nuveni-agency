export const ALLOWED_SOURCE_PREFIXES = Object.freeze([
  '/',
  '/about',
  '/services',
  '/contact',
  '/privacy',
  '/cookie-policy',
  '/accessibility',
  '/sectors',
  '/work',
  '/demo',
]);

export const FORBIDDEN_SOURCE_PREFIXES = Object.freeze([
  '/archive',
  '/legacy',
  '/old',
  '/deprecated',
  '/held',
]);

export function isAllowedSource(routePath) {
  const p = (routePath || '').trim();
  if (!p.startsWith('/')) return false;
  if (
    FORBIDDEN_SOURCE_PREFIXES.some(
      f => p === f || p.startsWith(f.endsWith('/') ? f : `${f}/`),
    )
  ) {
    return false;
  }
  if (p === '/') return true;
  return ALLOWED_SOURCE_PREFIXES.some(
    a => a !== '/' && (p === a || p.startsWith(`${a}/`)),
  );
}
