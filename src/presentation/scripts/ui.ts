// Interaksi sisi-klien: navbar, modal, FAQ accordion, scroll reveal.
// Tanpa handler inline — semua lewat data-attribute.

const nav = document.querySelector<HTMLElement>('.gws-nav') || document.getElementById('nav');
if (nav && !nav.dataset.ready) {
  nav.dataset.ready = 'true';
  const syncScroll = () => {
    const scrolled = window.scrollY > 48;
    nav.classList.toggle('is-scrolled', scrolled);
    nav.classList.toggle('scrolled', scrolled);
  };
  window.addEventListener('scroll', syncScroll, { passive: true });
  syncScroll();

  const toggle = nav.querySelector<HTMLElement>('.gws-menu-toggle, [data-nav-toggle]');
  const subButtons = Array.from(nav.querySelectorAll<HTMLElement>('[data-gws-submenu]'));
  const mobileMq = window.matchMedia('(max-width: 1080px)');

  const setSub = (btn: HTMLElement, open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    const ctrl = btn.getAttribute('aria-controls');
    if (ctrl) {
      const panel = document.getElementById(ctrl);
      if (panel) panel.hidden = !open;
    }
  };
  const closeSubs = () => subButtons.forEach((b) => setSub(b, false));

  const setMenu = (open: boolean) => {
    nav.classList.toggle('menu-open', open);
    toggle?.setAttribute('aria-expanded', String(open));
    toggle?.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (!open) closeSubs();
  };

  toggle?.addEventListener('click', () => setMenu(!nav.classList.contains('menu-open')));
  subButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      closeSubs();
      setSub(btn, open);
    }),
  );
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target as Node)) setMenu(false);
  });
  nav.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget as Node)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openSub = subButtons.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (openSub) {
      setSub(openSub, false);
      openSub.focus();
    } else if (nav.classList.contains('menu-open')) {
      setMenu(false);
      toggle?.focus();
    }
  });
  mobileMq.addEventListener('change', () => setMenu(false));
}

// ── Hero Slideshow (otomatis, tanpa tombol) ──
const HERO_INTERVAL_MS = 2000;
const heroSlides = Array.from(document.querySelectorAll<HTMLElement>('.hero-slide'));
if (heroSlides.length > 1) {
  let currentSlide = 0;
  let timer: number | undefined;
  let heroVisible = true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Interval singkat → semua foto dimuat di awal agar tidak ada frame kosong saat berganti.
  heroSlides.forEach((s) => s.querySelector('img')?.setAttribute('loading', 'eager'));

  const goToSlide = (idx: number) => {
    currentSlide = (idx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  };

  // Berhenti saat tab tidak aktif, hero di luar layar, atau pengguna memilih reduced motion.
  const syncTimer = () => {
    window.clearInterval(timer);
    timer = undefined;
    if (document.hidden || !heroVisible || reducedMotion.matches) return;
    timer = window.setInterval(() => goToSlide(currentSlide + 1), HERO_INTERVAL_MS);
  };

  const heroSection = heroSlides[0].closest('.hero');
  if (heroSection && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      heroVisible = entry.isIntersecting;
      syncTimer();
    }).observe(heroSection);
  }
  document.addEventListener('visibilitychange', syncTimer);
  reducedMotion.addEventListener('change', syncTimer);

  syncTimer();
}

function openModal(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay.open').forEach((m) => m.classList.remove('open'));
  document.body.style.overflow = '';
}

document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  const opener = target.closest<HTMLElement>('[data-modal-open]');
  if (opener) {
    event.preventDefault();
    openModal(opener.dataset.modalOpen!);
    return;
  }

  if (target.closest('[data-modal-close]') || target.classList.contains('modal-overlay')) {
    closeAllModals();
    return;
  }

  const faqQuestion = target.closest<HTMLElement>('[data-faq-toggle]');
  if (faqQuestion) {
    faqQuestion.parentElement?.classList.toggle('open');
  }
});

// ── Salin nomor rekening ──
async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* lanjut ke fallback */
  }
  // Fallback untuk browser lama / konteks non-HTTPS.
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

const copyTimers = new WeakMap<HTMLElement, number>();

