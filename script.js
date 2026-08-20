/* ============================================================
   Hero background slideshow.
   Tries real photos first (images/hero/hero-1.jpg ... hero-5.jpg).
   Any slide whose photo is missing falls back to a hand-picked
   gradient so the site always looks finished — drop real Huon
   Gulf photos into images/hero/ with these exact filenames and
   they'll take over automatically, no code changes needed.
   ============================================================ */
(function () {
  const FALLBACK_GRADIENTS = [
    'linear-gradient(135deg, #0A2F35 0%, #0F5C56 55%, #1c7a6f 100%)',   // deep gulf water
    'linear-gradient(135deg, #E8A33D 0%, #C1440E 60%, #0A2F35 100%)',   // sunrise over the gulf
    'linear-gradient(135deg, #0F5C56 0%, #0A2F35 50%, #201712 100%)',   // Huon Peninsula ranges at dusk
    'linear-gradient(135deg, #1c7a6f 0%, #0A2F35 45%, #E8A33D 100%)'    // coastal dawn
  ];
  const CAPTIONS = ['Huon Gulf coastline', 'Sunrise over the Gulf', 'Huon Peninsula ranges', 'Coastal villages of the district'];
  const SLIDE_COUNT = FALLBACK_GRADIENTS.length;
  const INTERVAL_MS = 6000;

  const slidesEl = document.getElementById('heroSlides');
  const dotsEl = document.getElementById('heroDots');
  if (!slidesEl) return;

  let current = 0;
  const slideEls = [];

  for (let i = 0; i < SLIDE_COUNT; i++) {
    const slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' is-active' : '');
    slide.style.backgroundImage = FALLBACK_GRADIENTS[i];
    slide.setAttribute('aria-label', CAPTIONS[i]);
    slidesEl.appendChild(slide);
    slideEls.push(slide);

    // Try to upgrade to a real photo if present.
    const img = new Image();
    img.onload = () => {
      slide.style.backgroundImage = `linear-gradient(180deg, rgba(10,47,53,0.15), rgba(10,47,53,0.35)), url('${img.src}')`;
    };
    img.src = `images/hero/hero-${i + 1}.jpg`;

    if (dotsEl) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Show slide ${i + 1}: ${CAPTIONS[i]}`);
      if (i === 0) dot.classList.add('is-active');
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    }
  }

  function goTo(index) {
    slideEls[current].classList.remove('is-active');
    dotsEl && dotsEl.children[current] && dotsEl.children[current].classList.remove('is-active');
    current = index;
    slideEls[current].classList.add('is-active');
    dotsEl && dotsEl.children[current] && dotsEl.children[current].classList.add('is-active');
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    setInterval(() => goTo((current + 1) % SLIDE_COUNT), INTERVAL_MS);
  }
})();

/* ============================================================
   Feedback form — friendly inline status.
   Netlify intercepts the actual POST on the deployed site;
   this just gives the visitor immediate confirmation text.
   ============================================================ */
(function () {
  const form = document.getElementById('feedbackForm');
  const status = document.getElementById('formStatus');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    // Let Netlify handle the real submission (native form POST).
    // We just show a local confirmation for a snappier feel.
    status.textContent = 'Thank you — your feedback has been submitted for review.';
    status.className = 'form-status show ok';
  });
})();
