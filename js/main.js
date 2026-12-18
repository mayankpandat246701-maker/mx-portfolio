(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Mobile menu
  const links = $('#links'), burger = $('#bg');
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });
  links.addEventListener('click', () => {
    links.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
  });

  // Typing effect
  const roles = ['Frontend Developer', 'Backend Developer', 'Web Developer', 'Web Page Designer', 'Video Editor'];
  const el = $('#type');
  let i = 0, j = 0, del = false;
  (function tick() {
    const w = roles[i];
    el.textContent = w.slice(0, j);
    if (!del && j === w.length) { del = true; return setTimeout(tick, 1400); }
    if (del && j === 0) { del = false; i = (i + 1) % roles.length; }
    j += del ? -1 : 1;
    setTimeout(tick, del ? 40 : 80);
  })();

  // Scroll progress + nav state
  const bar = $('#progress');
  addEventListener('scroll', () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  }, { passive: true });

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach(r => io.observe(r));

  // Active nav link
  const secs = $$('section[id]');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      $$('.links a').forEach(a => a.style.color = a.getAttribute('href') === '#' + e.target.id ? 'var(--ink)' : '');
    }
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => spy.observe(s));

  if (fine && !reduce) {
    // Cursor glow
    const glow = $('#glow');
    addEventListener('mousemove', e => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }, { passive: true });

    // 3D tilt
    $$('.tilt').forEach(t => {
      t.addEventListener('mousemove', e => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        t.style.transition = 'transform .1s';
        t.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      });
      t.addEventListener('mouseleave', () => {
        t.style.transition = 'transform .6s cubic-bezier(.2,.7,.2,1)';
        t.style.transform = '';
      });
    });

    // Magnetic buttons
    $$('.magnetic').forEach(m => {
      m.addEventListener('mousemove', e => {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      m.addEventListener('mouseleave', () => (m.style.transform = ''));
    });
  }

  // Map tabs
  const map = $('#map'), mt = $('#mt'), dir = $('#dir');
  $$('.tab').forEach(b => b.addEventListener('click', () => {
    $$('.tab').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    const q = encodeURIComponent(b.dataset.q);
    map.src = 'https://www.google.com/maps?q=' + q + '&output=embed';
    dir.href = 'https://www.google.com/maps/dir/?api=1&destination=' + q;
    mt.textContent = b.dataset.t;
  }));

  // Contact form (opens email app; swap for Formspree/EmailJS to receive directly)
  $('#f').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#n').value.trim(), m = $('#m').value.trim(), em = $('#e').value.trim(), out = $('#msg');
    if (!n || !m || !/^\S+@\S+\.\S+$/.test(em)) {
      out.textContent = 'Please fill in your name, a valid email and a message.';
      return;
    }
    location.href = 'mailto:heymayankhere@gmail.com?subject=' +
      encodeURIComponent('Portfolio message from ' + n) +
      '&body=' + encodeURIComponent(m + '\n\n' + em);
    out.textContent = 'Opening your email app to send the message.';
  });
})();