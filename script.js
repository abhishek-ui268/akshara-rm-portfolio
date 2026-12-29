(() => {
  'use strict';

  const CERTS = [
    {
      key: 'expo',
      kicker: 'CERT 01 · PROJECT EXPO',
      title: 'Blind Spot Warning System',
      src: 'assets/cert_expo.png',
      alt: 'Project Expo Certificate issued by KPRIET for Akshara R M (ECE C)',
      pdf: 'documents/Project_Expo_ANTK4E-CE000686.pdf',
      meta: [
        ['CERTIFICATE NO.', 'ANTK4E-CE000686'],
        ['DATE & CLASS', '08-09-2026 · ECE C'],
        ['ORGANIZER', 'Dept. of Science & Humanities, KPRIET']
      ]
    },
    {
      key: 'fusion',
      kicker: 'CERT 02 · FUSION 2026 HACKATHON',
      title: 'Theme 4 – Renewable Energy and Power',
      src: 'assets/cert_fusion.png',
      alt: 'FUSION 2026 Hardware Hackathon Certificate issued by KPRIET and IIC for Akshara R M (I EC-C)',
      pdf: 'documents/Fusion_2026_Hackathon_T25.pdf',
      meta: [
        ['TEAM ID', 'Team T25 (IIC Initiative)'],
        ['DATE & CLASS', '04–05 Dec 2026 · I EC-C'],
        ['ORGANIZER', 'Dept. of First Year Engg, KPRIET']
      ]
    }
  ];

  // Theme toggle (Light default, toggles to Dark)
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const setTheme = (t) => {
    root.setAttribute('data-theme', t);
    toggleBtn.textContent = t === 'dark' ? 'Light' : 'Dark';
    localStorage.setItem('arm-editorial-theme', t);
  };
  setTheme(localStorage.getItem('arm-editorial-theme') || 'light');
  toggleBtn?.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Active nav highlighting
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 140;
    let cur = 'home';
    sections.forEach((s) => { if (y >= s.offsetTop) cur = s.id; });
    if (cur === 'directory') cur = 'home';
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  }, { passive: true });

  // Skill filter pills
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('.skill-card');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const f = pill.dataset.filter;
      pills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('active', active);
        p.setAttribute('aria-selected', String(active));
      });
      cards.forEach((c) => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
    });
  });

  // On-demand certificate modal
  const modal = document.getElementById('cert-modal');
  const img = document.getElementById('cert-modal-img');
  let activeIdx = 0;

  const renderCert = (i) => {
    activeIdx = (i + CERTS.length) % CERTS.length;
    const c = CERTS[activeIdx];
    document.getElementById('cert-modal-kicker').textContent = c.kicker;
    document.getElementById('cert-modal-title').textContent = c.title;
    img.src = c.src;
    img.alt = c.alt;
    document.getElementById('cert-download-link').href = c.pdf;
    document.getElementById('cert-modal-meta').innerHTML = c.meta
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
  };
  const openCert = (key) => {
    renderCert(CERTS.findIndex((c) => c.key === key));
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  const closeCert = () => {
    modal.hidden = true;
    img.src = '';
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-cert]').forEach((b) => b.addEventListener('click', () => openCert(b.dataset.openCert)));
  document.getElementById('cert-modal-close')?.addEventListener('click', closeCert);
  document.getElementById('cert-prev-btn')?.addEventListener('click', () => renderCert(activeIdx - 1));
  document.getElementById('cert-next-btn')?.addEventListener('click', () => renderCert(activeIdx + 1));
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeCert(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeCert();
    if (!modal.hidden && e.key === 'ArrowRight') renderCert(activeIdx + 1);
    if (!modal.hidden && e.key === 'ArrowLeft') renderCert(activeIdx - 1);
  });

  // Clipboard toast
  const toast = document.getElementById('toast');
  let timer;
  const notify = (msg) => {
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(timer);
    timer = setTimeout(() => { toast.hidden = true; }, 2000);
  };
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      try { await navigator.clipboard.writeText(val); } catch {
        const ta = document.createElement('textarea');
        ta.value = val;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      notify(`Copied ${val}`);
    });
  });
})();
