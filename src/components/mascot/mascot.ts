const STORAGE_KEY = 'mascot_enabled';
const GREETED_SESSION_KEY = 'mascot_greeted';
const IDLE_SLEEP_MS = 35_000;

type MascotState = 'idle' | 'greeting' | 'happy' | 'sleeping';

const POSE_SRC: Record<Exclude<MascotState, 'idle'>, string> = {
  greeting: '/mascot/whalechan-wave.webp',
  happy: '/mascot/whalechan-celebrate.webp',
  sleeping: '/mascot/whalechan-coffee.webp',
};

function getIdleSrc(): string {
  const pathname = window.location.pathname;
  if (pathname.startsWith('/writing')) return '/mascot/whalechan-thinking.webp';
  if (pathname.startsWith('/about') || pathname.startsWith('/now')) {
    return '/mascot/whalechan-coffee.webp';
  }
  return '/mascot/whalechan-coding.webp';
}

function safeGetLocal(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetLocal(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage may be blocked
  }
}

function safeGetSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetSession(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Storage may be blocked
  }
}

export function initMascot(): void {
  const dock = document.getElementById('mascot-dock');
  const stage = document.getElementById('mascot-stage');
  const toggleBtn = document.getElementById('mascot-toggle') as HTMLButtonElement | null;
  const charBtn = document.getElementById('mascot-character-btn') as HTMLButtonElement | null;
  const bubble = document.getElementById('mascot-bubble');
  const imgEl = charBtn?.querySelector<HTMLImageElement>('.mascot-img') ?? null;

  if (!dock || !stage || !toggleBtn || !charBtn) return;

  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stored = safeGetLocal(STORAGE_KEY);

  // Default: enabled on desktop >= 1024px unless reduced motion; disabled by default on mobile/reduced-motion
  let enabled =
    stored === 'true'
      ? true
      : stored === 'false'
        ? false
        : isDesktop && !prefersReduced;

  let sleepTimer: number | undefined;
  let stateResetTimer: number | undefined;

  const setBubble = (text: string | null) => {
    if (!bubble) return;
    if (!text) {
      bubble.hidden = true;
      bubble.textContent = '';
    } else {
      bubble.hidden = false;
      bubble.textContent = text;
    }
  };

  const setState = (next: MascotState, bubbleText: string | null = null) => {
    dock.dataset.state = next;
    if (imgEl) {
      const nextSrc = next === 'idle' ? getIdleSrc() : POSE_SRC[next];
      if (imgEl.getAttribute('src') !== nextSrc) {
        imgEl.setAttribute('src', nextSrc);
      }
    }
    setBubble(bubbleText);
  };

  const scheduleSleep = () => {
    window.clearTimeout(sleepTimer);
    if (!enabled) return;
    sleepTimer = window.setTimeout(() => {
      setState('sleeping');
    }, IDLE_SLEEP_MS);
  };

  const renderVisibility = () => {
    stage.hidden = !enabled;
    toggleBtn.setAttribute('aria-pressed', String(enabled));

    if (enabled) {
      const greeted = safeGetSession(GREETED_SESSION_KEY);
      if (!greeted && !prefersReduced) {
        safeSetSession(GREETED_SESSION_KEY, '1');
        setState('greeting', 'Hi!');
        window.clearTimeout(stateResetTimer);
        stateResetTimer = window.setTimeout(() => setState('idle'), 2100);
      } else {
        setState('idle');
      }
      scheduleSleep();
    } else {
      window.clearTimeout(sleepTimer);
      window.clearTimeout(stateResetTimer);
      setBubble(null);
    }
  };

  toggleBtn.addEventListener('click', () => {
    enabled = !enabled;
    safeSetLocal(STORAGE_KEY, String(enabled));
    renderVisibility();
  });

  charBtn.addEventListener('click', () => {
    if (!enabled) return;
    setState('happy', 'Happy coding!');
    window.clearTimeout(stateResetTimer);
    stateResetTimer = window.setTimeout(() => setState('idle'), 1400);
    scheduleSleep();
  });

  const wakeOnInteraction = () => {
    if (!enabled) return;
    if (dock.dataset.state === 'sleeping') {
      setState('idle');
    }
    scheduleSleep();
  };

  window.addEventListener('pointerdown', wakeOnInteraction, { passive: true });
  window.addEventListener('keydown', wakeOnInteraction, { passive: true });

  dock.dataset.hidden = 'false';
  renderVisibility();
}
