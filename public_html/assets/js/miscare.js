/* ==========================================================================
   Mișcare globală (GSAP): smooth scroll pe desktop + apariții la scroll.

   Reguli (PRODUCT.md, „Politica de mișcare"):
   - nimic nu sare, nimic nu zboară, nimic nu se repetă; fără parallax;
   - smooth scroll DOAR pe desktop cu mouse, fără prefers-reduced-motion;
     pe telefon și la tastatură rămâne scroll-ul nativ;
   - cu prefers-reduced-motion, mișcarea devine doar opacitate.

   Fără GSAP (sau cu eroare la încărcare), conținutul rămâne vizibil: clasa
   .fara-gsap anulează starea ascunsă din CSS.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;

  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.add('fara-gsap');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollSmoother) gsap.registerPlugin(ScrollSmoother);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('gsap');
  if (reduce) root.classList.add('reduce');

  /* ------------------------------------------------------------------------
     Smooth scroll — doar desktop cu mouse și fără reduced-motion.
     ------------------------------------------------------------------------ */

  var smoother = null;
  var mm = gsap.matchMedia();

  mm.add(
    '(min-width: 60rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    function () {
      if (!window.ScrollSmoother || !document.getElementById('smooth-wrapper')) return;

      root.classList.add('smooth');
      smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 0.9,          // inerție mică: se simte fluid, nu „plutește"
        effects: false,       // fără parallax
        smoothTouch: false
      });
      window.__smoother = smoother;

      // Linkurile de tip #ancoră (ex. „Sari la conținut") trec prin smoother.
      var onClick = function (ev) {
        var a = ev.target.closest && ev.target.closest('a[href^="#"]');
        if (!a || a.getAttribute('href') === '#') return;
        var tinta = document.querySelector(a.getAttribute('href'));
        if (!tinta) return;
        ev.preventDefault();
        smoother.scrollTo(tinta, true, 'top 24px');
        if (!tinta.hasAttribute('tabindex')) tinta.setAttribute('tabindex', '-1');
        tinta.focus({ preventScroll: true });
      };

      // Tastatura: când focusul ajunge pe ceva din afara ecranului, îl aducem
      // în vedere (altfel browserul derulează învelișul fix, nu pagina).
      var wrapper = document.getElementById('smooth-wrapper');
      var onFocus = function (ev) {
        var el = ev.target;
        if (!el || !el.closest || !el.closest('#smooth-content')) return;
        wrapper.scrollTop = 0;
        var r = el.getBoundingClientRect();
        if (r.top < 80 || r.bottom > window.innerHeight - 40) {
          smoother.scrollTo(el, false, 'center center'); // fără animație: tastatura trebuie să fie promptă
        }
      };

      document.addEventListener('click', onClick);
      document.addEventListener('focusin', onFocus);

      return function () {
        document.removeEventListener('click', onClick);
        document.removeEventListener('focusin', onFocus);
        root.classList.remove('smooth');
        smoother = null;
        window.__smoother = null;
      };
    }
  );

  /* ------------------------------------------------------------------------
     Apariții la scroll: o singură dată, fade + urcare de câțiva pixeli.
     Se aplică pe [data-apare] (pagina nouă) și pe .reveal (restul paginilor).
     ------------------------------------------------------------------------ */

  var deRevelat = gsap.utils.toArray('[data-apare], .reveal');

  if (deRevelat.length) {
    gsap.set(deRevelat, { opacity: 0, y: reduce ? 0 : 18 });

    ScrollTrigger.batch(deRevelat, {
      start: 'top 90%',
      once: true,
      onEnter: function (grup) {
        gsap.to(grup, {
          opacity: 1,
          y: 0,
          duration: reduce ? 0.4 : 0.85,
          ease: 'power3.out',
          stagger: reduce ? 0 : 0.09,
          overwrite: true,
          onComplete: function () {
            // Starea finală trece în CSS (.vizibil); scoatem stilurile inline.
            grup.forEach(function (el) {
              el.classList.add('vizibil');
              gsap.set(el, { clearProps: 'opacity,transform' });
            });
          }
        });
      }
    });
  }

  // Fonturile schimbă înălțimea paginii: recalculăm pozițiile după încărcare.
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
