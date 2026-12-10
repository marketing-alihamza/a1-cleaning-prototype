/* A-1 Cleaning Service prototype — shared chrome + interactions */
(function () {
  const BOOK = 'https://book.housecallpro.com/book/A-1-Cleaning-Service-LLC/2aa3065d6064489dac104f398762b008?v2=true';
  const PHONE = '707-442-3229';
  const icons = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.9 2z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
  };
  const social = {
    facebook: ['https://www.facebook.com/A1cleaningservicellc/', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z"/></svg>'],
    instagram: ['https://www.instagram.com/a1cleaningservicellc/', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'],
    linkedin: ['https://www.linkedin.com/company/a-1-cleaning-service-llc/', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm5 6h3.8v1.7c.6-1 1.9-2 3.9-2 4 0 4.3 2.6 4.3 6V21h-4v-5.5c0-1.4 0-3.1-1.9-3.1s-2.2 1.4-2.2 3V21H11z"/></svg>'],
    youtube: ['https://youtube.com/@a1cleaningservicellceureka', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-3.2.5-4.8s-.1-3.2-.5-4.8zM9.8 15.1V8.9l6 3.1-6 3.1z"/></svg>'],
    yelp: ['https://www.yelp.com/biz/a-1-cleaning-service-eureka-3', '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.6 2.3c.5-.3 1.3 0 1.4.6l.6 8.3c0 .6-.6 1-1.1.8L4 8.6c-.5-.3-.6-1-.2-1.4l6.8-4.9zM13.7 13c-.3-.5.1-1.2.7-1.2l6.5-.6c.6 0 1 .5.9 1.1l-1.2 3c-.2.5-.9.7-1.3.3L13.7 13zm-1.1 2.1c.5-.3 1.2 0 1.2.6l.2 6.1c0 .6-.6 1-1.1.8l-3.2-1.3c-.5-.2-.7-.9-.3-1.3l3.2-4.9zM9.5 14c.3-.5 1.1-.5 1.4 0l1.9 5.5c.2.6-.3 1.2-.9 1.1l-3.9-.6c-.6-.1-.9-.8-.5-1.3L9.5 14zM3.7 13.9c-.6.1-1.1-.5-.9-1.1l1-3c.2-.5.9-.7 1.3-.4l4.3 3.4c.5.4.3 1.2-.3 1.3l-5.4-.2z"/></svg>']
  };

  const page = document.body.dataset.page || '';
  const navItems = [
    ['index.html', 'Home', 'home'],
    ['commercial.html', 'Commercial', 'commercial'],
    ['residential.html', 'Residential', 'residential'],
    ['about.html', 'About', 'about'],
    ['quote.html', 'Get a quote', 'quote']
  ];
  const navHTML = navItems.filter(i => i[2] !== 'quote').map(i => `<li><a href="${i[0]}" ${page === i[2] ? 'aria-current="page"' : ''}>${i[1]}</a></li>`).join('');

  const header = `
  <div class="topbar">
    <div class="container">
      <div class="tb-left">
        <span>${icons.pin} 12 West 7th Street, Eureka, CA 95501</span>
        <span>${icons.clock} Mon–Fri 8am–5pm · After-hours commercial service available</span>
      </div>
      <span><strong>Call or text</strong> <a href="tel:+17074423229">${PHONE}</a></span>
    </div>
  </div>
  <header class="header" id="header">
    <div class="container">
      <a class="brand" href="index.html" aria-label="A-1 Cleaning Service home">
        <img src="assets/brand/logo.png" alt="A-1 Cleaning Service logo" width="140" height="110">
        <span class="brand-text"><b>A-1 Cleaning Service</b><small>Humboldt County · Since 1995</small></span>
      </a>
      <nav aria-label="Primary"><ul class="nav">${navHTML}</ul></nav>
      <div class="header-cta">
        <a class="phone" href="tel:+17074423229">${icons.phone}<span>${PHONE}</span></a>
        <a class="btn btn-primary btn-sm" href="quote.html">Request a walkthrough ${icons.arrow}</a>
        <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav"><span></span></button>
      </div>
    </div>
  </header>
  <div class="mobile-nav" id="mobileNav">
    ${navItems.map(i => `<a href="${i[0]}">${i[1]}</a>`).join('')}
    <a class="btn btn-primary" href="quote.html">Request a walkthrough</a>
    <a class="btn btn-outline" href="${BOOK}" target="_blank" rel="noopener">Book a home cleaning online</a>
  </div>`;

  const footer = `
  <footer class="footer">
    <div class="container">
      <div class="grid">
        <div>
          <a class="brand" href="index.html"><img src="assets/brand/logo.png" alt="" width="140" height="110"><span class="brand-text"><b>A-1 Cleaning Service, LLC</b><small>Get the job done with A-1</small></span></a>
          <p>Family-owned and locally operated in Eureka since 1995. Licensed, insured, background-checked, and trusted by more than 1,200 Humboldt County reviewers.</p>
          <p>12 West 7th Street<br>Eureka, CA 95501<br><a href="tel:+17074423229">${PHONE}</a> · call or text</p>
        </div>
        <div><h5>Commercial</h5><ul>
          <li><a href="commercial.html#janitorial">Janitorial programs</a></li>
          <li><a href="commercial.html#services">Office cleaning</a></li>
          <li><a href="commercial.html#services">Floor care &amp; maintenance</a></li>
          <li><a href="commercial.html#services">Commercial carpet &amp; windows</a></li>
          <li><a href="commercial.html#industries">Industries we serve</a></li>
          <li><a href="commercial.html#government">Government &amp; public sector</a></li>
        </ul></div>
        <div><h5>Residential</h5><ul>
          <li><a href="residential.html#services">Maid service</a></li>
          <li><a href="residential.html#services">Deep &amp; move-out cleaning</a></li>
          <li><a href="residential.html#services">Carpet cleaning</a></li>
          <li><a href="residential.html#services">Window washing</a></li>
          <li><a href="residential.html#services">Gutter &amp; solar panel cleaning</a></li>
          <li><a href="${BOOK}" target="_blank" rel="noopener">Book online</a></li>
        </ul></div>
        <div><h5>Company</h5><ul>
          <li><a href="about.html">Our story</a></li>
          <li><a href="about.html#awards">Awards</a></li>
          <li><a href="index.html#reviews">Reviews</a></li>
          <li><a href="index.html#area">Service area</a></li>
          <li><a href="quote.html">Request a quote</a></li>
          <li><a href="#">Careers</a></li>
        </ul></div>
      </div>
      <div class="bottom">
        <span>© 2026 A-1 Cleaning Service, LLC · Eureka, California · <a href="#">Privacy Policy</a></span>
        <div class="social">${Object.entries(social).map(([k, v]) => `<a href="${v[0]}" target="_blank" rel="noopener" aria-label="${k}">${v[1]}</a>`).join('')}</div>
      </div>
    </div>
  </footer>
  <div class="mobile-bar">
    <a class="btn btn-outline" href="tel:+17074423229">${icons.phone} Call / text</a>
    <a class="btn btn-primary" href="${page === 'home' ? '#lead' : 'quote.html'}">Get a quote</a>
  </div>
  <div class="proto-note"><b>Prototype</b> · Redesign concept for a1clean.net · not the live site</div>`;

  document.getElementById('site-header').innerHTML = header;
  document.getElementById('site-footer').innerHTML = footer;

  // Sticky header shadow
  const hdr = document.getElementById('header');
  const onScroll = () => hdr.classList.toggle('is-stuck', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile nav
  const burger = document.querySelector('.burger');
  const mnav = document.getElementById('mobileNav');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    mnav.classList.toggle('is-open', !open);
    document.body.style.overflow = open ? '' : 'hidden';
  });

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Count-up numbers
  const cio = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; cio.unobserve(el);
      const target = parseFloat(el.dataset.count); const dec = (el.dataset.count.split('.')[1] || '').length;
      const suffix = el.dataset.suffix || ''; const start = performance.now(); const dur = 1400;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const tick = (t) => {
        const p = reduce ? 1 : Math.min(1, (t - start) / dur); const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * ease).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  // Forms (prototype: no submission, show confirmation)
  document.querySelectorAll('form[data-proto]').forEach(f => {
    if (f.closest('.modal')) return;
    f.addEventListener('submit', (ev) => {
      ev.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      f.closest('.form').classList.add('is-done');
      f.closest('.form').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  // Conversion tracking (Google Ads / GA4 ready): every CTA pushes a dataLayer event
  window.dataLayer = window.dataLayer || [];
  const track = (name, extra) => { window.dataLayer.push(Object.assign({ event: name, page: page }, extra || {})); };
  document.querySelectorAll('a[href^="tel:"]').forEach(a => a.addEventListener('click', () => track('click_to_call', { label: a.dataset.conv || 'phone' })));
  document.querySelectorAll('[data-book]').forEach(a => a.addEventListener('click', () => track('book_online_click')));
  document.querySelectorAll('a[href$="quote.html"]').forEach(a => a.addEventListener('click', () => track('quote_cta_click')));
  document.querySelectorAll('form[data-proto]').forEach(f => f.addEventListener('submit', () => { if (f.checkValidity()) track('generate_lead', { form: f.dataset.conv || 'form' }); }));

  // Desktop sticky CTA bar after the hero
  const hero = document.querySelector('.hero, .hero-v3, .page-hero');
  if (hero && page !== 'quote') {
    const bar = document.createElement('div'); bar.className = 'sticky-cta';
    bar.innerHTML = `<div class="container"><div><b>Free quote in 60 seconds</b><br><span>Same-business-day reply · 4.8★ from 1,213 reviews</span></div><div class="btn-group"><a class="btn btn-outline btn-sm" href="tel:+17074423229">${icons.phone} 707-442-3229</a><a class="btn btn-primary btn-sm" href="${page === 'home' || page === 'commercial' || page === 'residential' ? '#lead' : 'quote.html'}">Get my free quote</a></div></div>`;
    document.body.appendChild(bar);
    const sio = new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    sio.observe(hero);
    bar.querySelector('a[href="#lead"]')?.addEventListener('click', (ev) => { ev.preventDefault(); document.getElementById('lead')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  }

  // ===== Motion layer =====
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Scroll progress bar
  const prog = document.createElement('div'); prog.className = 'scroll-progress'; document.body.appendChild(prog);
  const onProg = () => { const h = document.documentElement; prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; };
  window.addEventListener('scroll', onProg, { passive: true }); onProg();

  // Hero word-by-word reveal
  const heroH1 = document.querySelector('.hero--ads h1');
  if (heroH1 && !reduce) {
    const wrapWords = (node) => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const sp = document.createElement('span'); sp.className = 'w'; sp.textContent = part; frag.appendChild(sp);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n);
      });
    };
    wrapWords(heroH1);
    heroH1.querySelectorAll('.w').forEach((w, i) => { w.style.animationDelay = (0.12 + i * 0.07) + 's'; });
  }

  // Live review ticker (real reviews from Google / NiceJob)
  const reviews = [
    ['So easy. Booked online. They arrived timely and my carpets look great.', 'Camellia W. · Google · Oct 2026'],
    ['Great communication, great service, and they did exactly what they said they would do.', 'Scott H. · Google · Eureka'],
    ['Right on time, answered all my questions, did an outstanding job. They even finished early.', 'Karen M. · Google · Oct 2026'],
    ['Excellent service, pleasant employees, exceptional communication. Highly recommend.', 'Debbie E. · NiceJob · Oct 2026'],
    ['Easy to work with, reasonable rates, sparkling glass.', 'Jim B. · Google · Oct 2026'],
    ['Always do a great job. And always super nice people to deal with.', 'Mark · Google · Nov 2026']
  ];
  const phoneBlock = document.querySelector('.hero--ads .hero-phone');
  if (phoneBlock) {
    const lr = document.createElement('div'); lr.className = 'live-review';
    lr.innerHTML = '<span class="dot"></span><div class="lr"></div>';
    phoneBlock.insertAdjacentElement('afterend', lr);
    const box = lr.querySelector('.lr'); let i = 0;
    const show = () => { const r = reviews[i % reviews.length]; box.innerHTML = '<b>★★★★★</b> "' + r[0] + '"<small>' + r[1] + '</small>'; i++; };
    show();
    if (!reduce) setInterval(() => { box.classList.add('is-out'); setTimeout(() => { show(); box.classList.remove('is-out'); }, 420); }, 5200);
  }

  // Clean-wipe reveal on large photos
  const wio = new IntersectionObserver((entries) => { entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); wio.unobserve(e.target); } }); }, { threshold: 0.05 });
  document.querySelectorAll('.split .photo, .area .map, .card--feature .media').forEach(el => { el.classList.add('wipe'); wio.observe(el); });
  setTimeout(() => document.querySelectorAll('.wipe:not(.is-in)').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }), 2500);

  // Cursor glow in hero
  const heroAds = document.querySelector('.hero--ads');
  if (heroAds && !reduce && matchMedia('(pointer:fine)').matches) {
    const glow = document.createElement('div'); glow.className = 'glow'; heroAds.appendChild(glow);
    heroAds.addEventListener('pointermove', (e) => { const r = heroAds.getBoundingClientRect(); glow.style.left = (e.clientX - r.left) + 'px'; glow.style.top = (e.clientY - r.top) + 'px'; });
  }

  // Awards marquee: duplicate the logo strip into an infinite track
  const logos = document.querySelector('.logos');
  if (logos) {
    const imgs = [...logos.querySelectorAll('img')].map(i => i.outerHTML).join('');
    const m = document.createElement('div'); m.className = 'marquee';
    m.innerHTML = '<div class="track">' + ('<span class="lbl">Recognized by</span>' + imgs).repeat(2) + '</div>';
    logos.replaceWith(m);
  }

  // 3D tilt on cards (desktop pointer only)
  if (!reduce && matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.card, .door, .step, .tile, .review').forEach(el => {
      el.classList.add('tilt');
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5; const y = (e.clientY - r.top) / r.height - .5;
        el.classList.add('is-tilting');
        el.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.transform = ''; });
    });
  }

  // Services index: hover row -> swap preview image
  const preview = document.querySelector('.svc .preview');
  if (preview) {
    const tag = document.getElementById('svc-tag');
    document.querySelectorAll('.svc-row').forEach(row => {
      row.addEventListener('pointerenter', () => {
        preview.querySelectorAll('img').forEach(i => i.classList.toggle('is-on', i.dataset.for === row.dataset.svc));
        tag.innerHTML = row.dataset.tag;
      });
    });
  }

  // TQM checklist: tick items in sequence when visible
  const clip = document.getElementById('clip');
  if (clip) {
    const kio = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; kio.disconnect();
      const items = [...clip.querySelectorAll('li')]; const score = clip.querySelector('[data-score]');
      items.forEach((li, i) => setTimeout(() => { li.classList.add('is-done'); score.textContent = Math.round((i + 1) / items.length * 100) + '%'; }, reduce ? 0 : 500 + i * 420));
    }, { threshold: 0.4 });
    kio.observe(clip);
  }

  // Booking links
  document.querySelectorAll('[data-book]').forEach(a => { a.href = BOOK; a.target = '_blank'; a.rel = 'noopener'; });
})();
