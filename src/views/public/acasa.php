<?php
/**
 * Pagina de acasa. Variabile: $articole, $faq, $psihologi
 *
 * Structura (fiecare bloc e o „bandă" pe toată lățimea, cu fundal propriu):
 *   1. Hero asimetric        — titlul + o ramură mare, desenată la încărcare
 *   2. Recunoașteri          — „Ai ajuns aici pentru că…", ca note de caiet
 *   3. Tiparul (MOMENTUL)    — ramura crește pe scroll și se ramifică lateral
 *   4. Cine suntem           — cele două psihologe + loc pentru o imagine
 *   5. Prețuri               — registru, nu carduri
 *   6. Patru pași
 *   7. Articole, FAQ, chemare la acțiune
 */
$pretIndividual   = setare('pret_individual', '250');
$pretOnline       = setare('pret_online', '220');
$durataCunoastere = setare('durata_cunoastere', '20');
$psihologi        = $psihologi ?? [];

// Imaginea cabinetului: dacă există fișierul, apare; altfel se vede un
// plasator clar. Pune poza în public_html/assets/images/cabinet.webp.
$imgCabinet = is_file(dirname(__DIR__, 3) . '/public_html/assets/images/cabinet.webp')
    ? url('assets/images/cabinet.webp') : null;
?>

<!-- 1. HERO -->
<section class="banda banda--hero pe-tot-ecranul" aria-labelledby="titlu-hero">
  <div class="banda__in hero2">
    <div class="hero2__text">
      <h1 id="titlu-hero" data-intrare>
        Nu caut vinovatul, caut <span class="marcaj">tiparul<span class="marcaj__linie" aria-hidden="true"></span></span>.
      </h1>
      <p class="hero2__sub" data-intrare>
        Nu te-ai stricat tu. De multe ori s-a rupt echilibrul din jurul tău — în
        familie, în cuplu, la muncă. Suntem aici să-l privim împreună.
      </p>
      <div class="hero2__actiuni" data-intrare>
        <a class="buton buton--principal" href="<?= e(url('contact')) ?>">
          Programează o ședință de cunoaștere
        </a>
        <span class="hero2__meta">Timișoara și online. Ședința de cunoaștere e gratuită, <?= e($durataCunoastere) ?> de minute, fără nicio obligație.</span>
      </div>
    </div>

    <div class="hero2__arc" aria-hidden="true">
      <span class="hero2__luna"></span>
      <div class="hero2__planta"><?= view('public/_botanic') ?></div>
    </div>
  </div>
</section>

<!-- 2. RECUNOAȘTERI -->
<section class="banda pe-tot-ecranul" aria-labelledby="titlu-recunoasteri">
  <div class="banda__in recunoastere">
    <div class="recunoastere__cap" data-apare>
      <h2 id="titlu-recunoasteri">Ai ajuns aici pentru că…</h2>
      <p class="recunoastere__intro">
        Suntem <strong>Cristina</strong> și <strong>Amalia</strong> — psihologe în
        Timișoara, sub forma cabinetului <?= e(setare('cabinet_nume', 'Adam și Babotan')) ?>.
        Lucrăm cu adulți și adolescenți care trec prin anxietate, depresie sau
        epuizare, și facem evaluări și documentație psihologică.
      </p>
    </div>

    <ol class="recunoastere__lista">
      <li data-apare>
        <span class="recunoastere__nr" aria-hidden="true">01</span>
        <p>Te trezești dimineața deja obosit, și nu mai știi de când.</p>
      </li>
      <li data-apare>
        <span class="recunoastere__nr" aria-hidden="true">02</span>
        <p>Faci totul „bine”, dar simți că nu mai e nimeni care să te întrebe pe tine ce faci.</p>
      </li>
      <li data-apare>
        <span class="recunoastere__nr" aria-hidden="true">03</span>
        <p>Aceeași ceartă se repetă, cu oameni diferiți, și începi să te întrebi dacă nu cumva e ceva la tine.</p>
      </li>
      <li data-apare>
        <span class="recunoastere__nr" aria-hidden="true">04</span>
        <p>Gândurile nu se opresc seara, iar dimineața o iau de la capăt.</p>
      </li>
    </ol>

    <p class="recunoastere__nota" data-apare>
      Niciuna dintre acestea nu e un diagnostic. Sunt feluri în care viața
      strânge, și pentru fiecare există un fir care poate fi urmărit.
    </p>
  </div>