async function handleCopy(button: HTMLElement) {
  const number = button.dataset.copy ?? '';
  const bank = button.dataset.copyBank ?? 'rekening';
  const status = document.querySelector<HTMLElement>('[data-copy-status]');
  const ok = await copyText(number);

  button.classList.toggle('is-copied', ok);
  button.classList.toggle('is-failed', !ok);
  button.title = ok ? 'Tersalin' : 'Gagal menyalin, salin manual';
  if (status) {
    status.textContent = ok
      ? `Nomor rekening ${bank} tersalin`
      : `Gagal menyalin nomor rekening ${bank}. Silakan salin manual.`;
  }

  window.clearTimeout(copyTimers.get(button));
  copyTimers.set(
    button,
    window.setTimeout(() => {
      button.classList.remove('is-copied', 'is-failed');
      button.title = 'Salin nomor rekening';
      if (status) status.textContent = '';
    }, 2200),
  );
}

document.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-copy]');
  if (button) void handleCopy(button);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeAllModals();
  }
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('vis');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
);
document.querySelectorAll('.r').forEach((el) => revealObserver.observe(el));

// ── GWS Scroll Reveal (700-750ms ease-out, 65-195ms stagger) ──
const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motionReduced.matches) {
  const candidates = Array.from(
    document.querySelectorAll<HTMLElement>(
      [
        '[data-reveal]',
        '[data-ab-reveal]',
        'section:not(.hero):not(.hero-tentang) > .wrap > .sec-head',
        '.masalah-wrap > *',
        '.programs-grid > *',
        '.dampak-card > *',
        '.about-grid > *',
        '.mengapa-grid > *',
        '.gallery-slider',
        '.testi-grid > *',
        '#rekening > .wrap > :not(.sec-head)',
        '.hero-stats > *',
        '.vimisi-grid > *',
        '.documentation-grid > *',
        '.alasan-grid > *',
        '.legal-full-grid > *',
        '.lokasi-grid > *',
        '.reasons-grid > *',
        '.legality-grid > *',
        '.location-grid > *',
        '.cta-sec > .wrap > *',
        '.commitment-inner > *',
        '.doc-section > *',
        'footer .footer-grid > *',
        'footer .footer-inner > *',
        'footer .footer-bottom',
      ].join(','),
    ),
  );
  // Blok bersarang tidak dianimasikan dua kali: anak-anaknya ikut stagger lewat .gws-item.
  const unique = Array.from(new Set(candidates)).filter(
    (el) => !candidates.some((parent) => parent !== el && parent.contains(el)),
  );

  const BLOCK_MS = 750;
  const ITEM_MS = 650;
  const ITEM_STEP = 80;
  const MAX_ITEMS = 6;

  const pending = new Set<HTMLElement>();
  const durations = new WeakMap<HTMLElement, number>();

  // Hormati delay yang sudah ditulis di markup (--reveal-delay / --ab-delay).
  const delayOf = (el: HTMLElement): number => {
    const inline = el.style.getPropertyValue('--reveal-delay') || el.style.getPropertyValue('--ab-delay');
    if (inline) return parseFloat(inline) || 0;
    const siblings = el.parentElement ? Array.from(el.parentElement.children) : [el];
    return Math.min(siblings.indexOf(el) * 65, 195);
  };

  // Elemen di dalam blok muncul bergantian setelah bloknya mulai fade.
  const markItems = (el: HTMLElement, baseDelay: number): number => {
    const items = Array.from(el.children).filter((child): child is HTMLElement => {
      if (!(child instanceof HTMLElement) || child.getAttribute('aria-hidden') === 'true') return false;
      const cs = getComputedStyle(child);
      return cs.display !== 'none' && cs.position !== 'absolute' && cs.position !== 'fixed';
    });
    if (items.length < 2) return 0;
    const shown = items.slice(0, MAX_ITEMS);
    shown.forEach((item, i) => {
      item.classList.add('gws-item');
      item.style.setProperty('--item-delay', `${baseDelay + 120 + i * ITEM_STEP}ms`);
    });
    return 120 + (shown.length - 1) * ITEM_STEP + ITEM_MS;
  };

  // Setelah animasi selesai, kelas dilepas agar transisi hover bawaan komponen normal lagi.
  const cleanup = (el: HTMLElement) => {
    el.classList.remove('gws-reveal', 'gws-pending', 'gws-visible');
    el.querySelectorAll<HTMLElement>(':scope > .gws-item').forEach((item) => {
      item.classList.remove('gws-item');
      item.style.removeProperty('--item-delay');
    });
  };

  const revealEl = (el: HTMLElement) => {
    if (!pending.has(el)) return;
    el.classList.add('gws-visible');
    gwsObserver.unobserve(el);
    pending.delete(el);
    window.setTimeout(() => cleanup(el), durations.get(el) ?? BLOCK_MS + 400);
  };
  const gwsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) revealEl(entry.target as HTMLElement);
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -16px 0px' },
  );
  unique.forEach((el) => {
    const rect = el.getBoundingClientRect();
    // Konten yang sudah terlihat saat load tidak disembunyikan (hindari kedip).
    if (rect.top < window.innerHeight - 16 || rect.height === 0) return;
    const delay = delayOf(el);
    el.classList.add('gws-reveal', 'gws-pending');
    el.style.setProperty('--reveal-delay', `${delay}ms`);
    const itemSpan = markItems(el, delay);
    durations.set(el, delay + Math.max(BLOCK_MS, itemSpan) + 100);
    pending.add(el);
    gwsObserver.observe(el);
  });

  const expose = (target: Element | null) => {
    if (!target) return;
    pending.forEach((el) => {
      if (el.contains(target) || target.contains(el)) revealEl(el);
    });
  };
  const exposeHash = () => {
    try {
      expose(document.getElementById(decodeURIComponent(location.hash.slice(1))));
    } catch {
      /* ignore invalid hash */
    }
  };
  exposeHash();
  window.addEventListener('hashchange', exposeHash);
  document.addEventListener('focusin', (e) => expose(e.target as Element | null));
  motionReduced.addEventListener('change', (e) => {
    if (e.matches) pending.forEach(revealEl);
  });
}

