(() => {
  'use strict';

  // ───── Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // ───── Sticky nav state
  const nav = document.getElementById('nav');
  const heroBg = document.getElementById('heroBg');
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if (heroBg && y < window.innerHeight) heroBg.style.transform = `translateY(${y * 0.35}px)`;
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // ───── Mobile menu
  const toggle = document.getElementById('menuToggle');
  const links = document.getElementById('navLinks');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  links.addEventListener('click', e => { if (e.target.tagName === 'A') links.classList.remove('open'); });

  // ───── Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => io.observe(el));

  // ───── Stat counters
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '+';
      const dur = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased).toLocaleString() + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  }, {threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

  // ───── Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  document.getElementById('gallery').addEventListener('click', e => {
    const item = e.target.closest('.gal-item');
    if (!item) return;
    lbImg.src = item.dataset.full;
    lbImg.alt = item.querySelector('img').alt;
    lb.classList.add('open');
  });
  const closeLb = () => lb.classList.remove('open');
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lightbox-close')) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  // ───── Contact form
  // Submits via fetch to Formspree (or any endpoint set in form.action).
  // If the action still contains the placeholder, falls back to "demo mode" so
  // the freelancer can demo locally without losing leads in a black hole.
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const action = contactForm.getAttribute('action') || '';
      const setStatus = (msg, ok) => {
        if (!formStatus) return;
        formStatus.textContent = msg;
        formStatus.className = 'form-status ' + (ok ? 'ok' : 'err');
      };

      // Honeypot: if filled, silently "succeed" (don't tell the bot)
      const hp = contactForm.querySelector('input[name="_gotcha"]');
      if (hp && hp.value) { setStatus('Thanks!', true); return; }

      if (!contactForm.reportValidity()) return;

      // Demo mode: endpoint not yet configured
      if (action.includes('YOUR_FORMSPREE_ID') || !action) {
        setStatus('Demo mode — connect a Formspree endpoint to enable real delivery. (See README.)', false);
        return;
      }

      btn.disabled = true;
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      try {
        const data = new FormData(contactForm);
        const res = await fetch(action, {
          method: 'POST',
          body: data,
          headers: {'Accept': 'application/json'}
        });
        if (res.ok) {
          contactForm.reset();
          setStatus("Sent — we'll be in touch shortly.", true);
          btn.textContent = 'Sent ✓';
        } else {
          let msg = 'Something went wrong. Please call 630-718-9036.';
          try { const j = await res.json(); if (j.errors && j.errors.length) msg = j.errors.map(e => e.message).join(', '); } catch(_) {}
          setStatus(msg, false);
          btn.textContent = original;
          btn.disabled = false;
        }
      } catch (_) {
        setStatus('Network error. Please call 630-718-9036 or email info@napervillejewelers.com.', false);
        btn.textContent = original;
        btn.disabled = false;
      }
    });
  }

  // ───── Chat widget
  const bubble = document.getElementById('chatBubble');
  const panel = document.getElementById('chatPanel');
  const chatBody = document.getElementById('chatBody');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatSuggest = document.getElementById('chatSuggest');

  bubble.addEventListener('click', () => { panel.classList.add('open'); chatInput.focus(); });
  document.getElementById('chatClose').addEventListener('click', () => panel.classList.remove('open'));

  // Bot replies are author-controlled HTML strings (defined in respond()).
  // User messages are untrusted input and must NEVER be passed to innerHTML.
  const addMsg = (text, who='bot') => {
    const m = document.createElement('div');
    m.className = 'msg ' + who;
    if (who === 'user') {
      m.textContent = text;
    } else {
      m.innerHTML = text;
    }
    chatBody.appendChild(m);
    chatBody.scrollTop = chatBody.scrollHeight;
    return m;
  };
  const addTyping = () => addMsg('<span class="typing"><span></span><span></span><span></span></span>', 'bot');

  // Stub knowledge base — to be replaced by real LLM endpoint
  const respond = (q) => {
    const t = q.toLowerCase();
    if (/(hour|open|close|when)/.test(t))
      return "We're open Mon–Wed & Fri 10am–7pm, Thu 11am–6pm, Sat 10am–5pm. Closed Sundays.";
    if (/(custom|ring|design|engagement)/.test(t))
      return "Custom rings start with a free consultation. We sketch, render in CAD, then hand‑forge in our shop. Want me to take your contact info so Edmond can reach out?";
    if (/(watch|battery)/.test(t))
      return "We service all hand‑watches — battery replacement, band sizing, mechanical repairs. Most batteries are same‑day. Stop in or call <a href='tel:6307189036'>630‑718‑9036</a>.";
    if (/(gold|buy|sell|cash)/.test(t))
      return "Yes — we buy scrap gold, broken chains, old rings, and mismatched earrings. Honest evaluation, cash on the spot. Bring it in anytime during open hours.";
    if (/(where|address|location|map|direction)/.test(t))
      return "We're at <strong>120 W Water Street, Naperville, IL 60540</strong>. <a href='https://www.google.com/maps?q=120+W+Water+St+Naperville+IL' target='_blank' rel='noopener noreferrer'>Open in Google Maps →</a>";
    if (/(repair|fix|broken|sizing)/.test(t))
      return "We handle most jewelry repairs in‑house — sizing, soldering, prongs, chain repair. Many are same‑day. Drop by or call <a href='tel:6307189036'>630‑718‑9036</a>.";
    if (/(appraisal|insurance)/.test(t))
      return "We do professional appraisals for insurance and estate purposes. Walk‑in or schedule with the jeweler — typically completed while you wait.";
    if (/(price|cost|how much)/.test(t))
      return "Pricing depends on the piece. Stop in for a free, no‑pressure consultation, or call <a href='tel:6307189036'>630‑718‑9036</a> with details.";
    if (/(hi|hello|hey)/.test(t))
      return "Hi there! How can I help today? Ask about services, custom rings, watch repair, gold buying, or location.";
    return "Great question — I'd want to make sure you get the right answer. Call us at <a href='tel:6307189036'>630‑718‑9036</a> or email <a href='mailto:info@napervillejewelers.com'>info@napervillejewelers.com</a> and we'll get right back to you.";
  };

  const MAX_INPUT = 500;
  const send = (raw) => {
    const q = String(raw).slice(0, MAX_INPUT);
    addMsg(q, 'user');
    chatSuggest.style.display = 'none';
    const t = addTyping();
    setTimeout(() => {
      t.remove();
      addMsg(respond(q), 'bot');
    }, 700 + Math.random()*500);
  };

  chatForm.addEventListener('submit', e => {
    e.preventDefault();
    const v = chatInput.value.trim();
    if (!v) return;
    chatInput.value = '';
    send(v);
  });
  chatSuggest.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') send(e.target.textContent);
  });
})();
