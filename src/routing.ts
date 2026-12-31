import { getPage, normalizePath } from './seo';
export function migrateLegacyHash() {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return;
  const legacy = hash.slice(1);
  const path = normalizePath(legacy);
  if (!getPage(path)) return;
  const query = legacy.includes('?') ? legacy.slice(legacy.indexOf('?')) : window.location.search;
  window.history.replaceState(null, '', path + query);
}
export const currentRoute = () => normalizePath(window.location.pathname);
export function pushRoute(target: string) {
  if (window.location.pathname + window.location.search + window.location.hash !== target) window.history.pushState(null, '', target);
}