// ── Mouse Follow Spotlight ──
// Cahaya lembut mengikuti kursor di setiap section (semua halaman) dan di kartu di dalamnya.
// Hanya untuk mouse; nonaktif di layar sentuh & saat pengguna memilih reduced motion.
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

/** Level section: latar tiap section/blok besar halaman. */
const SECTION_SHADE_TARGETS = [
  'section:not(section section):not(.doc-section):not(.modal-section)',
  'footer',
  '.page-hero',
  '.commitment-strip',
].join(',');

/** Level kartu: cahaya lebih kecil di atas kartu/panel. */
const CARD_SHADE_TARGETS = [
  '.pointer-shade',
  '.doc-layout',
  '.prog-card',
  '.mengapa-card',
  '.testi-card',
  '.crisis-stat',
  '.cta-account',
  '.ab-card',
  '.reasons-card',
  '.legality-card',
  '.location-card',
  '.stat-cell',
].join(',');

const SHADE_ANY = '.pointer-shade, .shade-sec';

// Latar gelap → cahaya putih; latar terang → cahaya tosca.
const parseRgb = (value: string): [number, number, number, number] | null => {
  const m = value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = '1'] = m[1].split(/[\s,/]+/).filter(Boolean);
  return [Number(r), Number(g), Number(b), Number(a)];
};
const isDarkBackground = (start: HTMLElement): boolean => {
  for (let el: HTMLElement | null = start; el; el = el.parentElement) {
    const cs = getComputedStyle(el);
    const color = parseRgb(cs.backgroundColor);
    const rgb = color && color[3] > 0.05 ? color : parseRgb(cs.backgroundImage);
    if (rgb) {
      const [r, g, b] = rgb;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5;
    }
  }
  return false;
};

if (finePointer.matches) {
  document.querySelectorAll<HTMLElement>(SECTION_SHADE_TARGETS).forEach((el) => {
    el.classList.add('shade-sec');
    if (isDarkBackground(el) || el.matches('.hero, .ab-hero')) el.classList.add('shade-on-dark');
  });
  document.querySelectorAll<HTMLElement>(CARD_SHADE_TARGETS).forEach((el) => {
    el.classList.add('pointer-shade');
    if (el.offsetWidth < 320) el.classList.add('shade-sm');
    if (isDarkBackground(el)) el.classList.add('shade-on-dark');
  });

  // Satu listener untuk seluruh halaman: perbarui posisi cahaya di section & kartu di bawah kursor.
  let frame = 0;
  let x = 0;
  let y = 0;
  let target: Element | null = null;
  document.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      target = e.target as Element | null;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let el = target instanceof Element ? target.closest<HTMLElement>(SHADE_ANY) : null;
        while (el) {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--shade-x', `${x - r.left}px`);
          el.style.setProperty('--shade-y', `${y - r.top}px`);
          el = el.parentElement?.closest<HTMLElement>(SHADE_ANY) ?? null;
        }
      });
    },
    { passive: true },
  );
}
