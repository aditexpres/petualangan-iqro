export const APP_VERSION = '1.2.0';
export const GITHUB_REPO_OWNER = 'aditexpres';
export const GITHUB_REPO_NAME = 'petualangan-iqro';
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases`;
export const GITHUB_LATEST_API_URL = `https://api.github.com/repos/${GITHUB_REPO_OWNER}/${GITHUB_REPO_NAME}/releases/latest`;

export function detectRuntimePlatform(): string {
  if (typeof window === 'undefined') return 'Web';
  if ('__TAURI_INTERNALS__' in window || '__TAURI__' in window) {
    return 'Desktop (Tauri)';
  }
  const cap = (window as unknown as { Capacitor?: { getPlatform?: () => string; isNativePlatform?: () => boolean } }).Capacitor;
  if (cap?.isNativePlatform?.()) {
    const p = cap.getPlatform?.();
    if (p === 'android') return 'Android (APK)';
    if (p === 'ios') return 'iPhone / iPad (iOS)';
  }
  if (window.matchMedia?.('(display-mode: standalone)').matches) {
    return 'Web App (PWA Terpasang)';
  }
  return 'Browser / PWA';
}
