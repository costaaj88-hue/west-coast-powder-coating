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

  // lightbox (homepage tiles + gallery page)
  const lb = document.querySelector('.lightbox');
  if (lb) {
    const lbImg = lb.querySelector('img');
    document.querySelectorAll('.tile, .g-item').forEach(t => t.addEventListener('click', () => {
      const img = t.querySelector('img');
      lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open');
    }));
    lb.addEventListener('click', () => lb.classList.remove('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });
  }

  // gallery filters
  const chips = document.querySelectorAll('.chip-btn');
  chips.forEach(c => c.addEventListener('click', () => {
    chips.forEach(x => x.classList.toggle('active', x === c));
    const f = c.dataset.filter;
    document.querySelectorAll('.g-item').forEach(g => g.classList.toggle('hide', f !== 'all' && g.dataset.cat !== f));
  }));

  // photo upload previews + size check
  const input = document.getElementById('photos');
  if (input) {
    const zone = input.closest('.dropzone');
    const previews = document.getElementById('previews');
    const note = document.getElementById('file-note');
    const MAX_TOTAL = 20 * 1024 * 1024; // Forminit allows 25 MB per submission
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
        note.textContent = `${input.files.length} file(s), ${mb} MB — that's over the 20 MB limit. Try fewer or smaller photos, or text them to us.`;
        note.classList.add('warn');
      } else {
        note.textContent = input.files.length ? `${input.files.length} file(s) attached · ${mb} MB` : 'JPG, PNG or HEIC · up to 20 MB total';
        note.classList.remove('warn');
      }
    });
    const form = document.getElementById('quote-form');
    const status = document.getElementById('form-status');
    const btn = form.querySelector('button[type=submit]');
    let sending = false;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (sending) return;
      if (!form.reportValidity()) return;
      const total = [...input.files].reduce((s, f) => s + f.size, 0);
      if (total > MAX_TOTAL) { note.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      sending = true; btn.disabled = true; btn.textContent = 'SENDING…';
      status.textContent = input.files.length ? 'Uploading your photos — this can take a moment…' : 'Sending…';
      status.style.color = '';
      try {
        const { data, error } = await new window.Forminit().submit('dpeof4603vz', new FormData(form));
        if (error || !data) throw error || new Error('No response');
        window.location.href = 'thanks.html';
      } catch (err) {
        console.error(err);
        status.textContent = 'Something went wrong sending your inquiry. Please try again, or call us at (650) 871-0400.';
        status.style.color = '#ffb020';
        btn.disabled = false; btn.textContent = 'REQUEST FREE ESTIMATE →';
      } finally { sending = false; }
    });
  }

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
