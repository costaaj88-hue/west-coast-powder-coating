// Header state, mobile menu, scroll reveal, gallery lightbox, quote-form photo previews
(function () {
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 20 || !document.querySelector('.hero'));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? 'CLOSE' : 'MENU';
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open'); toggle.textContent = 'MENU';
    }));
  }

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // lightbox
  const lb = document.querySelector('.lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('.tile').forEach(t => t.addEventListener('click', () => {
      const img = t.querySelector('img');
      lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open');
    }));
    lb.addEventListener('click', () => lb.classList.remove('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
  }

  // photo upload previews + size check
  const input = document.getElementById('photos');
  if (input) {
    const zone = input.closest('.dropzone');
    const previews = document.getElementById('previews');
    const note = document.getElementById('file-note');
    const MAX_TOTAL = 10 * 1024 * 1024; // keep attachments email-friendly
    ['dragenter', 'dragover'].forEach(ev => zone.addEventListener(ev, () => zone.classList.add('drag')));
    ['dragleave', 'drop'].forEach(ev => zone.addEventListener(ev, () => zone.classList.remove('drag')));
    input.addEventListener('change', () => {
      previews.innerHTML = '';
      let total = 0;
      [...input.files].forEach(f => {
        total += f.size;
        const fig = document.createElement('figure');
        if (f.type.startsWith('image/')) {
          const img = document.createElement('img');
          img.src = URL.createObjectURL(f); img.alt = f.name;
          fig.appendChild(img);
        }
        const cap = document.createElement('figcaption'); cap.textContent = f.name;
        fig.appendChild(cap); previews.appendChild(fig);
      });
      const mb = (total / 1048576).toFixed(1);
      if (total > MAX_TOTAL) {
        note.textContent = `${input.files.length} file(s), ${mb} MB — that's over the 10 MB limit. Try fewer or smaller photos, or text them to us.`;
        note.classList.add('warn');
      } else {
        note.textContent = input.files.length ? `${input.files.length} file(s) attached · ${mb} MB` : 'JPG, PNG or HEIC · up to 10 MB total';
        note.classList.remove('warn');
      }
    });
    document.getElementById('quote-form').addEventListener('submit', e => {
      const total = [...input.files].reduce((s, f) => s + f.size, 0);
      if (total > MAX_TOTAL) { e.preventDefault(); note.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      const btn = e.target.querySelector('button[type=submit]');
      btn.textContent = 'SENDING…'; btn.disabled = true;
    });
  }

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
