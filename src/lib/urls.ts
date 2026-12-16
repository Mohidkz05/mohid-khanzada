/** Key used for a page's generated Open Graph image, derived from its path. */
export function ogKey(pathname: string): string {
  const trimmed = pathname.replace(/^\/+|\/+$/g, '');
  return trimmed ? trimmed.replace(/\//g, '--') : 'home';
}

export function absolute(path: string, site: URL | undefined): string {
  return new URL(path, site).toString();
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Australia/Melbourne',
  });
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
