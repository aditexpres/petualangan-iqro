import {
  APP_VERSION,
  GITHUB_LATEST_API_URL,
  GITHUB_RELEASES_URL,
  getRuntimeKind,
} from './appVersion';

let waitingSwWorker: ServiceWorker | null = null;
let swRegistration: ServiceWorkerRegistration | null = null;
const swListeners = new Set<(ready: boolean) => void>();

function notifySwListeners(ready: boolean) {
  swListeners.forEach((cb) => cb(ready));
}

export function subscribePwaUpdate(cb: (ready: boolean) => void): () => void {
  swListeners.add(cb);
  cb(Boolean(waitingSwWorker));
  return () => {
    swListeners.delete(cb);
  };
}

export function initPwaServiceWorker(): void {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !import.meta.env.PROD) {
    return;
  }
  if (getRuntimeKind() !== 'web') {
    return;
  }

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        swRegistration = reg;
        if (reg.waiting) {
          waitingSwWorker = reg.waiting;
          notifySwListeners(true);
        }
        reg.addEventListener('updatefound', () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener('statechange', () => {
            if (installing.state === 'installed' && navigator.serviceWorker.controller) {
              waitingSwWorker = reg.waiting || installing;
              notifySwListeners(true);
            }
          });
        });
      })
      .catch(() => {
        // SW registration failed
      });
  });
}

export async function checkPwaUpdateNow(): Promise<boolean> {
  if (!swRegistration) return Boolean(waitingSwWorker);
  try {
    await swRegistration.update();
    if (swRegistration.waiting) {
      waitingSwWorker = swRegistration.waiting;
      notifySwListeners(true);
      return true;
    }
  } catch {
    // ignore offline/network error
  }
  return Boolean(waitingSwWorker);
}

export function applyPwaUpdateNow(): boolean {
  if (!waitingSwWorker) return false;
  waitingSwWorker.postMessage({ type: 'SKIP_WAITING' });
  return true;
}

export interface ReleaseAssetInfo {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface AvailableUpdateInfo {
  available: boolean;
  latestVersion: string;
  releaseUrl: string;
  directDownloadUrl?: string;
  directFileName?: string;
  notes?: string;
  supportsTauriInstall: boolean;
  pwaUpdateReady: boolean;
}

function normalizeTag(tag: string): string {
  return tag.trim().replace(/^v/i, '');
}

export function compareSemver(current: string, latest: string): number {
  const cParts = normalizeTag(current).split('.').map((n) => parseInt(n, 10) || 0);
  const lParts = normalizeTag(latest).split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(cParts.length, lParts.length); i++) {
    const a = cParts[i] || 0;
    const b = lParts[i] || 0;
    if (b > a) return 1;
    if (b < a) return -1;
  }
  return 0;
}

function pickPlatformAsset(assets: ReleaseAssetInfo[]): ReleaseAssetInfo | undefined {
  const kind = getRuntimeKind();
  if (kind === 'android') {
    return assets.find((a) => a.name.endsWith('.apk'));
  }
  if (kind === 'ios') {
    return assets.find((a) => a.name.endsWith('.ipa'));
  }
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent.toLowerCase() : '';
  if (ua.includes('mac')) {
    return assets.find((a) => a.name.includes('Apple-Silicon') && a.name.endsWith('.dmg')) || assets.find((a) => a.name.endsWith('.dmg'));
  }
  if (ua.includes('win')) {
    return assets.find((a) => a.name.includes('Windows-x64') && a.name.endsWith('.exe')) || assets.find((a) => a.name.endsWith('.exe'));
  }
  return assets.find((a) => a.name.endsWith('.zip'));
}

export async function checkForUpdates(): Promise<AvailableUpdateInfo> {
  const kind = getRuntimeKind();

  // 1. Tauri Desktop native cryptographic updater first
  if (kind === 'tauri') {
    try {
      const { check } = await import('@tauri-apps/plugin-updater');
      const update = await check();
      if (update) {
        return {
          available: true,
          latestVersion: normalizeTag(update.version),
          releaseUrl: GITHUB_RELEASES_URL,
          notes: update.body || undefined,
          supportsTauriInstall: true,
          pwaUpdateReady: false,
        };
      }
      return {
        available: false,
        latestVersion: APP_VERSION,
        releaseUrl: GITHUB_RELEASES_URL,
        supportsTauriInstall: true,
        pwaUpdateReady: false,
      };
    } catch {
      // Fall through to GitHub Releases API if latest.json not present on current release
    }
  }

  // 2. Check PWA Service Worker update
  const pwaReady = kind === 'web' ? await checkPwaUpdateNow() : false;

  // 3. Check GitHub Releases API
  const res = await fetch(GITHUB_LATEST_API_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    tag_name?: string;
    html_url?: string;
    body?: string;
    assets?: ReleaseAssetInfo[];
  };
  const latestTag = data.tag_name || '';
  if (!latestTag) {
    throw new Error('Tag rilis tidak ditemukan');
  }

  const latestVersion = normalizeTag(latestTag);
  const isNewer = compareSemver(APP_VERSION, latestVersion) > 0;
  const matchedAsset = Array.isArray(data.assets) ? pickPlatformAsset(data.assets) : undefined;

  return {
    available: isNewer || pwaReady,
    latestVersion,
    releaseUrl: data.html_url || GITHUB_RELEASES_URL,
    directDownloadUrl: matchedAsset?.browser_download_url,
    directFileName: matchedAsset?.name,
    notes: data.body || undefined,
    supportsTauriInstall: false,
    pwaUpdateReady: pwaReady,
  };
}

export async function installTauriUpdateInApp(
  onProgress: (percent: number, label: string) => void
): Promise<void> {
  const { check } = await import('@tauri-apps/plugin-updater');
  const { relaunch } = await import('@tauri-apps/plugin-process');

  const update = await check();
  if (!update) {
    throw new Error('Tidak ada pembaruan desktop yang tersedia.');
  }

  let downloadedBytes = 0;
  let totalBytes = 0;

  await update.downloadAndInstall((event) => {
    if (event.event === 'Started') {
      totalBytes = event.data.contentLength || 0;
      downloadedBytes = 0;
      onProgress(0, 'Memulai unduhan pembaruan...');
    } else if (event.event === 'Progress') {
      downloadedBytes += event.data.chunkLength;
      const pct = totalBytes > 0 ? Math.min(99, Math.round((downloadedBytes / totalBytes) * 100)) : 50;
      const mbDone = (downloadedBytes / (1024 * 1024)).toFixed(1);
      const mbTotal = totalBytes > 0 ? (totalBytes / (1024 * 1024)).toFixed(1) : '?';
      onProgress(pct, `Mengunduh pembaruan: ${mbDone} / ${mbTotal} MB`);
    } else if (event.event === 'Finished') {
      onProgress(100, 'Pemasangan selesai, memulai ulang aplikasi...');
    }
  });

  await relaunch();
}