</section>

<!-- 3. TIPARUL — momentul paginii: ramura crește pe scroll -->
<section class="banda banda--azur pe-tot-ecranul tipar" aria-labelledby="titlu-tipar">
  <div class="banda__in">
    <header class="tipar__cap" data-apare>
      <h2 id="titlu-tipar">Simptomul e vârful. Ne interesează ce ține de el</h2>
      <p>
        Terapia sistemică pornește de la o idee simplă: nimeni nu se simte rău
        într-un vid. Haide să urmărim o ramură.
      </p>
    </header>

    <div class="tipar__corp">

      <!-- Figura: apare doar pe ecran larg; pe telefon rămâne firul din stânga. -->
      <div class="tipar__fig" aria-hidden="true">
        <svg class="tipar__svg" viewBox="0 0 360 560" fill="none" focusable="false">
          <!-- „Tiparul": legăturile dintre ramuri și vârf, apar la final -->
          <g class="tipar__legaturi">
            <path d="M62 388 C 8 300, 18 150, 158 64"/>
            <path d="M298 292 C 352 210, 316 104, 202 62"/>
            <path d="M70 186 C 52 150, 96 96, 158 68"/>
          </g>

          <!-- Tulpina -->
          <path class="tipar__tulpina" d="M180 548 C 172 480 188 440 180 380 C 172 320 190 270 180 210 C 172 150 188 112 180 72"/>

          <!-- Ramuri laterale: familia (stânga), cuplul (dreapta), munca (stânga) -->
          <path class="tipar__ram" data-ram="1" d="M180 424 C 150 424 108 414 66 388"/>
          <path class="tipar__ram" data-ram="2" d="M180 318 C 214 316 262 308 300 292"/>
          <path class="tipar__ram" data-ram="3" d="M180 212 C 150 212 108 204 72 186"/>

          <!-- Capetele ramurilor + etichete -->
          <g class="tipar__nod" data-nod="1"><circle cx="62" cy="386" r="7"/><text x="86" y="418" text-anchor="start">familia</text></g>
          <g class="tipar__nod" data-nod="2"><circle cx="304" cy="290" r="7"/><text x="284" y="322" text-anchor="end">cuplul</text></g>
          <g class="tipar__nod" data-nod="3"><circle cx="68" cy="184" r="7"/><text x="92" y="212" text-anchor="start">munca</text></g>

          <!-- Frunze mici pe tulpină (decor) -->
          <g class="tipar__frunze">
            <path d="M180 500 C 196 490 214 492 226 502 C 212 512 194 512 180 500 Z"/>
            <path d="M180 360 C 164 350 146 352 134 362 C 148 372 166 372 180 360 Z"/>
            <path d="M180 262 C 196 252 214 254 226 264 C 212 274 194 274 180 262 Z"/>
            <path d="M180 140 C 164 130 146 132 134 142 C 148 152 166 152 180 140 Z"/>
          </g>

          <!-- Vârful: simptomul -->
          <g class="tipar__varf">
            <circle cx="180" cy="52" r="9"/>
            <circle cx="162" cy="40" r="5.5"/>
            <circle cx="199" cy="38" r="4.5"/>
            <text x="180" y="18" text-anchor="middle">simptomul</text>
          </g>
        </svg>
      </div>

      <!-- Textul: cinci pași, câte unul pe „ecran" -->
      <div class="tipar__pasi">
        <span class="tipar__fir" aria-hidden="true"><span class="tipar__fir-linie"></span></span>

        <article class="tipar__pas">
          <h3>Începem cu tine</h3>
          <p>Nu cu o listă de simptome. Cu cine ești, cu ce ai cărat până aici, cu ce ți-a fost greu să spui cuiva.</p>
        </article>
        <article class="tipar__pas">
          <h3>Familia în care ai crescut</h3>
          <p>Reguli nescrise, roluri primite fără să le alegi: cel care împacă, cel care tace, cel care duce totul. Cândva au fost cea mai bună soluție.</p>
        </article>
        <article class="tipar__pas">
          <h3>Cuplul de acum</h3>
          <p>Aceeași ceartă, cu oameni diferiți. Uneori nu e despre el sau despre ea, ci despre ce se rejoacă între voi.</p>
        </article>
        <article class="tipar__pas">
          <h3>Munca</h3>
          <p>Epuizarea nu vine doar din cât muncești. Vine și din ce ți se cere să fii acolo, și din cât de rar ești întrebat cum îți este.</p>
        </article>
        <article class="tipar__pas tipar__pas--final">
          <h3>Simptomul, citit altfel</h3>
          <p>Anxietatea, oboseala, somnul prost sunt semnale, nu defecte. Când vezi tiparul care le leagă, încetezi să te cerți cu ele și începi să le citești.</p>
          <blockquote class="tipar__citat">
            <p>Nu te-ai stricat tu. S-a rupt echilibrul din jurul tău.</p>
          </blockquote>
          <p class="tipar__link"><a href="<?= e(url('cum-functioneaza')) ?>">Vezi cum decurge, mai în detaliu →</a></p>
        </article>
      </div>
    </div>
  </div>
