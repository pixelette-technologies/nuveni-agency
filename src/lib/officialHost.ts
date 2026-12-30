/**
 * No production domain has been supplied yet. Every host, including
 * localhost, stays out of search indexes until a real official host exists.
 */
export const OFFICIAL_HOSTS = new Set<string>();

export function isOfficialMarketingHost(host: string): boolean {
  const hostname = (host.split(":")[0] ?? "").toLowerCase();
  return OFFICIAL_HOSTS.has(hostname);
}
