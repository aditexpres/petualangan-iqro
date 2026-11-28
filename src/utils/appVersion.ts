export const APP_VERSION = '1.4.0';
export const GITHUB_REPO_OWNER = 'aditexpres';
export const GITHUB_REPO_NAME = 'petualangan-iqro';
export const GITHUB_PAGES_URL = `https://${GITHUB_REPO_OWNER}.github.io/${GITHUB_REPO_NAME}/`;
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases`;
export const GITHUB_LATEST_API_URL = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases/latest`;

export type RuntimeKind = 'tauri' | 'android' | 'ios' | 'web';

export function getRuntimeKind(): RuntimeKind {
  if (typeof window === 'undefined') return 'web';
  if ('__TAURI_INTERNALS__' in window || '__TAURI__' in window) {
    return 'tauri';
  }
  const cap = (window as unknown as { Capacitor?: { getPlatform?: () => string; isNativePlatform?: () => boolean } }).Capacitor;
  if (cap?.isNativePlatform?.()) {
    const p = cap.getPlatform?.();
    if (p === 'android') return 'android';
    if (p === 'ios') return 'ios';
  }
  return 'web';
}

export function detectRuntimePlatform(): string {
  const kind = getRuntimeKind();
  if (kind === 'tauri') return 'Desktop (Tauri Auto-Updater)';
  if (kind === 'android') return 'Android (APK)';
  if (kind === 'ios') return 'iPhone / iPad (iOS)';
  if (typeof window !== 'undefined' && window.matchMedia?.('(display-mode: standalone)').matches) {
    return 'Web App (PWA Terpasang)';
  }
  return 'Browser / Web PWA';
}