</section>

<!-- 4. CINE SUNTEM -->
<?php if (!empty($psihologi)): ?>
<section class="banda pe-tot-ecranul" aria-labelledby="titlu-echipa">
  <div class="banda__in echipa2">
    <div class="echipa2__text">
      <h2 id="titlu-echipa" data-apare>Cristina și Amalia</h2>
      <p data-apare>
        Lucrăm împreună, sub forma cabinetului. Fiecare cu drumul ei — pe pagina
        fiecăreia găsești formarea și codul CPR, verificabil la Colegiul
        Psihologilor. Ne leagă același fel de a fi în cameră cu tine: cald,
        atent, fără grabă.
      </p>
      <ul class="echipa2__lista">
        <?php foreach ($psihologi as $p): ?>
          <li data-apare>
            <span class="echipa2__nume"><?= e($p['nume']) ?></span>
            <span class="echipa2__rol"><?= e($p['titlu_scurt']) ?></span>
            <span class="meta">Cod CPR <?= e($p['cod_cpr']) ?> · Filiala <?= e($p['filiala']) ?></span>
          </li>
        <?php endforeach ?>
      </ul>
      <p data-apare><a href="<?= e(url('echipa')) ?>">Despre fiecare dintre noi →</a></p>
    </div>

    <figure class="slot-foto <?= $imgCabinet ? 'slot-foto--plin' : '' ?>" data-apare>
      <?php if ($imgCabinet): ?>
        <img src="<?= e($imgCabinet) ?>" alt="Spațiul cabinetului, în lumină naturală" loading="lazy" width="900" height="1100">
      <?php else: ?>
        <span class="slot-foto__eticheta">[ÎNLOCUIEȘTE: imagine cu spațiul cabinetului — lumină naturală, un fotoliu, un caiet. Fără portrete.]</span>
        <span class="slot-foto__cale">assets/images/cabinet.webp</span>
      <?php endif ?>
    </figure>
  </div>
</section>
<?php endif ?>

<!-- 5. PREȚURI -->
<section class="banda banda--verde pe-tot-ecranul" aria-labelledby="titlu-preturi">
  <div class="banda__in tarife">
    <div class="tarife__cap" data-apare>
      <h2 id="titlu-preturi">Prețurile, de la început</h2>
      <p>
        Le punem aici pentru că a fi nevoit să întrebi cât costă e, pentru mulți
        oameni, încă un motiv de amânat.
      </p>
    </div>

    <dl class="tarife__registru">
      <div class="tarife__rand tarife__rand--intai" data-apare>
        <dt>Ședința de cunoaștere<span><?= e($durataCunoastere) ?> de minute · la cabinet sau online</span></dt>
        <dd>gratuită</dd>
      </div>
      <div class="tarife__rand" data-apare>
        <dt>Ședință individuală<span><?= e(setare('durata_individual', '50')) ?> de minute · la cabinet. Un spațiu care nu e casa ta și nu e biroul tău.</span></dt>
        <dd><?= e($pretIndividual) ?> lei</dd>
      </div>
      <div class="tarife__rand" data-apare>
        <dt>Ședință online<span><?= e(setare('durata_online', '50')) ?> de minute · video. Aceeași ședință, de oriunde ai un colț liniștit.</span></dt>
        <dd><?= e($pretOnline) ?> lei</dd>
      </div>
    </dl>

    <p class="tarife__link" data-apare><a href="<?= e(url('servicii')) ?>">Toate serviciile și prețurile →</a></p>
  </div>
</section>

