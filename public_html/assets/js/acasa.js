/* ==========================================================================
   Pagina de acasă: intrarea din hero + momentul „tiparul".

   Momentul (secțiunea „Cum lucrăm"): ramura crește pe măsură ce citești și se
   ramifică lateral — familia, cuplul, munca — iar la final legăturile dintre
   ramuri și vârf (simptomul) se arată: tiparul.

   - Desktop: figura SVG e fixată în stânga și se desenează legat de scroll.
   - Telefon: un fir vertical lângă text, desenat pe scroll (fără figură).
   - prefers-reduced-motion: totul e desenat din start, fără mișcare.
   ========================================================================== */

(function () {
  'use strict';

  if (!window.gsap || !window.ScrollTrigger) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var qs = function (s, c) { return (c || document).querySelector(s); };
  var qsa = function (s, c) { return gsap.utils.toArray(s, c); };

  /* ------------------------------------------------------------------------
     Hero: textul intră pe rând; marcajul din „tiparul" se trasează.
     (Ramura din arc se desenează singură din CSS, la încărcare.)
     ------------------------------------------------------------------------ */

  var intrari = qsa('[data-intrare]');
  if (intrari.length) {
    var finalIntrare = function () {
      intrari.forEach(function (el) {
        el.classList.add('vizibil');
        gsap.set(el, { clearProps: 'opacity,transform' });
      });
    };

    gsap.set(intrari, { opacity: 0, y: reduce ? 0 : 22 });
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: finalIntrare });
    tl.to(intrari, { opacity: 1, y: 0, duration: reduce ? 0.4 : 0.9, stagger: reduce ? 0 : 0.12 });

    var linie = qs('.marcaj__linie');
    if (linie && !reduce) {
      gsap.set(linie, { scaleX: 0 });
      tl.to(linie, { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 0.55);
    }
  }

  /* ------------------------------------------------------------------------
     Momentul „tiparul"
     ------------------------------------------------------------------------ */

  var corp = qs('.tipar__corp');
  if (!corp || reduce) return;

  var pasi = qsa('.tipar__pas');
  var mm = gsap.matchMedia();

  // --- Desktop: figura se desenează legat de scroll ----------------------
  mm.add('(min-width: 60rem)', function () {
    var fig = qs('.tipar__fig');
    var coloana = qs('.tipar__pasi');
    var tulpina = qs('.tipar__tulpina');
    var ramuri = qsa('.tipar__ram');
    var noduri = qsa('.tipar__nod');
    var frunze = qsa('.tipar__frunze path');
    var varf = qs('.tipar__varf');
    var legaturi = qsa('.tipar__legaturi path');
    if (!fig || !coloana || !tulpina) return;

    var lungime = function (p) { return p.getTotalLength(); };

    // Stare inițială: nimic desenat.
    var traseaza = ramuri.concat([tulpina]);
    traseaza.forEach(function (p) {
      var L = lungime(p);
      gsap.set(p, { strokeDasharray: L, strokeDashoffset: L });
    });
    // Origini relative la propriul element (nu coordonate globale): rămân corecte
    // și când figura e fixată sau mutată de smooth scroll.
    var cercuri = noduri.map(function (n) { return n.querySelector('circle'); });
    var etichete = noduri.map(function (n) { return n.querySelector('text'); });
    gsap.set(cercuri, { scale: 0, transformOrigin: '50% 50%' });
    gsap.set(etichete, { opacity: 0 });
    frunze.forEach(function (f, i) {
      // Frunzele din stânga pornesc din marginea dreaptă (tulpina), cele din dreapta din stânga.
      gsap.set(f, { scale: 0, transformOrigin: i % 2 ? '100% 50%' : '0% 50%' });
    });
    gsap.set(varf, { opacity: 0, scale: 0.4, transformOrigin: '50% 60%' });
    gsap.set(legaturi, { opacity: 0 });

    // Cronologie: poziția în unități ~ înălțimea pe tulpină (jos -> sus).
    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: coloana,
        start: 'top 58%',
        end: 'bottom 72%',
        scrub: 0.7,
        invalidateOnRefresh: true
      }
    });

    tl.to(tulpina, { strokeDashoffset: 0, duration: 8 }, 0);
    tl.to(frunze[0], { scale: 1, duration: 0.8, ease: 'power2.out' }, 0.8);
    tl.to(ramuri[0], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 2.0);
    tl.to([cercuri[0], etichete[0]], { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 3.0);
    tl.to(frunze[1], { scale: 1, duration: 0.8, ease: 'power2.out' }, 3.0);
    tl.to(ramuri[1], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 3.9);
    tl.to([cercuri[1], etichete[1]], { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 4.9);
    tl.to(frunze[2], { scale: 1, duration: 0.8, ease: 'power2.out' }, 4.8);
    tl.to(ramuri[2], { strokeDashoffset: 0, duration: 1.2, ease: 'power1.out' }, 5.6);
    tl.to([cercuri[2], etichete[2]], { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 6.6);
    tl.to(frunze[3], { scale: 1, duration: 0.8, ease: 'power2.out' }, 6.7);
    tl.to(varf, { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' }, 7.6);
    tl.to(legaturi, { opacity: 1, duration: 1.2, stagger: 0.35, ease: 'power1.inOut' }, 8.6);
    tl.to({}, { duration: 1 }, 9.8); // pauză: tiparul rămâne vizibil o clipă

    // Figura rămâne fixată cât timp se citește coloana de text.
    ScrollTrigger.create({
      trigger: corp,
      start: 'top 96px',
      end: function () { return '+=' + Math.max(0, corp.offsetHeight - fig.offsetHeight); },
      pin: fig,
      pinSpacing: false,
      invalidateOnRefresh: true
    });

    // Pasul curent e plin, ceilalți se estompează.
    pasi.forEach(function (pas, i) {
      var ultimul = i === pasi.length - 1;
      ScrollTrigger.create({
        trigger: pas,
        start: 'top 60%',
        end: ultimul ? 'bottom -500%' : 'bottom 60%',
        toggleClass: { targets: pas, className: 'activ' }
      });
    });
  });

  // --- Telefon: firul vertical, desenat pe scroll -------------------------
  mm.add('(max-width: 59.99rem)', function () {
    var linie = qs('.tipar__fir-linie');
    var coloana = qs('.tipar__pasi');
    if (!linie || !coloana) return;

    gsap.set(linie, { scaleY: 0 });
    gsap.to(linie, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: coloana, start: 'top 65%', end: 'bottom 70%', scrub: 0.5 }
    });

    // Nodurile se umplu pe măsură ce firul ajunge la ele.
    pasi.forEach(function (pas) {
      ScrollTrigger.create({
        trigger: pas,
        start: 'top 68%',
        onEnter: function () { pas.classList.add('activ'); },
        onLeaveBack: function () { pas.classList.remove('activ'); }
      });
    });
  });
})();
