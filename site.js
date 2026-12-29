// Wanderfeel 漫遇 — Shared Interactions

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide icons if loaded
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Mobile navigation drawer toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Homepage 4-Pillar Article Filter
  const filterBtns = document.querySelectorAll('.pillar-filter-btn');
  const articleCards = document.querySelectorAll('[data-pillar-card]');
  if (filterBtns.length && articleCards.length) {
    const applyFilter = (pillar) => {
      filterBtns.forEach((btn) => {
        const active = btn.dataset.filter === pillar;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      articleCards.forEach((card) => {
        const match = pillar === 'all' || card.dataset.pillarCard === pillar;
        card.classList.toggle('hidden', !match);
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
    });

    // Support deep-linking via URL hash like #pillar-travel or query ?pillar=finance
    const params = new URLSearchParams(window.location.search);
    const initialPillar = params.get('pillar');
    if (initialPillar) {
      applyFilter(initialPillar);
    }
  }

  // 4. Newsletter Form Feedback (ready to connect to Kit / Beehiiv / Substack later)
  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const msg = form.parentElement.querySelector('[data-newsletter-msg]');
      if (input && input.value.trim()) {
        form.reset();
        if (msg) {
          msg.classList.remove('hidden');
        }
      }
    });
  });

  // 5. Article Reading Progress Bar
  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 6. Future English Expansion Toggle Notice
  document.querySelectorAll('[data-lang-coming-soon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const note = document.getElementById('lang-toast');
      if (note) {
        note.classList.remove('hidden');
        clearTimeout(window.__wfToastTimer);
        window.__wfToastTimer = setTimeout(() => note.classList.add('hidden'), 3500);
      }
    });
  });
});