<!-- 6. PAȘI -->
<section class="banda pe-tot-ecranul" aria-labelledby="titlu-pasi">
  <div class="banda__in pasi2">
    <div class="pasi2__cap" data-apare>
      <h2 id="titlu-pasi">De la gând la prima ședință, în patru pași</h2>
    </div>
    <ol class="pasi2__lista">
      <li data-apare>
        <span class="pasi2__nr" aria-hidden="true">1</span>
        <h3>Scrii, sau suni</h3>
        <p>Un formular scurt, un mesaj pe WhatsApp, un email. Nu ai nevoie să explici tot — un rând ajunge.</p>
      </li>
      <li data-apare>
        <span class="pasi2__nr" aria-hidden="true">2</span>
        <h3>Ședința de cunoaștere</h3>
        <p>Douăzeci de minute, gratuit. Ne spui ce cauți, îți spunem cum lucrăm. Fără angajament.</p>
      </li>
      <li data-apare>
        <span class="pasi2__nr" aria-hidden="true">3</span>
        <h3>Decizi tu</h3>
        <p>Dacă ți se pare că ne potrivim, stabilim prima ședință propriu-zisă. Dacă nu, e la fel de în regulă.</p>
      </li>
      <li data-apare>
        <span class="pasi2__nr" aria-hidden="true">4</span>
        <h3>Începem</h3>
        <p>La cabinet sau online, la un interval pe care îl alegem împreună.</p>
      </li>
    </ol>
  </div>
</section>

<!-- 7. ARTICOLE -->
<?php if (!empty($articole)): ?>
<section class="banda banda--azur pe-tot-ecranul" aria-labelledby="titlu-articole">
  <div class="banda__in lectura">
    <div class="lectura__cap" data-apare>
      <h2 id="titlu-articole">Articole recente</h2>
    </div>
    <div class="lectura__lista">
      <?php foreach ($articole as $i => $a): ?>
        <article class="lectura__articol <?= $i === 0 ? 'lectura__articol--mare' : '' ?>" data-apare>
          <p class="meta">
            <?php if (!empty($a['categorie_nume'])): ?><?= e($a['categorie_nume']) ?> · <?php endif ?>
            <?= reading_time($a['continut']) ?> min de citit
          </p>
          <h3><a href="<?= e(url('articol/' . $a['slug'])) ?>"><?= e($a['titlu']) ?></a></h3>
          <p><?= e($a['rezumat']) ?></p>
        </article>
      <?php endforeach ?>
    </div>
    <p class="lectura__toate" data-apare><a href="<?= e(url('articole')) ?>">Toate articolele →</a></p>
  </div>
</section>
<?php endif ?>

<!-- 8. FAQ -->
<?php if (!empty($faq)): ?>
<section class="banda pe-tot-ecranul" aria-labelledby="titlu-faq">
  <div class="banda__in faq2">
    <div class="faq2__cap" data-apare>
      <h2 id="titlu-faq">Ce ne întreabă oamenii înainte să înceapă</h2>
    </div>
    <div class="faq faq2__lista" data-apare>
      <?php foreach ($faq as $f): ?>
        <details class="intrebare">
          <summary><?= e($f['intrebare']) ?></summary>
          <div class="intrebare__raspuns">
            <?php foreach (explode("\n\n", $f['raspuns']) as $paragraf): ?>
              <p><?= e($paragraf) ?></p>
            <?php endforeach ?>
          </div>
        </details>
      <?php endforeach ?>
    </div>
  </div>
</section>
<?php endif ?>

<!-- 9. CHEMARE LA ACȚIUNE — un singur buton, la fel peste tot -->
<section class="banda banda--bleu pe-tot-ecranul" aria-labelledby="titlu-cta">
  <div class="banda__in chemare2">
    <div class="chemare2__text" data-apare>
      <h2 id="titlu-cta">Nu trebuie să te hotărăști azi</h2>
      <p>
        O ședință de cunoaștere durează <?= e($durataCunoastere) ?> de minute, e gratuită și nu te
        obligă la nimic. E doar o conversație în care afli cum lucrăm și vezi dacă
        te simți în largul tău. De acolo, decizi tu.
      </p>
      <a class="buton buton--principal" href="<?= e(url('contact')) ?>">
        Programează o ședință de cunoaștere
      </a>
    </div>
    <div class="chemare2__planta" aria-hidden="true"><?= view('public/_botanic') ?></div>
  </div>
</section>
