// ── DATA ──
const exercises = [
  { n:1,  pub:'enfant', title:'Arnaques sur les jeux vidéo en ligne' },
  { n:2,  pub:'enfant', title:'Contacts inconnus & grooming' },
  { n:3,  pub:'ado',    title:'Phishing sur les réseaux sociaux' },
  { n:4,  pub:'ado',    title:'Cyberharcèlement & sextorsion' },
  { n:5,  pub:'ado',    title:'Réputation numérique & droit à l\'oubli' },
  { n:6,  pub:'adulte', title:'Phishing bancaire, vishing & fraudes' },
  { n:7,  pub:'adulte', title:'Ransomwares & sécurité des données' },
  { n:8,  pub:'adulte', title:'E-commerce frauduleux' },
  { n:9,  pub:'senior', title:'Support technique frauduleux' },
  { n:10, pub:'senior', title:'Clonage vocal IA & romance scam' },
  { n:11, pub:'tous',   title:'Mots de passe & authentification forte' },
  { n:12, pub:'tous',   title:'Deepfakes & désinformation IA' },
  { n:13, pub:'tous',   title:'Cyberaddiction : repérage & accompagnement' },
  { n:14, pub:'tous',   title:'Signalement & ressources officielles' },
  { n:15, pub:'tous',   title:'Synthèse : programme de sensibilisation cyber' },
];
const pubColors = { enfant:'#ffb020', ado:'#a855f7', adulte:'#3b9eff', senior:'#00c472', tous:'#ff5f1f' };
const pubIcons  = { enfant:'fa-child', ado:'fa-user-graduate', adulte:'fa-briefcase', senior:'fa-user-clock', tous:'fa-globe' };

// ── BUILD SIDEBAR ──
(function buildSidebar() {
  const container = document.getElementById('sb-links');
  exercises.forEach(ex => {
    const el = document.createElement('div');
    el.className = 'sb-link'; el.id = `nav-${ex.n}`; el.onclick = () => jumpTo(ex.n);
    el.innerHTML = `
      <span class="sb-num">${String(ex.n).padStart(2,'0')}</span>
      <span class="sb-age-dot" style="background:${pubColors[ex.pub]}"></span>
      <span class="sb-title">${ex.title}</span>
      <i class="fas fa-check sb-check"></i>`;
    container.appendChild(el);
  });
})();

// ── TOGGLE CARD ──
function toggle(n) {
  const body = document.getElementById(`b-${n}`);
  body.classList.toggle('open');
  highlightNav(n);
}
function expandAll() {
  exercises.forEach(e => document.getElementById(`b-${e.n}`).classList.add('open'));
}
function jumpTo(n) {
  const card = document.getElementById(`ex-${n}`);
  if (!card) return;
  card.scrollIntoView({ behavior:'smooth', block:'start' });
  document.getElementById(`b-${n}`).classList.add('open');
  highlightNav(n);
}
function highlightNav(n) {
  document.querySelectorAll('.sb-link').forEach(l => l.classList.remove('active'));
  const nav = document.getElementById(`nav-${n}`);
  if (nav) nav.classList.add('active');
}

