/* ==========================================================================
   Pagina principala (GSAP, gazduit local):
   - smooth scroll DOAR pe desktop cu mouse si fara prefers-reduced-motion
   - aparitii la scroll (.rise): o singura data, fade + urcare de cativa px
   - momentul „tiparul": ramura creste pe scroll in sectiunea „Cum lucrez"
   - marcajul din „tiparul" se traseaza la incarcare

   Fara GSAP continutul ramane vizibil (clasa .fara-gsap; vechiul observator
   din index.html face aparitiile). Cu reduced-motion: doar opacitate.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.add('fara-gsap'); return; }

  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollSmoother) gsap.registerPlugin(ScrollSmoother);

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var qs = function (s, c) { return (c || document).querySelector(s); };
  var qsa = function (s, c) { return gsap.utils.toArray(s, c); };
  root.classList.add('gsap');
  if (reduce) root.classList.add('reduce');

  var mm = gsap.matchMedia();

  /* ---- Smooth scroll (desktop cu mouse) ----------------------------------- */
  mm.add('(min-width: 60rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', function () {
    var wrapper = document.getElementById('smooth-wrapper');
    var header = qs('header.top');
    if (!window.ScrollSmoother || !wrapper || !header) return;

    // Antetul e „sticky"; sticky nu merge in containerul animat. Il scoatem din
    // container, il fixam si ii simulam comportamentul: sta sub banner pana
    // se deruleaza bannerul, apoi se lipeste sus.
    var spacer = document.createElement('div');
    spacer.style.height = header.offsetHeight + 'px';
    spacer.setAttribute('aria-hidden', 'true');
    header.parentNode.insertBefore(spacer, header);
    document.body.insertBefore(header, wrapper);
    header.classList.add('top--fixed');
    root.classList.add('smooth');

    var smoother = null;
    smoother = ScrollSmoother.create({
      wrapper: '#smooth-wrapper', content: '#smooth-content',
      smooth: 0.9, effects: false, smoothTouch: false,
      onUpdate: place
    });
    window.__smoother = smoother;

    var bannerH = 0;
    function masoara() { bannerH = spacer.offsetTop; spacer.style.height = header.offsetHeight + 'px'; place(); }
    function place() {
      if (!smoother) return;
      var y = Math.max(0, bannerH - smoother.scrollTop());
      header.style.transform = 'translateY(' + y + 'px)';
    }
    masoara();
    window.addEventListener('resize', masoara);
    ScrollTrigger.addEventListener('refresh', masoara);

    // Ancore (#contact etc.) trec prin smoother, cu loc pentru antet.
    var onClick = function (ev) {
      var a = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href') === '#') return;
      var tinta = document.querySelector(a.getAttribute('href'));
      if (!tinta) return;
      ev.preventDefault();
      smoother.scrollTo(Math.max(0, tinta.getBoundingClientRect().top + smoother.scrollTop() - 100), true);
      // Focus mutat pe titlul sectiunii, dupa ce scroll-ul se asaza: ScrollSmoother
      // recentreaza orice element focusat, iar o sectiune intreaga e mai inalta decat ecranul.
      var t = tinta.querySelector('h1,h2') || tinta;
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      setTimeout(function () { t.focus({ preventScroll: true }); }, 1300);
    };
    // Tastatura: focusul adus in ecran imediat.
    var onFocus = function (ev) {
      var el = ev.target;
      if (!el || !el.closest || !el.closest('#smooth-content')) return;
      wrapper.scrollTop = 0;
      if (el.matches && !el.matches('a,button,input,select,textarea,summary,[tabindex="0"]')) return;
      var r = el.getBoundingClientRect();
      if (r.top < 110 || r.bottom > window.innerHeight - 40) smoother.scrollTo(el, false, 'center center');
    };
    document.addEventListener('click', onClick);
    document.addEventListener('focusin', onFocus);

    return function () {
      document.removeEventListener('click', onClick);
      document.removeEventListener('focusin', onFocus);
      window.removeEventListener('resize', masoara);
      ScrollTrigger.removeEventListener('refresh', masoara);
      header.classList.remove('top--fixed');
      header.style.transform = '';
      if (spacer.parentNode) { spacer.parentNode.insertBefore(header, spacer); spacer.remove(); }
      root.classList.remove('smooth');
      window.__smoother = null;
    };
  });

  /* ---- Aparitii la scroll (.rise) ------------------------------------------ */
  var rise = qsa('.rise:not(.in)');
  if (rise.length) {
    gsap.set(rise, { opacity: 0, y: reduce ? 0 : 18 });
    ScrollTrigger.batch(rise, {
      start: 'top 90%', once: true,
      onEnter: function (grup) {
        gsap.to(grup, {
          opacity: 1, y: 0, duration: reduce ? .4 : .85, ease: 'power3.out',
          stagger: reduce ? 0 : .09, overwrite: true,
          onComplete: function () {
            grup.forEach(function (el) { el.classList.add('in'); gsap.set(el, { clearProps: 'opacity,transform' }); });
          }
        });
      }
    });
  }

  /* ---- Marcajul din hero ---------------------------------------------------- */
  var linie = qs('.marcaj__linie');
  if (linie && !reduce) {
    gsap.set(linie, { scaleX: 0 });
    gsap.to(linie, { scaleX: 1, duration: .8, ease: 'power2.inOut', delay: .5 });
  }

  /* ---- Momentul „tiparul" --------------------------------------------------- */
  var corp = qs('.tipar__corp');
  if (corp && !reduce) {
    var pasi = qsa('.tipar__pas');

    mm.add('(min-width: 60rem)', function () {
      var fig = qs('.tipar__fig'), coloana = qs('.tipar__pasi'), tulpina = qs('.tipar__tulpina');
      var ramuri = qsa('.tipar__ram'), noduri = qsa('.tipar__nod'), frunze = qsa('.tipar__frunze path');
      var varf = qs('.tipar__varf'), legaturi = qsa('.tipar__legaturi path');
      if (!fig || !coloana || !tulpina) return;

      ramuri.concat([tulpina]).forEach(function (p) {
        var L = p.getTotalLength();
        gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
      });
      var cercuri = noduri.map(function (n) { return n.querySelector('circle'); });
      var etichete = noduri.map(function (n) { return n.querySelector('text'); });
      gsap.set(cercuri, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(etichete, { opacity: 0 });
      frunze.forEach(function (f, i) { gsap.set(f, { scale: 0, transformOrigin: i % 2 ? '100% 50%' : '0% 50%' }); });
      gsap.set(varf, { opacity: 0, scale: .4, transformOrigin: '50% 60%' });
      gsap.set(legaturi, { opacity: 0 });

      var tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: coloana, start: 'top 58%', end: 'bottom 72%', scrub: .7, invalidateOnRefresh: true }
      });
      tl.to(tulpina, { strokeDashoffset: 0, duration: 8 }, 0);
      tl.to(frunze[0], { scale: 1, duration: .8, ease: 'power2.out' }, .8);
      tl.to(ramuri[0], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 2.0);
      tl.to([cercuri[0], etichete[0]], { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' }, 3.0);
      tl.to(frunze[1], { scale: 1, duration: .8, ease: 'power2.out' }, 3.0);
      tl.to(ramuri[1], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 3.9);
      tl.to([cercuri[1], etichete[1]], { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' }, 4.9);
      tl.to(frunze[2], { scale: 1, duration: .8, ease: 'power2.out' }, 4.8);
      tl.to(ramuri[2], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 5.6);
      tl.to([cercuri[2], etichete[2]], { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' }, 6.6);
      tl.to(frunze[3], { scale: 1, duration: .8, ease: 'power2.out' }, 6.7);
      tl.to(varf, { opacity: 1, scale: 1, duration: .9, ease: 'power2.out' }, 7.6);
      tl.to(legaturi, { opacity: 1, duration: 1.2, stagger: .35, ease: 'power1.inOut' }, 8.6);
      tl.to({}, { duration: 1 }, 9.8);

      // Figura ramane fixata cat se citeste coloana de text.
      ScrollTrigger.create({
        trigger: corp, start: 'top 112px',
        end: function () { return '+=' + Math.max(0, corp.offsetHeight - fig.offsetHeight); },
        pin: fig, pinSpacing: false, invalidateOnRefresh: true
      });

      pasi.forEach(function (pas, i) {
        ScrollTrigger.create({
          trigger: pas, start: 'top 60%',
          end: i === pasi.length - 1 ? 'bottom -500%' : 'bottom 60%',
          toggleClass: { targets: pas, className: 'activ' }
        });
      });
    });

    mm.add('(max-width: 59.99rem)', function () {
      var linieFir = qs('.tipar__fir-linie'), coloana = qs('.tipar__pasi');
      if (!linieFir || !coloana) return;
      gsap.set(linieFir, { scaleY: 0 });
      gsap.to(linieFir, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: coloana, start: 'top 65%', end: 'bottom 70%', scrub: .5 } });
      pasi.forEach(function (pas) {
        ScrollTrigger.create({
          trigger: pas, start: 'top 68%',
          onEnter: function () { pas.classList.add('activ'); },
          onLeaveBack: function () { pas.classList.remove('activ'); }
        });
      });
    });
  }

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