// ── MARK DONE ──
const doneState = {};
function markDone(n) {
  doneState[n] = !doneState[n];
  const btn  = document.getElementById(`dt-${n}`);
  const card = document.getElementById(`ex-${n}`);
  const nav  = document.getElementById(`nav-${n}`);
  if (doneState[n]) {
    btn.classList.add('done'); btn.innerHTML = '<i class="fas fa-check-double"></i> Complété';
    card.classList.add('done');
    nav?.classList.add('done');
  } else {
    btn.classList.remove('done'); btn.innerHTML = '<i class="fas fa-check"></i> Marquer fait';
    card.classList.remove('done');
    nav?.classList.remove('done');
  }
  updateProgress();
}
function updateProgress() {
  const done = Object.values(doneState).filter(Boolean).length;
  const pct  = Math.round((done / 15) * 100);
  document.getElementById('stkFill').style.width = pct + '%';
  document.getElementById('stkCount').textContent = `${done} / 15`;
  document.getElementById('sbFill').style.width = pct + '%';
  document.getElementById('sb-pct').textContent  = `${done} / 15`;
}
function resetAll() {
  if (!confirm('Réinitialiser toute la progression ?')) return;
  exercises.forEach(e => {
    doneState[e.n] = false;
    const btn  = document.getElementById(`dt-${e.n}`);
    const card = document.getElementById(`ex-${e.n}`);
    const nav  = document.getElementById(`nav-${e.n}`);
    if (btn)  { btn.classList.remove('done');  btn.innerHTML = '<i class="fas fa-check"></i> Marquer fait'; }
    if (card) card.classList.remove('done');
    if (nav)  nav.classList.remove('done');
  });
  updateProgress();
}

// ── FILTER ──
function filterCards(pub, btn) {
  document.querySelectorAll('.fb-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active', pub);
  // show/hide cards
  exercises.forEach(e => {
    const card = document.getElementById(`ex-${e.n}`);
    card.style.display = (pub === 'all' || e.pub === pub) ? '' : 'none';
  });
  // show/hide group headers
  const groups = ['enfant','ado','adulte','senior','tous'];
  groups.forEach(g => {
    const h = document.getElementById(`grp-${g}`);
    if (h) h.style.display = (pub === 'all' || pub === g) ? '' : 'none';
  });
}

// ── SEARCH ──
function doSearch(q) {
  const term = q.toLowerCase().trim();
  exercises.forEach(e => {
    const card = document.getElementById(`ex-${e.n}`);
    if (!term) { card.style.display = ''; return; }
    card.style.display = card.innerText.toLowerCase().includes(term) ? '' : 'none';
  });
}

// ── SCROLL SPY ──
window.addEventListener('scroll', () => {
  for (let i = exercises.length - 1; i >= 0; i--) {
    const el = document.getElementById(`ex-${exercises[i].n}`);
    if (!el) continue;
    if (el.getBoundingClientRect().top < 160) {
      highlightNav(exercises[i].n);
      break;
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
    const currentYear = new Date().getFullYear();
    document.getElementById("promoYears").textContent = `${currentYear}-${currentYear + 1}`;
    // Injection dans le footer
    document.getElementById("promoYearsFooter").textContent = `${currentYear}-${currentYear + 1}`;
});

/* ═══════════════════════════════════════════════════════════════
   ELEVATOR PREMIUM — WEB AUDIO API
   • Son de départ : accord de montée (clic)
   • Son d'arrivée : carillon de succès (UNIQUEMENT à scrollY === 0)
   ═══════════════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const btn = document.getElementById('btnTop');
  const progressRing = document.getElementById('btnTopProgress');
  let audioCtx = null;      // AudioContext (lazy init au 1er clic)
  let isScrolling = false;  // Verrou anti-spam
  let arrivalPlayed = false; // Empêche le double-déclenchement

  /* ── Lazy init AudioContext (requis par les navigateurs) ── */
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  /* ══════════════════════════════════════════════════════════
     SON DE DÉPART — Accord ascendant puissant (très audible)
     3 notes rapides montantes + sweep de fréquence
     ══════════════════════════════════════════════════════════ */
  function playDepartureSound() {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.45, now);
    master.gain.linearRampToValueAtTime(0.0, now + 0.9);
    master.connect(ctx.destination);

    const notes = [440, 554.37, 659.25]; // La4 → Do#5 → Mi5 (accord majeur ascendant)

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, now + i * 0.08 + 0.5);

      env.gain.setValueAtTime(0.0, now + i * 0.08);
      env.gain.linearRampToValueAtTime(0.5, now + i * 0.08 + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.7);

      osc.connect(env);
      env.connect(master);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.75);
    });

    /* Sweep ascendant de fond (effet "décollage") */
    const sweep = ctx.createOscillator();
    const sweepGain = ctx.createGain();
    sweep.type = 'sine';
    sweep.frequency.setValueAtTime(200, now);
    sweep.frequency.exponentialRampToValueAtTime(1400, now + 0.6);
    sweepGain.gain.setValueAtTime(0.15, now);
    sweepGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
    sweep.connect(sweepGain);
    sweepGain.connect(master);
    sweep.start(now);
    sweep.stop(now + 0.75);
  }

  /* ══════════════════════════════════════════════════════════
     SON D'ARRIVÉE — Carillon de succès (très audible)
     Fanfare 5 notes descendantes + résonance harmonique
     ══════════════════════════════════════════════════════════ */
  function playArrivalSound() {
    const ctx = getAudioCtx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.5, now);
    master.gain.linearRampToValueAtTime(0.0, now + 1.8);
    master.connect(ctx.destination);

    /* Fanfare de succès : Do6 → Mi5 → Sol5 → Do5 → Sol4 */
    const fanfare = [1046.50, 659.25, 783.99, 523.25, 392.00];

    fanfare.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();

      osc.type = (i < 3) ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.12);

      env.gain.setValueAtTime(0.0, now + i * 0.12);
      env.gain.linearRampToValueAtTime(0.5, now + i * 0.12 + 0.03);
      env.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 1.0);

      osc.connect(env);
      env.connect(master);
      osc.start(now + i * 0.12);
      osc.stop(now + i * 0.12 + 1.1);
    });

    /* Résonance harmonique finale (effet "atterrissage réussi") */
    const res = ctx.createOscillator();
    const resGain = ctx.createGain();
    res.type = 'sine';
    res.frequency.setValueAtTime(523.25, now + 0.6); // Do5
    resGain.gain.setValueAtTime(0.0, now + 0.6);
    resGain.gain.linearRampToValueAtTime(0.25, now + 0.7);
    resGain.gain.exponentialRampToValueAtTime(0.001, now + 1.7);
    res.connect(resGain);
    resGain.connect(master);
    res.start(now + 0.6);
    res.stop(now + 1.8);
  }

  /* ── Affichage / masquage + anneau de progression ── */
  function updateButton() {
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(scrollY / docH, 1) : 0;

    /* Afficher après 400px de scroll */
    btn.classList.toggle('visible', scrollY > 400);

    /* Anneau de progression (conique SVG via gradient) */
    const deg = Math.round(pct * 360);
    progressRing.style.background =
      `conic-gradient(rgba(255,95,31,0.6) ${deg}deg, transparent ${deg}deg)`;
    progressRing.style.mask =
      `radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))`;
    progressRing.style.webkitMask = progressRing.style.mask;

    /* ── DÉTECTION D'ARRIVÉE : scrollY === 0 après un clic ── */
    if (isScrolling && scrollY === 0 && !arrivalPlayed) {
      arrivalPlayed = true;
      isScrolling = false;

      /* Son d'arrivée */
      playArrivalSound();

      /* Flash visuel vert */
      btn.classList.add('arrived');
      setTimeout(() => btn.classList.remove('arrived'), 1200);
    }
  }

  /* ── Clic / clavier ── */
  function handleClick() {
    if (window.scrollY === 0) return; // Déjà en haut

    /* Son de départ */
    playDepartureSound();

    /* Feedback visuel de départ */
    btn.classList.remove('departing');
    void btn.offsetWidth; // Force reflow
    btn.classList.add('departing');
    setTimeout(() => btn.classList.remove('departing'), 700);

    /* Activer la surveillance d'arrivée */
    isScrolling = true;
    arrivalPlayed = false;

    /* Scroll fluide vers le haut */
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  btn.addEventListener('click', handleClick);
  btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); }
  });

  /* Écoute du scroll (throttle via rAF) */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => { updateButton(); ticking = false; });
      ticking = true;
    }
  }, { passive: true });

  /* Init */
  updateButton();
})();