/* GOAT WAR · goat_war.js  v8 */

/* ── 1. DATOS DE PAÍSES ── */
const COUNTRY_DATA = {
  4:  { name:'Afganistán',        iso:'af' },
  8:  { name:'Albania',           iso:'al' },
  12: { name:'Argelia',           iso:'dz' },
  20: { name:'Andorra',           iso:'ad' },
  24: { name:'Angola',            iso:'ao' },
  28: { name:'Antigua y Barbuda', iso:'ag' },
  31: { name:'Azerbaiyán',        iso:'az' },
  32: { name:'Argentina',         iso:'ar' },
  36: { name:'Australia',         iso:'au' },
  40: { name:'Austria',           iso:'at' },
  44: { name:'Bahamas',           iso:'bs' },
  48: { name:'Baréin',            iso:'bh' },
  50: { name:'Bangladesh',        iso:'bd' },
  51: { name:'Armenia',           iso:'am' },
  52: { name:'Barbados',          iso:'bb' },
  56: { name:'Bélgica',           iso:'be' },
  64: { name:'Bután',             iso:'bt' },
  68: { name:'Bolivia',           iso:'bo' },
  70: { name:'Bosnia y Herz.',    iso:'ba' },
  72: { name:'Botsuana',          iso:'bw' },
  76: { name:'Brasil',            iso:'br' },
  84: { name:'Belice',            iso:'bz' },
  90: { name:'Islas Salomón',     iso:'sb' },
  96: { name:'Brunéi',            iso:'bn' },
  100:{ name:'Bulgaria',          iso:'bg' },
  104:{ name:'Myanmar',           iso:'mm' },
  108:{ name:'Burundi',           iso:'bi' },
  112:{ name:'Bielorrusia',       iso:'by' },
  116:{ name:'Camboya',           iso:'kh' },
  120:{ name:'Camerún',           iso:'cm' },
  124:{ name:'Canadá',            iso:'ca' },
  132:{ name:'Cabo Verde',        iso:'cv' },
  140:{ name:'Rep. Centroafrica', iso:'cf' },
  144:{ name:'Sri Lanka',         iso:'lk' },
  148:{ name:'Chad',              iso:'td' },
  152:{ name:'Chile',             iso:'cl' },
  156:{ name:'China',             iso:'cn' },
  170:{ name:'Colombia',          iso:'co' },
  174:{ name:'Comoras',           iso:'km' },
  178:{ name:'Congo (Rep.)',       iso:'cg' },
  180:{ name:'Congo (R.D.)',       iso:'cd' },
  188:{ name:'Costa Rica',        iso:'cr' },
  191:{ name:'Croacia',           iso:'hr' },
  192:{ name:'Cuba',              iso:'cu' },
  196:{ name:'Chipre',            iso:'cy' },
  203:{ name:'Rep. Checa',        iso:'cz' },
  204:{ name:'Benín',             iso:'bj' },
  208:{ name:'Dinamarca',         iso:'dk' },
  212:{ name:'Dominica',          iso:'dm' },
  214:{ name:'Rep. Dominicana',   iso:'do' },
  218:{ name:'Ecuador',           iso:'ec' },
  222:{ name:'El Salvador',       iso:'sv' },
  226:{ name:'Guinea Ecuatorial', iso:'gq' },
  231:{ name:'Etiopía',           iso:'et' },
  232:{ name:'Eritrea',           iso:'er' },
  233:{ name:'Estonia',           iso:'ee' },
  242:{ name:'Fiyi',              iso:'fj' },
  246:{ name:'Finlandia',         iso:'fi' },
  250:{ name:'Francia',           iso:'fr' },
  262:{ name:'Yibuti',            iso:'dj' },
  266:{ name:'Gabón',             iso:'ga' },
  268:{ name:'Georgia',           iso:'ge' },
  270:{ name:'Gambia',            iso:'gm' },
  275:{ name:'Palestina',         iso:'ps' },
  276:{ name:'Alemania',          iso:'de' },
  288:{ name:'Ghana',             iso:'gh' },
  300:{ name:'Grecia',            iso:'gr' },
  320:{ name:'Guatemala',         iso:'gt' },
  324:{ name:'Guinea',            iso:'gn' },
  328:{ name:'Guyana',            iso:'gy' },
  332:{ name:'Haití',             iso:'ht' },
  340:{ name:'Honduras',          iso:'hn' },
  348:{ name:'Hungría',           iso:'hu' },
  352:{ name:'Islandia',          iso:'is' },
  356:{ name:'India',             iso:'in' },
  360:{ name:'Indonesia',         iso:'id' },
  364:{ name:'Irán',              iso:'ir' },
  368:{ name:'Irak',              iso:'iq' },
  372:{ name:'Irlanda',           iso:'ie' },
  376:{ name:'Israel',            iso:'il' },
  380:{ name:'Italia',            iso:'it' },
  388:{ name:'Jamaica',           iso:'jm' },
  392:{ name:'Japón',             iso:'jp' },
  398:{ name:'Kazajistán',        iso:'kz' },
  400:{ name:'Jordania',          iso:'jo' },
  404:{ name:'Kenia',             iso:'ke' },
  408:{ name:'Corea del Norte',   iso:'kp' },
  410:{ name:'Corea del Sur',     iso:'kr' },
  414:{ name:'Kuwait',            iso:'kw' },
  417:{ name:'Kirguistán',        iso:'kg' },
  418:{ name:'Laos',              iso:'la' },
  422:{ name:'Líbano',            iso:'lb' },
  426:{ name:'Lesoto',            iso:'ls' },
  428:{ name:'Letonia',           iso:'lv' },
  430:{ name:'Liberia',           iso:'lr' },
  434:{ name:'Libia',             iso:'ly' },
  440:{ name:'Lituania',          iso:'lt' },
  442:{ name:'Luxemburgo',        iso:'lu' },
  450:{ name:'Madagascar',        iso:'mg' },
  454:{ name:'Malaui',            iso:'mw' },
  458:{ name:'Malasia',           iso:'my' },
  462:{ name:'Maldivas',          iso:'mv' },
  466:{ name:'Malí',              iso:'ml' },
  470:{ name:'Malta',             iso:'mt' },
  478:{ name:'Mauritania',        iso:'mr' },
  480:{ name:'Mauricio',          iso:'mu' },
  484:{ name:'México',            iso:'mx' },
  492:{ name:'Mónaco',            iso:'mc' },
  496:{ name:'Mongolia',          iso:'mn' },
  498:{ name:'Moldavia',          iso:'md' },
  499:{ name:'Montenegro',        iso:'me' },
  504:{ name:'Marruecos',         iso:'ma' },
  508:{ name:'Mozambique',        iso:'mz' },
  512:{ name:'Omán',              iso:'om' },
  516:{ name:'Namibia',           iso:'na' },
  524:{ name:'Nepal',             iso:'np' },
  528:{ name:'Países Bajos',      iso:'nl' },
  548:{ name:'Vanuatu',           iso:'vu' },
  554:{ name:'Nueva Zelanda',     iso:'nz' },
  558:{ name:'Nicaragua',         iso:'ni' },
  562:{ name:'Níger',             iso:'ne' },
  566:{ name:'Nigeria',           iso:'ng' },
  578:{ name:'Noruega',           iso:'no' },
  586:{ name:'Pakistán',          iso:'pk' },
  591:{ name:'Panamá',            iso:'pa' },
  598:{ name:'Papúa N. Guinea',   iso:'pg' },
  600:{ name:'Paraguay',          iso:'py' },
  604:{ name:'Perú',              iso:'pe' },
  608:{ name:'Filipinas',         iso:'ph' },
  616:{ name:'Polonia',           iso:'pl' },
  620:{ name:'Portugal',          iso:'pt' },
  634:{ name:'Qatar',             iso:'qa' },
  642:{ name:'Rumanía',           iso:'ro' },
  643:{ name:'Rusia',             iso:'ru' },
  646:{ name:'Ruanda',            iso:'rw' },
  678:{ name:'Santo Tomé',        iso:'st' },
  682:{ name:'Arabia Saudita',    iso:'sa' },
  686:{ name:'Senegal',           iso:'sn' },
  688:{ name:'Serbia',            iso:'rs' },
  694:{ name:'Sierra Leona',      iso:'sl' },
  703:{ name:'Eslovaquia',        iso:'sk' },
  704:{ name:'Vietnam',           iso:'vn' },
  705:{ name:'Eslovenia',         iso:'si' },
  706:{ name:'Somalia',           iso:'so' },
  710:{ name:'Sudáfrica',         iso:'za' },
  716:{ name:'Zimbabwe',          iso:'zw' },
  724:{ name:'España',            iso:'es' },
  728:{ name:'Sudán del Sur',     iso:'ss' },
  729:{ name:'Sudán',             iso:'sd' },
  740:{ name:'Surinam',           iso:'sr' },
  748:{ name:'Esuatini',          iso:'sz' },
  752:{ name:'Suecia',            iso:'se' },
  756:{ name:'Suiza',             iso:'ch' },
  760:{ name:'Siria',             iso:'sy' },
  762:{ name:'Tayikistán',        iso:'tj' },
  764:{ name:'Tailandia',         iso:'th' },
  768:{ name:'Togo',              iso:'tg' },
  780:{ name:'Trinidad y Tobago', iso:'tt' },
  784:{ name:'EAU',               iso:'ae' },
  788:{ name:'Túnez',             iso:'tn' },
  792:{ name:'Turquía',           iso:'tr' },
  795:{ name:'Turkmenistán',      iso:'tm' },
  800:{ name:'Uganda',            iso:'ug' },
  804:{ name:'Ucrania',           iso:'ua' },
  807:{ name:'Macedonia del N.',  iso:'mk' },
  818:{ name:'Egipto',            iso:'eg' },
  826:{ name:'Reino Unido',       iso:'gb' },
  834:{ name:'Tanzania',          iso:'tz' },
  840:{ name:'Estados Unidos',    iso:'us' },
  854:{ name:'Burkina Faso',      iso:'bf' },
  858:{ name:'Uruguay',           iso:'uy' },
  860:{ name:'Uzbekistán',        iso:'uz' },
  862:{ name:'Venezuela',         iso:'ve' },
  882:{ name:'Samoa',             iso:'ws' },
  887:{ name:'Yemen',             iso:'ye' },
  894:{ name:'Zambia',            iso:'zm' },
};

const FLAG_CDN = 'https://kapowaz.github.io/circle-flags/flags';
const flagUrl  = iso => iso ? `${FLAG_CDN}/${iso.toLowerCase()}.svg` : '';
const cName    = id  => COUNTRY_DATA[id]?.name || null;
const cIso     = id  => COUNTRY_DATA[id]?.iso  || null;

/* ── 2. DETECTAR DISPOSITIVO TÁCTIL ── */
const isTouchDevice = () =>
  window.matchMedia('(pointer: coarse)').matches ||
  ('ontouchstart' in window) ||
  navigator.maxTouchPoints > 0;

/* ── 3. COUNTDOWN MUNDIAL 2030 ── */
function updateCountdown() {
  const target = new Date('2030-06-11T00:00:00').getTime();
  const diff   = target - Date.now();
  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id =>
      document.getElementById(id).textContent = '0');
    return;
  }
  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs  = Math.floor((diff % (1000 * 60)) / 1000);
  document.getElementById('cd-days').textContent  = days;
  document.getElementById('cd-hours').textContent = String(hours).padStart(2,'0');
  document.getElementById('cd-mins').textContent  = String(mins).padStart(2,'0');
  document.getElementById('cd-secs').textContent  = String(secs).padStart(2,'0');
}
setInterval(updateCountdown, 1000);

/* ── 4. FRASES GRACIOSAS ── */
const TAUNTS = {
  messi: {
    low:   ["El 10 te mira con ternura… pero decepcionado","¿Eso es todo? El campeón hacía más de dormido","Con esa velocidad, el 10 te lleva a caballito","El Campeón dice: 'Tranquilo, yo lo arreglo'","¿Jugaste hoy? Porque el mapa no se enteró"],
    mid:   ["La Leyenda Argentina asiente levemente 🇦🇷","Eso es, campeón del mundo","El 10 vio tu jugada y sonrió","El Mundial te contrataría… como utilero","La CONMEBOL está orgullosa de ti"],
    high:  ["¡GOAT aprobado! El 10 te da la camiseta 🔟","¡Copa del Mundo en mano! 🏆","El entrenador te pone de titular","El 10 te dedica un gol imaginario ⚽","¡Imparable! La Leyenda Argentina te aplaude"],
    taunt: ["El 7 vio tu score y se fue al gimnasio a llorar","La Leyenda Europea está recalculando su vida","El 7 busca en Google 'cómo ganar clicks'","El Mítico 7: sigue entrenando pero perdiendo"]
  },
  ronaldo: {
    low:   ["El Mítico 7 estaría decepcionado 😤","El 7 haría esto con los ojos cerrados","¿Saltaste? El 7 salta el doble","La leyenda europea ríe en algún lugar","El 7 dice 'Esto no es el nivel, bro'"],
    mid:   ["El 7 asiente. No mal, no mal 💪","La Leyenda Europea ve potencial en ti","SIUUU de intensidad media","El rey del norte está orgulloso de tus clicks","El mítico 7 te daría minutos"],
    high:  ["¡SIUUUUU! El 7 te da su camiseta 🔴","¡La Leyenda Europea te invita a su mansión!","¡Hat-trick de influencia mundial!","El 7 pone tu nombre en su historia","¡Imparable! El Mítico 7 te aplaude"],
    taunt: ["El 10 vio tu score y se fue a llorar con la Scaloneta","La Leyenda Argentina preguntó si le dabas el 10","Argentina entra en crisis por culpa tuya","El 10 cancela el próximo Mundial ante tanta presión"]
  }
};

function getTaunt(team, clicks) {
  const pool = TAUNTS[team];
  if (!pool) return '';
  let tier = clicks < 50 ? 'low' : clicks < 500 ? 'mid' : 'high';
  if (Math.random() < .2) tier = 'taunt';
  const arr = pool[tier];
  return arr[Math.floor(Math.random() * arr.length)];
}

/* ── 5. LOGROS ── */
const LOGROS_DEF = [
  // Clicks
  { id:'primer_click',      icon:'📋', name:'Hincha de cartón',     desc:'Tu primer clic. Bienvenido al estadio.',        cond: gs => gs.myClicks >= 1        },
  { id:'diez_clicks',       icon:'💺', name:'Hincha de platea',     desc:'50 clicks. Empezás a calentarte.',              cond: gs => gs.myClicks >= 50       },
  { id:'cien_clicks',       icon:'💯', name:'Centenario',           desc:'100 clicks. Ya le agarraste el ritmo.',         cond: gs => gs.myClicks >= 100      },
  { id:'quinientos_clicks', icon:'🏟️', name:'Hincha popular',       desc:'500 clicks. Ya sos de los nuestros.',           cond: gs => gs.myClicks >= 500      },
  { id:'mil_clicks',        icon:'🎖️', name:'Hincha centenario',    desc:'5.000 clicks. Esto ya es religión.',            cond: gs => gs.myClicks >= 5000     },
  { id:'fut_ultras',        icon:'🔥', name:'Ultra',                desc:'15.000 clicks. Sin descanso ni excusas.',       cond: gs => gs.myClicks >= 15000    },
  { id:'fut_leyenda',       icon:'🌟', name:'Leyenda del fútbol',   desc:'50.000 clicks. Pocos llegan hasta acá.',        cond: gs => gs.myClicks >= 50000    },
  { id:'fut_inmortal',      icon:'🏆', name:'Inmortal',             desc:'150.000 clicks. Sos un fenómeno.',              cond: gs => gs.myClicks >= 150000   },
  // Territorios
  { id:'primer_pais',       icon:'⚽', name:'Primer gol',           desc:'Domina tu primer país al 65%.',                 cond: gs => gs.countriesDominated >= 1  },
  { id:'cinco_paises',      icon:'🗂️', name:'Director técnico',     desc:'8 países dominados. Manejás la táctica.',       cond: gs => gs.countriesDominated >= 8  },
  { id:'fut_juvenil',       icon:'🗺️', name:'Cuerpo técnico',       desc:'18 países. Tu sistema está funcionando.',       cond: gs => gs.countriesDominated >= 18 },
  { id:'fut_seleccion',     icon:'🇦🇷', name:'Seleccionado',         desc:'35 países. Casi un continente entero.',         cond: gs => gs.countriesDominated >= 35 },
  { id:'fut_mundial',       icon:'🌍', name:'Campeón del mundo',    desc:'70 países dominados. El planeta es tuyo.',      cond: gs => gs.countriesDominated >= 70 },
  // Conquistas
  { id:'conquista',         icon:'🥅', name:'Gol olímpico',         desc:'Llevá un país al 90%+. Directo al ángulo.',     cond: gs => gs.conquests >= 1       },
  { id:'fut_hat',           icon:'🎩', name:'Hat-trick',            desc:'5 países al 90%+. Ya sos delantero.',           cond: gs => gs.conquests >= 5       },
  { id:'fut_pichichi',      icon:'👟', name:'Pichichi',             desc:'15 conquistas totales. Sos el 9 del equipo.',   cond: gs => gs.conquests >= 15      },
  // Defensa
  { id:'defensor',          icon:'🧤', name:'El portero',           desc:'Primera defensa exitosa. Manos seguras.',       cond: gs => gs.defenses >= 1        },
  { id:'fut_muro',          icon:'🧱', name:'El muro',              desc:'10 defensas. Nadie te pasa.',                   cond: gs => gs.defenses >= 10       },
  // Rachas
  { id:'racha_diez',        icon:'🔥', name:'En llamas',            desc:'Racha de 50 clicks. El equipo te aplaude.',     cond: gs => gs.bestStreak >= 50     },
  { id:'racha_cien',        icon:'💥', name:'Modo bestia',          desc:'Racha de 300 clicks. Imparable.',               cond: gs => gs.bestStreak >= 300    },
  { id:'fut_racha_goat',    icon:'🐐', name:'En estado GOAT',       desc:'Racha de 1.000 clicks. Sos otra cosa.',         cond: gs => gs.bestStreak >= 1000   },
  // Velocidad
  { id:'velocista',         icon:'⚡', name:'Velocista',            desc:'6 clicks por segundo. Rápido como el 7.',       cond: gs => gs.maxCps >= 6          },
  { id:'fut_maquina',       icon:'🚀', name:'Máquina',              desc:'12 clicks por segundo. Sos un robot.',          cond: gs => gs.maxCps >= 12         },
  // Foco
  { id:'foco_activo',       icon:'🎯', name:'Francotirador',        desc:'Primer FOCO activado. Ojo clínico.',            cond: gs => gs.focusActivated >= 1  },
  { id:'fut_concentrado',   icon:'🔭', name:'Concentrado',          desc:'5 focos activados. Mente de campeón.',          cond: gs => gs.focusActivated >= 5  },
];

let logrosDesbloqueados = new Set();
let logrosPendientes    = new Set();

function saveLogros() {
  try { localStorage.setItem('gw_logros', JSON.stringify([...logrosDesbloqueados])); } catch {}
}
function savePending() {
  try { localStorage.setItem('gw_logros_pending', JSON.stringify([...logrosPendientes])); } catch {}
}
function loadLogrosFromStorage() {
  try { logrosDesbloqueados = new Set(JSON.parse(localStorage.getItem('gw_logros') || '[]')); } catch { logrosDesbloqueados = new Set(); }
  try { logrosPendientes    = new Set(JSON.parse(localStorage.getItem('gw_logros_pending') || '[]')); } catch { logrosPendientes = new Set(); }
}

function updateLogrosBadge() {
  const badgeMap = document.getElementById('logros-badge-map');
  if (badgeMap) {
    badgeMap.classList.toggle('logros-badge--visible', logrosPendientes.size > 0);
  }
}

function checkLogros() {
  let nuevo = false;
  LOGROS_DEF.forEach(l => {
    if (!logrosDesbloqueados.has(l.id) && l.cond(GS)) {
      logrosDesbloqueados.add(l.id);
      logrosPendientes.add(l.id);
      nuevo = true;
      saveLogros();
      savePending();
      showLogroModal(l);
      addFeed('conquest', `🎖️ ${GS.username} desbloqueó el logro "${l.name}"`);
    }
  });
  if (nuevo) { renderLogros(); updateLogrosBadge(); }
}

function showLogroModal(logro) {
  const mc = document.getElementById('map-container');
  if (mc) mc.style.pointerEvents = 'none';

  const coins = LOGRO_COINS[logro.id] || 0;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.style.zIndex = '300';
  overlay.innerHTML = `
    <div class="modal modal--conquest" style="border-color:#7c3aed; box-shadow: 0 0 50px rgba(124,58,237,0.3);">
      <div class="modal__confetti" id="logro-confetti-${logro.id}"></div>
      <span class="modal__icon">${logro.icon}</span>
      <div class="modal__title" style="color:#7c3aed; font-size:28px; letter-spacing:2px;">¡LOGRO DESBLOQUEADO!</div>
      <div class="modal__body" style="font-size:20px; font-weight:700; color:#1a2340; margin-bottom:6px;">${logro.name}</div>
      <div class="modal__body" style="font-size:14px; color:#3a5070; margin-bottom:12px;">${logro.desc}</div>
      <div class="modal__bonus">🪙 +${coins} monedas ganadas</div>
      <div class="modal__actions">
        <button class="btn btn--primary" style="background:#7c3aed;" id="logro-close-${logro.id}">¡A seguir!</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);

  if (coins > 0) {
    GS.coins += coins;
    updateCoinsNav();
  }

  const confetti = document.getElementById(`logro-confetti-${logro.id}`);
  if (confetti) {
    const cols = ['#7c3aed','#a855f7','#ffd700','#ffffff','#c8960a','#e879f9'];
    for (let i = 0; i < 34; i++) {
      const p = document.createElement('div');
      p.className = 'confetti-piece';
      p.style.cssText = `left:${Math.random()*100}%;top:0;background:${cols[i%6]};--cx:${(Math.random()-.5)*200}px;animation-delay:${Math.random()*.6}s;animation-duration:${1.1+Math.random()*.8}s;`;
      confetti.appendChild(p);
    }
  }

  const cerrar = () => {
    overlay.remove();
    if (mc) mc.style.pointerEvents = 'auto';
  };
  document.getElementById(`logro-close-${logro.id}`).addEventListener('click', cerrar);
  setTimeout(cerrar, 6000);
}

function renderLogros() {
  ['logros-list', 'logros-list-modal'].forEach(listId => {
    const ul = document.getElementById(listId);
    if (!ul) return;
    ul.innerHTML = '';
    LOGROS_DEF.forEach(l => {
      const unlocked = logrosDesbloqueados.has(l.id);
      const isNew    = logrosPendientes.has(l.id);
      const li = document.createElement('li');
      li.className = `logro-item ${unlocked ? 'logro-item--unlocked' : 'logro-item--locked'}${isNew ? ' logro-item--new' : ''}`;
      li.innerHTML = `
        <span class="logro-item__icon">${l.icon}</span>
        <div class="logro-item__info">
          <div class="logro-item__name">${l.name}</div>
          <div class="logro-item__desc">${l.desc}</div>
        </div>
        <span class="logro-item__check">${unlocked ? '✅' : '🔒'}</span>`;
      ul.appendChild(li);
    });
  });
}

/* ── 6. MODAL DE LOGROS ── */
function openLogrosModal() {
  logrosPendientes.clear();
  savePending();
  updateLogrosBadge();
  renderLogros();
  document.getElementById('modal-logros').removeAttribute('hidden');
}

document.getElementById('logros-close-btn').addEventListener('click', () =>
  document.getElementById('modal-logros').setAttribute('hidden', ''));
document.getElementById('modal-logros').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-logros'))
    document.getElementById('modal-logros').setAttribute('hidden', '');
});

/* ── 7. ESTADO DEL JUEGO ── */
const GS = {
  username: '', team: '', uid: '',
  myClicks: 0, selectedId: null,
  focusId: null, focusLeft: 0, focusIv: null,
  streak: 0, bestStreak: 0,
  cpsWin: [], maxCps: 0,
  conquests: 0, defenses: 0,
  focusActivated: 0,
  countriesDominated: 0,
  conquestDone: new Set(), warDone: new Set(),
};
const CDB = {};

/* ── 8. PANTALLAS ── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('screen--active');
    s.style.display = 'none';
  });
  const el = document.getElementById(id);
  el.style.display = 'flex';
  requestAnimationFrame(() => el.classList.add('screen--active'));
}

/* ── 9. FIREBASE — SESIÓN POR UID ── */
let FB = null;

function waitForFirebase() {
  return new Promise(resolve => {
    if (window.__FB) { resolve(window.__FB); return; }
    const iv = setInterval(() => {
      if (window.__FB) { clearInterval(iv); resolve(window.__FB); }
    }, 50);
  });
}

async function initSession() {
  FB = await waitForFirebase();
  const { auth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, db, ref, get } = FB;

  onAuthStateChanged(auth, async user => {
    if (!user) {
      try {
        const provider = new GoogleAuthProvider();
        await signInWithPopup(auth, provider);
      } catch {
        runSplashThen(() => showScreen('screen-welcome'));
      }
      return;
    }

    GS.uid = user.uid;
    try {
      const snap = await get(ref(db, `users/${GS.uid}`));
      if (snap.exists()) {
        const data = snap.val();
        if (!data.username || !data.team) {
          loadLogrosFromStorage();
          runSplashThen(() => showScreen('screen-welcome'));
        } else {
          GS.username = data.username;
          GS.team     = data.team;
          GS.myClicks = data.clicks || 0;
          GS.coins    = data.coins  || 0;
          loadLogrosFromStorage();
          runSplashThen(() => { bootGame(); showScreen('screen-game'); });
        }
      } else {
        loadLogrosFromStorage();
        runSplashThen(() => showScreen('screen-welcome'));
      }
    } catch {
      loadLogrosFromStorage();
      runSplashThen(() => showScreen('screen-welcome'));
    }
  });
}

function saveSessionToFirebase() {
  if (!FB || !GS.uid) return;
  if (!GS.username || GS.username === 'Guerrero' || !GS.team) return;
  const { db, ref, update } = FB;
  update(ref(db, `users/${GS.uid}`), {
    username: GS.username,
    team:     GS.team,
    clicks:   GS.myClicks,
    coins:    GS.coins,
    lastSeen: Date.now(),
  }).catch(() => {});
}

setInterval(saveSessionToFirebase, 15000);

/* ── 10. SPLASH ── */
let splashDone     = false;
let splashCallback = null;

function runSplashThen(cb) {
  if (splashDone) { cb(); return; }
  splashCallback = cb;
}

(function runSplash() {
  const fill = document.getElementById('splash-bar-fill');
  let p = 0;
  const iv = setInterval(() => {
    p += Math.random() * 13 + 4;
    if (p >= 100) {
      p = 100;
      fill.style.width = p + '%';
      clearInterval(iv);
      setTimeout(() => {
        splashDone = true;
        if (splashCallback) splashCallback();
      }, 350);
      return;
    }
    fill.style.width = p + '%';
  }, 110);
})();

initSession();

/* ── 11. WELCOME ── */
document.getElementById('btn-messi').addEventListener('click',   () => selectTeam('messi'));
document.getElementById('btn-ronaldo').addEventListener('click', () => selectTeam('ronaldo'));

async function selectTeam(team) {
  const inp  = document.getElementById('input-username');
  const err  = document.getElementById('username-error');
  const name = inp.value.trim();
  if (!name || name.length < 2) {
    err.textContent = '¡Necesitas un nombre de batalla (mín. 2 caracteres)!';
    return;
  }
  err.textContent = '';
  GS.username = name;
  GS.team     = team;

  if (FB && GS.uid) {
    const { db, ref, set } = FB;
    try {
      await set(ref(db, `users/${GS.uid}`), {
        username: name, team, clicks: 0, lastSeen: Date.now()
      });
    } catch {}
  }

    bootGame();
showScreen('screen-game');
}

/* ── 12. BOTS ── */
const BOT_POOL = [
  { name:'Rodrigo_BA',        team:'messi'   },
  { name:'GabitoMendoza',     team:'messi'   },
  { name:'SoyDeRosario',      team:'messi'   },
  { name:'CampeonesQatar',    team:'messi'   },
  { name:'ScalonetaFiel',     team:'messi'   },
  { name:'Leo.es.dios',       team:'messi'   },
  { name:'AlbicelestePura',   team:'messi'   },
  { name:'xavi_sucesor',      team:'messi'   },
  { name:'BarcelonaLeyenda',  team:'messi'   },
  { name:'ElDiez_Forever',    team:'messi'   },
  { name:'matias.fcb',        team:'messi'   },
  { name:'NacionalArgento',   team:'messi'   },
  { name:'Xfuerte_7',         team:'ronaldo' },
  { name:'SiuuuNation',       team:'ronaldo' },
  { name:'UnitedForever',     team:'ronaldo' },
  { name:'LusoGolero',        team:'ronaldo' },
  { name:'JorgeFromLisboa',   team:'ronaldo' },
  { name:'ElMitico7',         team:'ronaldo' },
  { name:'Riyad.cr7',         team:'ronaldo' },
  { name:'TresBalones',       team:'ronaldo' },
  { name:'Madridista_v',      team:'ronaldo' },
  { name:'portugal.ganha',    team:'ronaldo' },
  { name:'LeyendaEuropea',    team:'ronaldo' },
  { name:'ReydeLisboa',       team:'ronaldo' },
];

const bots = BOT_POOL.map(b => ({
  ...b,
  clicks: Math.floor(Math.random() * 9000 + 400),
  cps:    0.3 + Math.random() * 3.8,
}));

const BOT_FEED_M = ['capturó','reforzó','conquistó','dominó','tomó el control de'];
const BOT_FEED_R = ['atacó','invadió','sometió','arrasó en','tomó'];

function startBots() {
  setInterval(() => {
    const ids = Object.keys(CDB);
    if (!ids.length) return;
    bots.forEach(bot => {
      bot.clicks += bot.cps * (0.5 + Math.random());
      const id  = ids[Math.floor(Math.random() * ids.length)];
      if (!CDB[id]) CDB[id] = { m: 50, r: 50 };
      const val = Math.floor(bot.cps * (1 + Math.random() * 2));
      if (bot.team === 'messi') CDB[id].m += val;
      else                       CDB[id].r += val;
      if (Math.random() < .10) {
        const v      = (bot.team === 'messi' ? BOT_FEED_M : BOT_FEED_R)[Math.floor(Math.random() * 5)];
        const nombre = cName(+id);
        if (nombre) addFeed(bot.team, `${bot.team === 'messi' ? '🔵' : '🔴'} ${bot.name} ${v} ${nombre}`);
      }
    });
    updateGlobalBar(); updateColors(); renderLB();
  }, 900);

  setInterval(() => {
    const ids = Object.keys(CDB);
    if (!ids.length || !GS.team) return;
    const candidatos = ids.filter(id => cName(+id) !== null);
    if (!candidatos.length) return;
    const id = +candidatos[Math.floor(Math.random() * candidatos.length)];
    triggerAttackEvent(id);
  }, 22000 + Math.random() * 18000);

  setInterval(() => {
    if (!GS.selectedId) return;
    if (Math.random() < .14 && !GS.warDone.has(GS.selectedId)) {
      const c  = CDB[GS.selectedId]; if (!c) return;
      const myP = GS.team === 'messi' ? c.m / (c.m + c.r) : c.r / (c.m + c.r);
      if (myP >= .40 && myP < .85) {
        GS.warDone.add(GS.selectedId);
        setTimeout(() => GS.warDone.delete(GS.selectedId), 40000);
        showWarModal(GS.selectedId);
      }
    }
  }, 14000);
}

/* ── 13. EVENTOS DE ATAQUE ── */
let eventBannerTimer = null;

function triggerAttackEvent(countryId) {
  const nombre = cName(countryId);
  if (!nombre) return;
  const rivalTeam = GS.team === 'messi' ? 'ronaldo' : 'messi';
  const rivalBots = bots.filter(b => b.team === rivalTeam);
  const bot       = rivalBots[Math.floor(Math.random() * rivalBots.length)];
  const acciones  = [
    `${bot.name} está atacando ${nombre}`,
    `${bot.name} invadió ${nombre}. ¿Lo dejas pasar?`,
    `${bot.name} está tomando ${nombre}`,
    `${bot.name} arrasó en ${nombre}. ¡Reacciona!`,
  ];
  const texto  = acciones[Math.floor(Math.random() * acciones.length)];
  const banner = document.getElementById('event-banner');
  document.getElementById('event-banner-text').textContent = texto;
  document.getElementById('event-banner-icon').textContent = rivalTeam === 'ronaldo' ? '🔴' : '🔵';
  banner.className = 'event-banner active' + (rivalTeam === 'messi' ? ' event-banner--diez' : '');
  addFeed('event', `⚔️ ${texto}`);
  showToast(`⚔️ ${texto}`.slice(0, 72), 'event');

  document.getElementById('event-banner-cta').onclick = () => {
    banner.classList.remove('active');
    zoomToCountry(countryId);
    showToast(`🗺️ Yendo a ${nombre}…`, 'info');
    setTimeout(() => {
      for (let i = 0; i < 5; i++) applyClick(null, null, countryId, 1);
    }, 800);
  };

  if (eventBannerTimer) clearTimeout(eventBannerTimer);
  eventBannerTimer = setTimeout(() => banner.classList.remove('active'), 18000);
}

document.getElementById('event-banner-close').addEventListener('click', () =>
  document.getElementById('event-banner').classList.remove('active'));

/* ── 14. MAPA D3 ── */
let d3svg, d3path, gCountries, gLabels, d3zoom, currentTransform = d3.zoomIdentity;
let countryFeatureMap = {};

async function loadMap() {
  const container = document.getElementById('map-container');
  let topo;
  try {
    const r = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    topo = await r.json();
  } catch {
    document.getElementById('map-loading-msg').textContent = '❌ Sin conexión — no se pudo cargar el mapa';
    return;
  }
  document.getElementById('map-loading-msg').style.display = 'none';

  const W    = container.clientWidth  || 900;
  const H    = container.clientHeight || 480;
  const proj = d3.geoNaturalEarth1().scale(W / 6.1).translate([W / 2, H / 2]);
  d3path     = d3.geoPath().projection(proj);

  d3svg = d3.select('#world-map-svg-wrapper').append('svg')
    .attr('viewBox', `0 0 ${W} ${H}`)
    .attr('preserveAspectRatio', 'xMidYMid meet')
    .style('width', '100%').style('height', '100%');

  d3svg.append('rect').attr('width', W).attr('height', H).attr('fill', '#b8cfe8');
  d3svg.append('path')
    .datum(d3.geoGraticule()())
    .attr('d', d3path).attr('fill', 'none')
    .attr('stroke', 'rgba(255,255,255,.18)').attr('stroke-width', .4);

  const countries = topojson.feature(topo, topo.objects.countries);
  countries.features.forEach(f => { countryFeatureMap[f.id] = f; });

  countries.features.forEach(f => {
    if (!CDB[+f.id]) {
      const bias = Math.random();
      let m, r;
      if      (bias < .28) { m = 120 + Math.floor(Math.random()*200); r = 30  + Math.floor(Math.random()*60); }
      else if (bias < .56) { m = 30  + Math.floor(Math.random()*60);  r = 120 + Math.floor(Math.random()*200); }
      else                 { m = 80  + Math.floor(Math.random()*120);  r = 80  + Math.floor(Math.random()*120); }
      CDB[+f.id] = { m, r };
    }
  });

  gCountries = d3svg.append('g').attr('class', 'countries');
  gCountries.selectAll('.country-path')
    .data(countries.features).enter()
    .append('path')
    .attr('class', 'country-path')
    .attr('id', d => 'cp-' + String(d.id).padStart(3, '0'))
    .attr('d', d3path)
    .attr('fill', d => colorFor(d.id))
    .on('click',      (ev, d) => onCountryClick(ev, d))
    .on('mouseenter', (ev, d) => showTT(ev, d))
    .on('mousemove',  ev       => moveTT(ev))
    .on('mouseleave', ()       => hideTT());

  gLabels = d3svg.append('g').attr('class', 'labels-overlay').attr('opacity', 0);

  countries.features.forEach(f => {
    const name = cName(f.id);
    if (!name) return;
    let centroid, bounds;
    try { centroid = d3path.centroid(f); bounds = d3path.bounds(f); } catch { return; }
    if (!centroid || isNaN(centroid[0])) return;
    const [cx, cy] = centroid;
    const area = bounds
      ? (bounds[1][0] - bounds[0][0]) * (bounds[1][1] - bounds[0][1])
      : 0;
    gLabels.append('text')
      .attr('class', 'country-label')
      .attr('x', cx).attr('y', cy)
      .attr('font-size', '10px')
      .attr('data-area', area)
      .attr('opacity', 0)
      .text(name);
  });

  d3zoom = d3.zoom()
    .scaleExtent([1.8, 12])
    .translateExtent([
      [-W * 0.05, -H * 0.05],
      [ W * 1.05,  H * 1.05]
    ])
    .on('zoom', ev => {
      currentTransform = ev.transform;
      gCountries.attr('transform', ev.transform);
      gLabels.attr('transform', ev.transform);
      if (gShields) gShields.attr('transform', ev.transform);
      updateLabelVisibility(ev.transform.k);
    });

  d3svg.call(d3zoom);

  setTimeout(() => {
    const initialScale = 1.8;
    const tx = (W - W * initialScale) / 2;
    const ty = (H - H * initialScale) / 2;
    d3svg.call(d3zoom.transform, d3.zoomIdentity.translate(tx, ty).scale(initialScale));
  }, 200);

  updateColors();
  updateGlobalBar();
}

function zoomToCountry(countryId) {
  if (!d3svg || !d3zoom) return;
  const feature = countryFeatureMap[countryId];
  if (!feature) return;
  const container = document.getElementById('map-container');
  const W = container.getBoundingClientRect().width  || container.clientWidth  || 900;
  const H = container.getBoundingClientRect().height || container.clientHeight || 480;
  let centroid;
  try { centroid = d3path.centroid(feature); } catch { return; }
  if (!centroid || isNaN(centroid[0])) return;
  const scale     = 4;
  const transform = d3.zoomIdentity
    .translate(W / 2 - centroid[0] * scale, H / 2 - centroid[1] * scale)
    .scale(scale);
  d3svg.transition().duration(900).ease(d3.easeCubicInOut)
    .call(d3zoom.transform, transform);
  GS.selectedId = countryId;
  if (gCountries) {
    gCountries.selectAll('.country-path').classed('country-path--selected', false);
    gCountries.select('#cp-' + String(countryId).padStart(3, '0')).classed('country-path--selected', true);
  }
}

function updateLabelVisibility(k) {
  if (!gLabels) return;
  gLabels.attr('opacity', 1);
  const s     = 1 / k;
  const touch = isTouchDevice();
  gLabels.selectAll('.country-label').each(function() {
    const el   = d3.select(this);
    const area = +el.attr('data-area') || 0;
    let minZoom;
    if      (area > 15000) minZoom = 2.0;
    else if (area > 4000)  minZoom = 3.5;
    else if (area > 800)   minZoom = 5.5;
    else if (area > 150)   minZoom = 7.5;
    else                   minZoom = 10;
    if (touch) minZoom = Math.max(minZoom, 3.0);
    el.attr('opacity',    k >= minZoom ? 1 : 0)
      .attr('font-size',  `${Math.max(6, 10 * s)}px`)
      .attr('stroke-width', `${3 * s}px`);
  });
}

function colorFor(id) {
  id = +id;
  const c = CDB[id]; if (!c) return '#8faabb';
  const t = c.m + c.r; if (!t) return '#8faabb';
  const mp = c.m / t;
  if (mp >= .90) return '#1166cc';
  if (mp >= .65) return '#2288dd';
  if (mp >= .55) return '#4499ee';
  if (mp >= .45) return '#7a8e9e';
  if (mp <= .10) return '#990022';
  if (mp <= .35) return '#cc1133';
  return '#cc3344';
}

function updateColors() {
  if (!gCountries) return;
  gCountries.selectAll('.country-path').attr('fill', d => colorFor(+d.id));
}

/* ── 15. INTERACCIÓN MAPA ── */
function onCountryClick(ev, d) {
  if (!gCountries) return;
  const id = +d.id;
  gCountries.selectAll('.country-path').classed('country-path--selected', false);
  d3.select('#cp-' + String(id).padStart(3, '0')).classed('country-path--selected', true);
  GS.selectedId = id;
  applyClick(ev.clientX, ev.clientY, id, 1);
}

let ttHideTimer;
function showTT(ev, d) {
  clearTimeout(ttHideTimer);
  const id     = +d.id;
  const iso    = cIso(id);
  const nombre = cName(id);
  const c      = CDB[id] || { m: 50, r: 50 };
  const t      = c.m + c.r;
  const mp     = t ? Math.round(c.m / t * 100) : 50;
  const rp     = 100 - mp;
  const flag   = document.getElementById('tt-flag');

  if (iso) { flag.src = flagUrl(iso); flag.alt = nombre || ''; flag.style.display = 'block'; }
  else       flag.style.display = 'none';

  document.getElementById('tt-country-name').textContent  = nombre || `ID:${id}`;
  document.getElementById('tt-fill-messi').style.width    = mp + '%';
  document.getElementById('tt-fill-ronaldo').style.width  = rp + '%';
  document.getElementById('tt-pct-messi').textContent     = mp + '%';
  document.getElementById('tt-pct-ronaldo').textContent   = rp + '%';

  let st = '⚖️ En disputa';
  if      (mp >= 90) st = '🔵 Control total El 10';
  else if (mp >= 70) st = '🔵 Liderando El 10';
  else if (rp >= 90) st = '🔴 Control total El 7';
  else if (rp >= 70) st = '🔴 Liderando El 7';
  document.getElementById('tt-status').textContent   = st;
  document.getElementById('tt-focus-btn').onclick    = () => { setFocus(id); hideTT(true); };

  moveTT(ev);
  document.getElementById('country-tooltip').classList.add('visible');
}

function moveTT(ev) {
  const tt = document.getElementById('country-tooltip');
  const r  = document.getElementById('map-container').getBoundingClientRect();
  let x = ev.clientX - r.left + 14;
  let y = ev.clientY - r.top  + 14;
  if (x + 224 > r.width)  x -= 244;
  if (y + 200 > r.height) y -= 220;
  tt.style.left = x + 'px';
  tt.style.top  = y + 'px';
}

function hideTT(immediate) {
  if (immediate) { document.getElementById('country-tooltip').classList.remove('visible'); return; }
  ttHideTimer = setTimeout(() => document.getElementById('country-tooltip').classList.remove('visible'), 200);
}

function setFocus(id) {
  if (GS.focusIv) clearInterval(GS.focusIv);
  GS.focusId = id; GS.focusLeft = 600; GS.focusActivated++;
  const ov = document.getElementById('map-focus-overlay');
  ov.classList.add('active');
  document.getElementById('focus-country-name').textContent = cName(id) || `País ${id}`;
  showToast(`🎯 FOCO en ${cName(id) || 'país'} — x2 activado`, 'gold');
  GS.focusIv = setInterval(() => {
    GS.focusLeft--;
    const m = Math.floor(GS.focusLeft / 60);
    const s = GS.focusLeft % 60;
    document.getElementById('focus-timer').textContent = `${m}:${s.toString().padStart(2,'0')}`;
    if (GS.focusLeft <= 0) clearFocus();
  }, 1000);
}

function clearFocus() {
  if (GS.focusIv) clearInterval(GS.focusIv);
  GS.focusId = null;
  document.getElementById('map-focus-overlay').classList.remove('active');
}

document.getElementById('focus-cancel-btn').addEventListener('click', clearFocus);

/* ── 16. LÓGICA DE CLIC ── */
function applyClick(cx, cy, countryId, multi) {
  if (!GS.team) return;
  if (!countryId) { showToast('⚠️ Selecciona un país primero', 'info'); return; }
  if (!CDB[countryId]) CDB[countryId] = { m: 50, r: 50 };

  const bonus  = (GS.focusId === countryId) ? 2 : 1;
  const val    = (multi || 1) * bonus;
  const prevMp = mpOf(countryId);

  if (GS.team === 'messi') CDB[countryId].m += val;
  else                      CDB[countryId].r += val;

  GS.myClicks += val;
  GS.streak++;
  if (GS.streak > GS.bestStreak) GS.bestStreak = GS.streak;

  GS.cpsWin.push(Date.now());
  GS.cpsWin = GS.cpsWin.filter(t => Date.now() - t < 5000);
  const cps = GS.cpsWin.length / 5;
  if (cps > GS.maxCps) GS.maxCps = cps;

  if (!GS.conquestDone.has(countryId)) {
    const newMp = mpOf(countryId);
    const myP   = GS.team === 'messi' ? newMp       : (1 - newMp);
    const prevP = GS.team === 'messi' ? prevMp      : (1 - prevMp);
    if (myP >= .90 && prevP < .90) {
      GS.conquestDone.add(countryId);
      GS.conquests++;
      setTimeout(() => showConquestModal(countryId), 280);
    }
  }

  GS.countriesDominated = Object.entries(CDB).filter(([, c]) => {
    const t = c.m + c.r; if (!t) return false;
    return (GS.team === 'messi' ? c.m : c.r) / t >= .65;
  }).length;

  if (cx != null) { spawnParticles(cx, cy); showScorePop(cx, cy, '+' + val); }
  updateAll();
  checkLogros();
  if (GS.myClicks % 15 === 0) updateTaunt();
}

function mpOf(id) {
  const c = CDB[id]; if (!c) return .5;
  const t = c.m + c.r; if (!t) return .5;
  return c.m / t;
}

/* ── 17. UI GENERAL ── */
function updateAll() { updateColors(); updateGlobalBar(); updateMyStats(); }

function updateGlobalBar() {
  let tm = 0, tr = 0;
  Object.values(CDB).forEach(c => { tm += c.m; tr += c.r; });
  const tot   = tm + tr || 1;
  const mp    = tm / tot;
  const rp    = 1 - mp;
  const mpPct = Math.round(mp * 100);
  const rpPct = 100 - mpPct;

  document.getElementById('global-fill-messi').style.width    = (mp * 100) + '%';
  document.getElementById('global-fill-ronaldo').style.width  = (rp * 100) + '%';
  document.getElementById('global-messi-pct').textContent     = mpPct + '%';
  document.getElementById('global-ronaldo-pct').textContent   = rpPct + '%';

  const bubble = document.getElementById('global-pct-bubble');
  if (bubble) {
    bubble.style.left = (mp * 100) + '%';
    document.getElementById('pct-bubble-messi').textContent   = mpPct + '%';
    document.getElementById('pct-bubble-ronaldo').textContent = rpPct + '%';
  }

  document.getElementById('global-messi-clicks').textContent   = fmtN(tm) + ' clicks';
  document.getElementById('global-ronaldo-clicks').textContent = fmtN(tr) + ' clicks';
}

function updateMyStats() {
  document.getElementById('stat-total-clicks').textContent        = fmtN(GS.myClicks);
  document.getElementById('stat-cps').textContent                 = (GS.cpsWin.length / 5).toFixed(1);
  document.getElementById('stat-countries-dominated').textContent = GS.countriesDominated;
  document.getElementById('stat-best-streak').textContent         = GS.bestStreak;
}

function updateTaunt() {
  const txt = getTaunt(GS.team, GS.myClicks);
  if (txt) document.getElementById('taunt-text').textContent = txt;
}

let lbTab = 'all';
function renderLB() {
  let players = [{ name: GS.username, team: GS.team, clicks: GS.myClicks, me: true }, ...bots];
  if (lbTab === 'messi')   players = players.filter(p => p.team === 'messi');
  if (lbTab === 'ronaldo') players = players.filter(p => p.team === 'ronaldo');
  players.sort((a, b) => b.clicks - a.clicks);
  const list = document.getElementById('leaderboard-list');
  list.innerHTML = '';
  players.slice(0, 12).forEach((p, i) => {
    const li = document.createElement('li');
    li.className = 'leaderboard-item' + (p.me ? ' leaderboard-item--me' : '');
    const rc = i === 0 ? 'leaderboard-item__rank--gold' : i === 1 ? 'leaderboard-item__rank--silver' : i === 2 ? 'leaderboard-item__rank--bronze' : '';
    li.innerHTML = `
      <span class="leaderboard-item__rank ${rc}">${i < 3 ? ['🥇','🥈','🥉'][i] : '#'+(i+1)}</span>
      <span class="leaderboard-item__team">${p.team === 'messi' ? '🇦🇷' : '🇵🇹'}</span>
      <span class="leaderboard-item__name">${p.name}${p.me ? ' 👈' : ''}</span>
      <span class="leaderboard-item__score">${fmtN(Math.floor(p.clicks))}</span>`;
    list.appendChild(li);
  });
}

document.getElementById('btn-refresh-leaderboard').addEventListener('click', renderLB);
document.querySelectorAll('.leaderboard-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.leaderboard-tab').forEach(t => t.classList.remove('leaderboard-tab--active'));
    tab.classList.add('leaderboard-tab--active');
    lbTab = tab.dataset.tab;
    renderLB();
  });
});

function addFeed(team, text) {
  const feed = document.getElementById('feed-list');
  const li   = document.createElement('li');
  li.className   = `feed-item feed-item--${team}`;
  li.textContent = text;
  feed.insertBefore(li, feed.firstChild);
  while (feed.children.length > 24) feed.removeChild(feed.lastChild);
}

setInterval(() => {
  GS.cpsWin = GS.cpsWin.filter(t => Date.now() - t < 5000);
  const cps = GS.cpsWin.length / 5;
  document.getElementById('stat-cps').textContent = cps.toFixed(1);
  if (cps > GS.maxCps) GS.maxCps = cps;
}, 1000);

/* ── 18. MODALES ── */
function showConquestModal(id) {
  const nombre = cName(id) || 'este país';
  document.getElementById('conquest-country').textContent = nombre;
  document.getElementById('modal-conquest').removeAttribute('hidden');
  spawnConfetti();
  addFeed('conquest', `🏆 ${GS.username} conquistó ${nombre}!`);
  showToast(`🏆 ¡CONTROL TOTAL de ${nombre}!`, 'gold');
}

function showWarModal(id) {
  const rival  = GS.team === 'messi' ? 'El Mítico 7' : 'La Leyenda Argentina';
  const taunts = [
    `El bando de ${rival} viene con todo. ¿Lo dejas pasar?`,
    `¡${rival} se está llevando tu territorio!`,
    `El rival envió refuerzos. ¿Te quedas mirando?`,
    `Alerta: ataque masivo detectado. ¡Reacciona!`,
  ];
  document.getElementById('war-taunt').textContent   = taunts[Math.floor(Math.random() * taunts.length)];
  document.getElementById('war-country').textContent = cName(id) || `País ${id}`;
  document.getElementById('modal-war').removeAttribute('hidden');
}

document.getElementById('conquest-close-btn').addEventListener('click', () =>
  document.getElementById('modal-conquest').setAttribute('hidden', ''));

document.getElementById('war-defend-btn').addEventListener('click', () => {
  document.getElementById('modal-war').setAttribute('hidden', '');
  if (GS.selectedId) { for (let i = 0; i < 8; i++) applyClick(null, null, GS.selectedId, 5); }
  GS.defenses++;
  showToast('🛡️ ¡Defensa activada! +40 clicks de defensa', 'info');
  checkLogros();
});

document.getElementById('war-ignore-btn').addEventListener('click', () =>
  document.getElementById('modal-war').setAttribute('hidden', ''));

/* ── 19. EFECTOS VISUALES ── */
function spawnConfetti() {
  const c = document.getElementById('conquest-confetti');
  c.innerHTML = '';
  const cols = ['#c8960a','#2288dd','#cc1133','#ffffff','#00cc66','#ee88ff'];
  for (let i = 0; i < 34; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.cssText = `left:${Math.random()*100}%;top:0;background:${cols[i%6]};--cx:${(Math.random()-.5)*200}px;animation-delay:${Math.random()*.6}s;animation-duration:${1.1+Math.random()*.8}s;`;
    c.appendChild(p);
  }
}

function spawnParticles(x, y) {
  const c      = document.getElementById('click-particles');
  const emojis = GS.team === 'messi' ? ['⚽','🔵','✨','💫','⭐'] : ['⚽','🔴','✨','💥','🔥'];
  for (let i = 0; i < 5; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.textContent = emojis[Math.floor(Math.random() * 5)];
    p.style.cssText = `left:${x}px;top:${y}px;--dx:${(Math.random()-.5)*110}px;--dy:${-(Math.random()*80+36)}px;animation-delay:${Math.random()*.08}s`;
    c.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }
}

function showScorePop(x, y, txt) {
  const el = document.createElement('div');
  el.className   = 'score-pop';
  el.textContent = txt;
  el.style.cssText = `left:${x-12}px;top:${y-22}px;color:${GS.team==='messi'?'#0077cc':'#cc1133'}`;
  document.getElementById('click-particles').appendChild(el);
  setTimeout(() => el.remove(), 650);
}

function showToast(msg, type = 'info') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className   = `toast toast--${type}`;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3400);
}

/* ── 20. SIDEBAR DRAWER (MOBILE) ── */
const backdrop  = document.getElementById('sidebar-backdrop');

backdrop.addEventListener('click', () => {
  document.querySelectorAll('.game-sidebar').forEach(s => s.classList.remove('open'));
  backdrop.classList.remove('visible');
});

document.getElementById('btn-sidebar-close-left')?.addEventListener('click', () => {
  document.getElementById('game-sidebar-left').classList.remove('open');
  backdrop.classList.remove('visible');
});

/* ── 21. BOTÓN MÓVIL Y TECLADO ── */
document.getElementById('mobile-click-btn').addEventListener('click', ev => {
  if (!GS.selectedId) { showToast('⚠️ Toca un país en el mapa primero', 'info'); return; }
  applyClick(ev.clientX, ev.clientY, GS.selectedId, 1);
});

document.addEventListener('keydown', ev => {
  if (ev.code === 'Space' && GS.selectedId &&
      document.getElementById('screen-game').classList.contains('screen--active')) {
    ev.preventDefault();
    applyClick(window.innerWidth / 2, window.innerHeight / 2, GS.selectedId, 1);
  }
});

/* ── 22. ARRANQUE DEL JUEGO ── */
function bootGame() {
  document.getElementById('nav-username').textContent = GS.username;
  document.getElementById('nav-avatar').textContent   = GS.team === 'messi' ? '🔵' : '🔴';

  const badge = document.getElementById('nav-team-badge');
  badge.textContent = GS.team === 'messi' ? '🇦🇷 EL 10' : '🇵🇹 EL 7';
  badge.className   = `game-nav__team-badge game-nav__team-badge--${GS.team === 'messi' ? 'diez' : 'siete'}`;

  document.getElementById('mobile-click-btn').style.borderColor =
    GS.team === 'messi' ? 'var(--diez)' : 'var(--siete)';

  updateCountdown();
  renderLogros();
  updateLogrosBadge();

  loadMap().then(() => {
    startBots();
    renderLB();
    setTimeout(() => {
      const equipo = GS.team === 'messi' ? '🔵 El 10' : '🔴 El 7';
      addFeed(GS.team, `${equipo}: ${GS.username} entró a la batalla`);
      addFeed('messi', '🌍 La guerra por el dominio mundial ha comenzado — ¡hasta el Mundial 2030!');
      updateTaunt();
      setTimeout(() => {
        const ids = Object.keys(CDB).filter(id => cName(+id) !== null);
        if (ids.length) triggerAttackEvent(+ids[Math.floor(Math.random() * ids.length)]);
      }, 12000);
    }, 500);
    showToast(`⚽ ¡Bienvenido ${GS.username}! Toca un país para conquistarlo.`, 'info');
  });
}

/* ── 23. HELPERS ── */
function fmtN(n) {
  n = Math.floor(n);
  if (n >= 1e6)  return (n / 1e6).toFixed(1)  + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return '' + n;
}

/* ── MÓDULO AIRSTRIKE ── */

(function injectAirstrikeCSS() {
  if (document.getElementById('airstrike-gw-style')) return;
  const s = document.createElement('style');
  s.id = 'airstrike-gw-style';
  s.textContent = `
    .airstrike-layer {
      position:absolute; inset:0;
      pointer-events:none; z-index:100; overflow:visible;
    }
    .airstrike-plane {
      position:absolute; width:72px; height:72px;
      pointer-events:none; will-change:transform; z-index:15;
      filter: drop-shadow(0 6px 18px rgba(0,0,0,.7))
              drop-shadow(0 0 12px rgba(255,160,40,.5));
      transform-origin: center center;
    }
    .airstrike-plane.flipped { transform: scaleX(-1); }
    .plane-trail {
      position:absolute; pointer-events:none; z-index:14;
      border-radius:50%; will-change:transform,opacity;
    }
    .as-alert-banner {
      position:absolute; top:0; left:0; right:0;
      padding:10px 20px;
      background:linear-gradient(90deg, transparent, rgba(200,0,0,.92), transparent);
      color:#fff; font-family:'Bebas Neue',sans-serif;
      font-size:18px; letter-spacing:4px; text-align:center;
      pointer-events:none; z-index:60; opacity:0;
      text-shadow:0 0 20px rgba(255,80,0,1);
      border-bottom:2px solid rgba(255,60,0,.7);
    }
    .airstrike-ball {
      position:absolute; font-size:24px;
      pointer-events:none; z-index:16; will-change:transform;
      filter:drop-shadow(0 4px 8px rgba(0,0,0,.6));
    }
    .as-score-pop {
      position:absolute; font-family:'Bebas Neue', sans-serif;
      font-size:28px; pointer-events:none; z-index:20;
      text-shadow: 0 2px 8px rgba(0,0,0,0.5); white-space:nowrap;
    }
    .as-progress-wrap {
      position:absolute; bottom:0; left:0; right:0;
      height:5px; z-index:50; pointer-events:none;
      background:rgba(0,0,0,.15);
    }
    .as-progress-fill {
      height:100%; width:0%;
      background:linear-gradient(90deg,#ffd700,#ff6600,#ff0000);
      transition:width .18s linear;
      box-shadow:0 0 10px rgba(255,120,0,.9);
    }
    .as-charge-label {
      position:absolute; bottom:8px; left:50%;
      transform:translateX(-50%);
      background:rgba(10,10,10,.82); color:#ffd700;
      font-family:'Bebas Neue',sans-serif;
      font-size:14px; letter-spacing:2px;
      padding:4px 18px; border-radius:20px;
      pointer-events:none; z-index:50;
      border:1px solid rgba(255,200,0,.35);
      white-space:nowrap; opacity:0; transition:opacity .25s;
    }
    .as-charge-label.visible { opacity:1; }
  `;
  document.head.appendChild(s);
})();

function f16SVG(teamColor) {
  const bodyColor   = teamColor === 'messi' ? '#1a6fc4' : '#b02030';
  const accentColor = '#ffd700';
  const flameId     = 'flame_' + Math.random().toString(36).slice(2, 7);
  return `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 60" width="72" height="72">
    <ellipse cx="8" cy="30" rx="10" ry="5" fill="url(#${flameId})" opacity="0.95"/>
    <path d="M12,26 L65,28 L72,30 L65,32 L12,34 Z" fill="${bodyColor}" stroke="#111" stroke-width="0.8"/>
    <path d="M65,28 L78,30 L65,32 Z" fill="#ddd" stroke="#333" stroke-width="0.5"/>
    <ellipse cx="54" cy="28" rx="7" ry="4" fill="rgba(120,200,255,0.7)" stroke="#444" stroke-width="0.6"/>
    <path d="M38,26 L20,10 L30,26 Z" fill="${bodyColor}" stroke="#111" stroke-width="0.7" opacity="0.9"/>
    <path d="M38,34 L20,50 L30,34 Z" fill="${bodyColor}" stroke="#111" stroke-width="0.7" opacity="0.9"/>
    <path d="M18,26 L8,16 L16,26 Z" fill="${accentColor}" stroke="#111" stroke-width="0.6" opacity="0.85"/>
    <path d="M18,34 L8,44 L16,34 Z" fill="${accentColor}" stroke="#111" stroke-width="0.6" opacity="0.85"/>
    <line x1="25" y1="29" x2="60" y2="29.5" stroke="rgba(255,255,255,0.25)" stroke-width="0.6"/>
    <circle cx="48" cy="30" r="4" fill="${accentColor}" opacity="0.8"/>
    <text x="48" y="33" text-anchor="middle" font-size="5" font-family="Arial" font-weight="bold" fill="#000">${teamColor === 'messi' ? '10' : '7'}</text>
    <defs>
      <radialGradient id="${flameId}" cx="70%" cy="50%" r="50%">
        <stop offset="0%"   stop-color="#fff"     stop-opacity="1"/>
        <stop offset="40%"  stop-color="#ff8800"  stop-opacity="0.9"/>
        <stop offset="100%" stop-color="transparent" stop-opacity="0"/>
      </radialGradient>
    </defs>
  </svg>`;
}

// Web Audio API
let _audioCtx = null;
function getAudioCtx() {
  if (!_audioCtx) _audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (_audioCtx.state === 'suspended') _audioCtx.resume();
  return _audioCtx;
}

function playTensionMusic(duration) {
  const ctx  = getAudioCtx();
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.5);
  gain.gain.setValueAtTime(0.18, ctx.currentTime + duration - 0.8);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
  gain.connect(ctx.destination);

  const bassNotes = [55, 55, 49, 52, 55, 58, 55, 52];
  bassNotes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gB  = ctx.createGain();
    osc.type  = 'sawtooth';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gB.gain.setValueAtTime(0,   ctx.currentTime + i * 0.32);
    gB.gain.linearRampToValueAtTime(0.4, ctx.currentTime + i * 0.32 + 0.04);
    gB.gain.linearRampToValueAtTime(0,   ctx.currentTime + i * 0.32 + 0.28);
    osc.connect(gB); gB.connect(gain);
    osc.start(ctx.currentTime + i * 0.32);
    osc.stop(ctx.currentTime  + i * 0.32 + 0.3);
  });

  const alarmNotes = [880, 1040, 880, 784];
  alarmNotes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gA  = ctx.createGain();
    osc.type  = 'square';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gA.gain.setValueAtTime(0,    ctx.currentTime + 0.1 + i * 0.5);
    gA.gain.linearRampToValueAtTime(0.07, ctx.currentTime + 0.1 + i * 0.5 + 0.05);
    gA.gain.linearRampToValueAtTime(0,    ctx.currentTime + 0.1 + i * 0.5 + 0.2);
    osc.connect(gA); gA.connect(gain);
    osc.start(ctx.currentTime + 0.1 + i * 0.5);
    osc.stop(ctx.currentTime  + 0.1 + i * 0.5 + 0.22);
  });

  for (let i = 0; i < 16; i++) {
    const bufSize = ctx.sampleRate * 0.04;
    const buf     = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data    = buf.getChannelData(0);
    for (let j = 0; j < bufSize; j++) data[j] = (Math.random() * 2 - 1) * 0.5;
    const src  = ctx.createBufferSource();
    const gD   = ctx.createGain();
    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass'; filt.frequency.value = 180; filt.Q.value = 0.8;
    gD.gain.setValueAtTime(0,    ctx.currentTime + i * 0.19);
    gD.gain.linearRampToValueAtTime(0.35, ctx.currentTime + i * 0.19 + 0.01);
    gD.gain.linearRampToValueAtTime(0,    ctx.currentTime + i * 0.19 + 0.035);
    src.buffer = buf;
    src.connect(filt); filt.connect(gD); gD.connect(gain);
    src.start(ctx.currentTime + i * 0.19);
  }
}

function playJetEngine(duration) {
  const ctx    = getAudioCtx();
  const master = ctx.createGain();
  master.gain.setValueAtTime(0, ctx.currentTime);
  master.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 0.7);
  master.gain.setValueAtTime(0.22, ctx.currentTime + duration - 1.0);
  master.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);
  master.connect(ctx.destination);

  const bufSize = ctx.sampleRate * (duration + 0.5);
  const buf     = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data    = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
  const src  = ctx.createBufferSource();
  src.buffer = buf;
  const filt = ctx.createBiquadFilter();
  filt.type  = 'bandpass';
  filt.frequency.setValueAtTime(1800, ctx.currentTime);
  filt.frequency.linearRampToValueAtTime(3200, ctx.currentTime + duration * 0.5);
  filt.frequency.linearRampToValueAtTime(5500, ctx.currentTime + duration);
  filt.Q.value = 0.6;
  src.connect(filt); filt.connect(master);
  src.start();

  const osc = ctx.createOscillator();
  const gO  = ctx.createGain();
  osc.type  = 'sawtooth';
  osc.frequency.setValueAtTime(90,  ctx.currentTime);
  osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + duration);
  gO.gain.setValueAtTime(0.15, ctx.currentTime);
  osc.connect(gO); gO.connect(master);
  osc.start(); osc.stop(ctx.currentTime + duration + 0.1);
}

function playWhistle(delay, duration) {
  const ctx  = getAudioCtx();
  const osc  = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type   = 'sine';
  osc.frequency.setValueAtTime(1200, ctx.currentTime + delay);
  osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + delay + duration);
  gain.gain.setValueAtTime(0,    ctx.currentTime + delay);
  gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + delay + 0.05);
  gain.gain.setValueAtTime(0.25, ctx.currentTime + delay + duration - 0.1);
  gain.gain.linearRampToValueAtTime(0,    ctx.currentTime + delay + duration);
  osc.connect(gain); gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime  + delay + duration + 0.05);
}

// HUD
let _asWrap = null, _asFill = null, _asLabel = null;

function asEnsureHUD() {
  if (_asWrap) return;
  const mc = document.getElementById('map-container');
  _asWrap  = document.createElement('div'); _asWrap.className  = 'as-progress-wrap';
  _asFill  = document.createElement('div'); _asFill.className  = 'as-progress-fill';
  _asLabel = document.createElement('div'); _asLabel.className = 'as-charge-label';
  _asLabel.textContent = '✈️ CARGANDO BOMBARDEO…';
  _asWrap.appendChild(_asFill);
  mc.appendChild(_asWrap);
  mc.appendChild(_asLabel);
}

function asUpdateHUD(pct) {
  asEnsureHUD();
  _asFill.style.width = (pct * 100).toFixed(1) + '%';
  if (pct > 0.12) {
    const p = Math.floor(pct * 100);
    _asLabel.textContent = pct >= 0.9
      ? `🛩️ ¡BOMBARDEO CASI LISTO! ${p}%`
      : `🛩️ CARGANDO ATAQUE AÉREO… ${p}%`;
    _asLabel.classList.toggle('visible', pct >= 0.45);
  } else {
    _asLabel.classList.remove('visible');
  }
}

function asHideHUD() {
  if (!_asFill) return;
  _asFill.style.width = '0%';
  _asLabel.classList.remove('visible');
}

// Tracker
const AS = {
  WINDOW: 20000,
  GOAL:   100,
  CD:     30000,
  active: false,
  hist:   {},
  cds:    {},
};

function asTrack(countryId) {
  const now = Date.now();
  if (AS.cds[countryId] && now - AS.cds[countryId] < AS.CD) { asUpdateHUD(0); return; }
  if (!AS.hist[countryId]) AS.hist[countryId] = [];
  AS.hist[countryId] = AS.hist[countryId].filter(t => now - t < AS.WINDOW);
  AS.hist[countryId].push(now);
  const cnt = AS.hist[countryId].length;
  const pct = Math.min(cnt / AS.GOAL, 1);
  asUpdateHUD(pct);
  if (cnt >= AS.GOAL && !AS.active) {
    AS.hist[countryId] = [];
    AS.cds[countryId]  = now;
    AS.active = true;
    asHideHUD();
    doAirstrike(countryId);
  }
}

function asGetCountryScreenPos(countryId) {
  const mc     = document.getElementById('map-container');
  const mcRect = mc.getBoundingClientRect();
  const svgEl  = mc.querySelector('svg');
  if (!svgEl || !d3path) return null;

  const svgRect = svgEl.getBoundingClientRect();
  const vb      = svgEl.viewBox.baseVal;
  const scaleX  = svgRect.width  / vb.width;
  const scaleY  = svgRect.height / vb.height;

  const feature  = countryFeatureMap[countryId] || countryFeatureMap[String(countryId).padStart(3,'0')];
  if (!feature) return null;

  try {
    const isRussia = +countryId === 643;
    let d3x, d3y, bw, bh;

    if (isRussia) {
      const manualCentroid = d3path.projection()([90, 60]);
      if (!manualCentroid) return null;
      d3x = manualCentroid[0]; d3y = manualCentroid[1];
      bw  = vb.width * 0.35;  bh  = vb.height * 0.25;
    } else {
      const bounds = d3path.bounds(feature);
      if (!bounds) return null;
      d3x = (bounds[0][0] + bounds[1][0]) / 2;
      d3y = (bounds[0][1] + bounds[1][1]) / 2;
      bw  = bounds[1][0] - bounds[0][0];
      bh  = bounds[1][1] - bounds[0][1];
    }

    const t  = currentTransform;
    const tx = d3x * t.k + t.x;
    const ty = d3y * t.k + t.y;
    return {
      cx: tx * scaleX + (svgRect.left - mcRect.left),
      cy: ty * scaleY + (svgRect.top  - mcRect.top),
      w:  bw * t.k * scaleX,
      h:  bh * t.k * scaleY,
    };
  } catch { return null; }
}

function showAlertBanner(layer, nombre) {
  const banner = document.createElement('div');
  banner.className   = 'as-alert-banner';
  banner.textContent = `⚠️  ATAQUE AÉREO INMINENTE SOBRE ${nombre.toUpperCase()}  ⚠️`;
  layer.appendChild(banner);

  let t0 = null;
  const DUR = 2200;
  function anim(now) {
    if (!t0) t0 = now;
    const t = (now - t0) / DUR;
    if      (t < 0.15) banner.style.opacity = (t / 0.15).toFixed(2);
    else if (t < 0.75) banner.style.opacity = '1';
    else               banner.style.opacity = Math.max(0, (1 - t) / 0.25).toFixed(2);
    if (t < 1) requestAnimationFrame(anim);
    else banner.remove();
  }
  requestAnimationFrame(anim);
}

function doAirstrike(countryId) {
  const pos = asGetCountryScreenPos(countryId);
  if (!pos) { AS.active = false; return; }

  const mc     = document.getElementById('map-container');
  const mcRect = mc.getBoundingClientRect();
  const W      = mcRect.width;
  const H      = mcRect.height;
  const { cx, cy } = pos;
  const nombre = cName(countryId) || 'este país';

  showToast(`🛩️ ¡ATAQUE AÉREO SOBRE ${nombre.toUpperCase()}!`, 'gold');
  addFeed(GS.team, `🛩️⚽ ${GS.username} lanzó un ataque aéreo sobre ${nombre}!`);

  const layer = document.createElement('div');
  layer.className = 'airstrike-layer';
  mc.appendChild(layer);

  showAlertBanner(layer, nombre);

  const TOTAL_DURATION = 5800;
  const PRE_DELAY      = 800;
  playTensionMusic((TOTAL_DURATION - PRE_DELAY) / 1000);

  setTimeout(() => {
    const plane     = document.createElement('div');
    plane.className = 'airstrike-plane';
    plane.innerHTML = f16SVG(GS.team);

    const planeY = Math.max(10, Math.min(H - 80, cy - 30 + (Math.random() - 0.5) * 50));
    plane.style.left = '-80px';
    plane.style.top  = planeY + 'px';
    layer.appendChild(plane);

    const FLIGHT_DUR   = 7000;
    let   planeFlipped = false;
    const planeStart   = performance.now();

    playJetEngine(FLIGHT_DUR / 1000 + 0.5);

    function easePlane(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function animatePlane(now) {
      const t    = Math.min((now - planeStart) / FLIGHT_DUR, 1);
      const ease = easePlane(t);
      const x    = -80 + (W + 160) * ease;
      const yOff = Math.sin(t * Math.PI) * (-18);
      const curY = planeY + yOff;

      plane.style.left = x + 'px';
      plane.style.top  = curY + 'px';

      if (t >= 0.5 && !planeFlipped) {
        planeFlipped = true;
        plane.classList.add('flipped');
      }

      if (Math.floor(t * 120) % 2 === 0) {
        const trail = document.createElement('div');
        trail.className = 'plane-trail';
        const size = 8 + Math.random() * 12;
        trail.style.cssText = `
          left:${x + 10}px; top:${curY + 28}px;
          width:${size}px; height:${size}px;
          background:rgba(${GS.team === 'messi' ? '80,140,255' : '255,80,80'},.4);
          opacity:0.7;
        `;
        layer.appendChild(trail);
        const tStart2 = performance.now();
        (function fadeTrail(n) {
          const tp = Math.min((n - tStart2) / 900, 1);
          trail.style.opacity   = (0.7 * (1 - tp)).toFixed(2);
          trail.style.transform = `scale(${1 + tp * 1.5})`;
          if (tp < 1) requestAnimationFrame(fadeTrail);
          else trail.remove();
        })(tStart2);
      }

      if (t < 1) requestAnimationFrame(animatePlane);
    }
    requestAnimationFrame(animatePlane);

    const NUM_BALLS = 8;
    for (let i = 0; i < NUM_BALLS; i++) {
      (function(idx) {
        const dropT  = 0.28 + (idx / NUM_BALLS) * 0.44;
        const dropMs = dropT * FLIGHT_DUR;
        setTimeout(() => {
          const eT  = easePlane(dropT);
          const bx  = -80 + (W + 160) * eT;
          const by  = planeY + Math.sin(dropT * Math.PI) * (-18) + 30;

          const freshPos = asGetCountryScreenPos(countryId);
          const tcx = freshPos ? freshPos.cx : cx;
          const tcy = freshPos ? freshPos.cy : cy;
          const pW  = freshPos ? freshPos.w  : pos.w;
          const pH  = freshPos ? freshPos.h  : pos.h;

          const spreadX = Math.min(pW / 2, Math.max(40, pW * 0.35));
          const spreadY = Math.min(pH / 2, Math.max(30, pH * 0.35));
          const tx = tcx + (Math.random() - 0.5) * spreadX * 2;
          const ty = tcy + (Math.random() - 0.5) * spreadY * 2;

          playWhistle(0, 0.45 + Math.random() * 0.2);
          dropBall(layer, bx, by, tx, ty, idx * 0.06, countryId);
        }, dropMs);
      })(i);
    }

    setTimeout(() => { layer.remove(); AS.active = false; }, FLIGHT_DUR + 1400);
  }, PRE_DELAY);
}

function dropBall(layer, sx, sy, tx, ty, extraDelay, countryId) {
  const ball = document.createElement('div');
  ball.className   = 'airstrike-ball';
  ball.textContent = '⚽';
  ball.style.left  = sx + 'px';
  ball.style.top   = sy + 'px';
  layer.appendChild(ball);

  const dx   = tx - sx;
  const dy   = ty - sy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const dur  = Math.max(700, dist * 0.9);
  const arcH = -Math.abs(dy) * 0.25 - 15;
  const sT   = performance.now() + (extraDelay || 0) * 1000;

  function animBall(now) {
    const t = Math.min((now - sT) / dur, 1);
    if (t < 0) { requestAnimationFrame(animBall); return; }

    const ease = t < 0.7 ? t * t * 1.4 : 1 - Math.pow(1 - t, 2) * 0.3;
    const x    = sx + dx * t;
    const y    = sy + dy * ease + arcH * 4 * t * (1 - t);
    const rot  = t * 720;
    const sc   = 1 + t * 0.3;

    ball.style.left      = x + 'px';
    ball.style.top       = y + 'px';
    ball.style.transform = `translate(-50%,-50%) rotate(${rot}deg) scale(${sc})`;
    ball.style.opacity   = t > 0.82 ? ((1 - t) / 0.18).toFixed(2) : '1';

    if (t < 1) requestAnimationFrame(animBall);
    else { ball.remove(); onBallImpact(layer, tx, ty, countryId); }
  }
  requestAnimationFrame(animBall);
}

function onBallImpact(layer, x, y, countryId) {
  const targetId = countryId || GS.selectedId;
  if (targetId) {
    if (!CDB[targetId]) CDB[targetId] = { m: 50, r: 50 };
    if (GS.team === 'messi') CDB[targetId].m += 5;
    else                      CDB[targetId].r += 5;
    GS.myClicks += 5;
    GS.streak++;
    if (GS.streak > GS.bestStreak) GS.bestStreak = GS.streak;
    GS.cpsWin.push(Date.now());
    GS.cpsWin = GS.cpsWin.filter(t => Date.now() - t < 5000);
    const cps = GS.cpsWin.length / 5;
    if (cps > GS.maxCps) GS.maxCps = cps;
    GS.countriesDominated = Object.entries(CDB).filter(([, c]) => {
      const tot = c.m + c.r; if (!tot) return false;
      return (GS.team === 'messi' ? c.m : c.r) / tot >= .65;
    }).length;
    updateAll();
    checkLogros();
  }

  const pop = document.createElement('div');
  pop.className = 'as-score-pop';
  pop.textContent = '+5';
  pop.style.cssText = `
    position:absolute; left:${x}px; top:${y}px;
    transform:translate(-50%, -50%);
    color:${GS.team === 'messi' ? '#0077cc' : '#cc1133'};
    font-family:'Bebas Neue', sans-serif; font-size:28px;
    pointer-events:none; z-index:20;
    text-shadow: 0 2px 10px rgba(0,0,0,0.5); white-space:nowrap;
  `;
  layer.appendChild(pop);

  const start = performance.now();
  (function animPop(now) {
    const t    = Math.min((now - start) / 750, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    pop.style.opacity   = (1 - t).toFixed(2);
    pop.style.transform = `translate(-50%, calc(-50% - ${ease * 55}px)) scale(${1 + ease * 0.35})`;
    if (t < 1) requestAnimationFrame(animPop);
    else pop.remove();
  })(start);
}

(function patchApplyClickAS() {
  const _orig = applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    _orig.call(this, cx, cy, countryId, multi);
    if (cx !== null && countryId && countryId === GS.selectedId) {
      asTrack(countryId);
    }
  };
})();

let _asLastCountry = null;
setInterval(() => {
  if (GS.selectedId !== _asLastCountry) {
    _asLastCountry = GS.selectedId;
    asHideHUD();
    if (GS.selectedId) asUpdateHUD(0);
  }
}, 400);

/* ══════════════════════════════════════════════════════════
   GOAT WAR · COINS + SHIELD + FIXES v3
   Pegar al final de goat_war.js reemplazando versiones anteriores
   ══════════════════════════════════════════════════════════ */

/* ─── 1. ESTADO ─────────────────────────────────────────── */
GS.coins       = GS.coins || 0;  // ← no resetear si ya tiene valor de Firebase
GS.shields     = {};
GS.autoClickIv = null;
GS._clickAccum = 0;

/* ─── 2. MONEDAS HELPERS ────────────────────────────────── */
function addCoins(amount, reason) {
  GS.coins += amount;
  updateCoinsNav();
  showToast(`🪙 +${amount} monedas${reason ? ' · ' + reason : ''}`, 'gold');
}

function spendCoins(amount) {
  if (GS.coins < amount) {
    showToast('🪙 No tienes suficientes monedas', 'info');
    return false;
  }
  GS.coins -= amount;
  updateCoinsNav();
  return true;
}

function updateCoinsNav() {
  const el = document.getElementById('nav-coins-value');
  if (el) el.textContent = fmtN(GS.coins);
  updateShopCoins();
  updateShopButtons();
}

/* ─── 3. GANAR MONEDAS ──────────────────────────────────── */
(function patchApplyClickCoins() {
  const _orig = window.applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    _orig.call(this, cx, cy, countryId, multi);
    GS._clickAccum = (GS._clickAccum || 0) + (multi || 1);
    const earned = Math.floor(GS._clickAccum / 10);
    if (earned > 0) {
      GS._clickAccum -= earned * 10;
      GS.coins += earned;
      updateCoinsNav();
    }
  };
})();

const LOGRO_COINS = {
  primer_click:5,       diez_clicks:15,       cien_clicks:40,
  quinientos_clicks:60, mil_clicks:100,
  fut_ultras:200,       fut_leyenda:500,       fut_inmortal:1000,
  primer_pais:30,       cinco_paises:100,      fut_juvenil:200,
  fut_seleccion:350,    fut_mundial:700,
  conquista:60,         fut_hat:180,           fut_pichichi:450,
  defensor:40,          fut_muro:200,
  racha_diez:30,        racha_cien:150,        fut_racha_goat:400,
  velocista:80,         fut_maquina:250,
  foco_activo:25,       fut_concentrado:100,
};

document.getElementById('war-defend-btn').addEventListener('click', () => {
  setTimeout(() => addCoins(25, 'defensa exitosa'), 400);
}, { capture: true });

/* ─── 4. CSS ─────────────────────────────────────────────── */
(function injectCSS() {
  if (document.getElementById('coins-module-css')) return;
  const s = document.createElement('style');
  s.id = 'coins-module-css';
  s.textContent = `
    @keyframes badgeSlideIn {
      from { opacity:0; transform:translateX(-16px); }
      to   { opacity:1; transform:translateX(0); }
    }
    @keyframes autoClickPop {
      0%   { opacity:1; transform:translate(-50%,-50%) scale(1); }
      100% { opacity:0; transform:translate(-50%,-160%) scale(1.5); }
    }
    .ac-particle {
      position:absolute; pointer-events:none;
      font-size:14px; z-index:25;
      animation: autoClickPop .65s ease-out forwards;
    }
    .shop-btn-disabled {
  opacity:0.4 !important;
  cursor:not-allowed !important;
}
  `;
  document.head.appendChild(s);
})();

/* ─── 5. PANEL EVENTOS ACTIVOS ──────────────────────────── */
function injectActiveEventsPanel() {
  if (document.getElementById('active-events-panel')) return;
  const mc = document.getElementById('map-container');
  if (!mc) return;
  const panel = document.createElement('div');
  panel.id = 'active-events-panel';
  panel.style.cssText = `
    position:absolute; top:52px; left:10px; z-index:12;
    display:flex; flex-direction:column; gap:6px;
    pointer-events:none; max-width:210px;
  `;
  mc.appendChild(panel);
}

function addEventBadge(id, icon, label, color, durationMs) {
  injectActiveEventsPanel();
  const panel = document.getElementById('active-events-panel');
  if (!panel) return;
  removeEventBadge(id);

  const badge = document.createElement('div');
  badge.id = 'evbadge-' + id;
  badge.style.cssText = `
    position:relative; overflow:hidden;
    display:flex; align-items:center; gap:7px;
    background:rgba(255,255,255,0.96);
    border:1.5px solid ${color}; border-radius:20px;
    padding:5px 12px; font-family:var(--ff-ui);
    font-size:12px; font-weight:700; color:#1a2340;
    box-shadow:0 2px 10px rgba(0,0,0,0.15);
    pointer-events:auto; white-space:nowrap;
    animation: badgeSlideIn .3s ease;
  `;

  const timerSpan = document.createElement('span');
  timerSpan.style.cssText = `font-family:var(--ff-display);font-size:13px;color:${color}`;

  const bar = document.createElement('div');
  bar.style.cssText = `
    position:absolute; bottom:0; left:0; width:100%; height:3px;
    background:${color}; border-radius:0 0 20px 20px; transform-origin:left;
  `;

  badge.innerHTML = `<span style="font-size:15px">${icon}</span><span>${label}</span>`;
  badge.appendChild(timerSpan);
  badge.appendChild(bar);
  panel.appendChild(badge);

  const endTime = Date.now() + durationMs;
  const iv = setInterval(() => {
    const left = Math.max(0, endTime - Date.now());
    const pct  = left / durationMs;
    const mins = Math.floor(left / 60000);
    const secs = Math.floor((left % 60000) / 1000);
    timerSpan.textContent = mins > 0
      ? `${mins}m${String(secs).padStart(2,'0')}s`
      : `${secs}s`;
    bar.style.width = (pct * 100).toFixed(1) + '%';
    if (left <= 0) {
      clearInterval(iv);
      badge.style.opacity = '0';
      badge.style.transition = 'opacity .4s';
      setTimeout(() => badge.remove(), 400);
    }
  }, 500);
  badge._iv = iv;
}

function removeEventBadge(id) {
  const el = document.getElementById('evbadge-' + id);
  if (el) { if (el._iv) clearInterval(el._iv); el.remove(); }
}

/* ─── 6. ESCUDO SVG FIJO CON ZOOM/PAN ──────────────────── */
let gShields = null;

function initShieldsLayer() {
  if (!d3svg || gShields) return;
  gShields = d3svg.append('g').attr('class', 'shields-overlay');
  // Heredar el transform del zoom igual que gCountries y gLabels
  d3svg.on('zoom.shields', ev => {
    gShields.attr('transform', ev.transform);
  });
}

function activateShieldSVG(countryId) {
  if (!gShields || !d3path) return;
  removeShieldSVG(countryId);

  const feature = countryFeatureMap[countryId];
  if (!feature) return;
  let centroid;
  try { centroid = d3path.centroid(feature); } catch { return; }
  if (!centroid || isNaN(centroid[0])) return;

  const [cx, cy] = centroid;
  const teamColor = GS.team === 'messi' ? '#0077cc' : '#cc1133';

  const g = gShields.append('g')
    .attr('id', 'shield-' + countryId)
    .attr('transform', `translate(${cx},${cy})`);

  g.append('circle')
    .attr('r', 14)
    .attr('fill', 'rgba(255,255,255,0.22)')
    .attr('stroke', teamColor)
    .attr('stroke-width', 1.5);

  g.append('text')
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', '15px')
    .attr('y', 1)
    .text('🛡️');

  // Anillo giratorio
  const ring = g.append('circle')
    .attr('r', 17)
    .attr('fill', 'none')
    .attr('stroke', teamColor)
    .attr('stroke-width', 1.2)
    .attr('stroke-dasharray', '4 3')
    .attr('opacity', 0.8);

  let angle = 0;
  const shieldIv = setInterval(() => {
    angle = (angle + 1.5) % 360;
    ring.attr('transform', `rotate(${angle})`);
  }, 30);

  // Timer label debajo del escudo
  g.append('text')
    .attr('class', 'shield-timer-' + countryId)
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', '7px')
    .attr('y', 26)
    .attr('fill', 'rgba(255,255,255,0.95)')
    .attr('paint-order', 'stroke fill')
    .attr('stroke', 'rgba(0,0,0,0.5)')
    .attr('stroke-width', '2.5px')
    .text('30m');

  // Guardar intervalo en el nodo para limpiar después
  const node = document.getElementById('shield-' + countryId);
  if (node) node._shieldIv = shieldIv;
}

function updateShieldTimerLabel(countryId) {
  const expiry = GS.shields[countryId];
  if (!expiry) return;
  const left = Math.max(0, Math.ceil((expiry - Date.now()) / 60000));
  const el = d3.select('.shield-timer-' + countryId);
  if (!el.empty()) el.text(left + 'm');
}

function removeShieldSVG(countryId) {
  const node = document.getElementById('shield-' + countryId);
  if (node) { if (node._shieldIv) clearInterval(node._shieldIv); }
  d3.select('#shield-' + countryId).remove();
}

// Timer de escudos cada 60s
setInterval(() => {
  Object.keys(GS.shields).forEach(id => {
    if (GS.shields[id] <= Date.now()) {
      removeShieldSVG(+id);
      removeEventBadge('shield-' + id);
      delete GS.shields[+id];
      showToast(`🛡️ El escudo de ${cName(+id) || 'ese país'} expiró`, 'info');
    } else {
      updateShieldTimerLabel(+id);
    }
  });
}, 60000);

/* ─── 7. ESCUDO PARCIAL — reducir daño bots ─────────────── */
(function patchBotsForShield() {
  const _orig = startBots;
  window.startBots = function() {
    _orig.call(this);
    setInterval(() => {
      Object.keys(GS.shields).forEach(id => {
        if (GS.shields[id] <= Date.now()) return;
        const rivalBots  = bots.filter(b => b.team !== GS.team);
        const avgRivalCps = rivalBots.reduce((s, b) => s + b.cps, 0) / (rivalBots.length || 1);
        const compensate  = avgRivalCps * 0.9 * 0.5;
        const c = CDB[+id];
        if (!c) return;
        if (GS.team === 'messi') c.m += compensate;
        else                      c.r += compensate;
      });
    }, 900);
  };
})();

/* ─── 8. AUTO-CLICKS x3 ─────────────────────────────────── */
/* ══════════════════════════════════════════════════════════
   GOAT WAR · AUTOCLICKER MODULE — máx 3 simultáneos
   
   INSTRUCCIONES:
   Busca en goat_war.js la función activateAutoClicks()
   y reemplaza TODO ese bloque con este módulo completo.
   ══════════════════════════════════════════════════════════ */

/* ─── Estado de auto-clicks ─────────────────────────────── */
// GS.autoClicks = Map de { countryId: { iv, endTime } }
// Reemplaza el antiguo GS.autoClickIv (se mantiene por compatibilidad)
GS.autoClicks  = {};   // { [countryId]: intervalId }
GS.autoClickIv = null; // legado — true si hay al menos uno activo

/* ─── Constantes ─────────────────────────────────────────── */
const AC_MAX      = 3;              // máximo simultáneos
const AC_COST     = 300;            // costo en monedas
const AC_DURATION = 5 * 60 * 1000; // 5 minutos en ms
const AC_CPS      = 3;             // clicks por segundo

/* ─── activateAutoClicks ─────────────────────────────────── */
function activateAutoClicks() {
  const id = GS.selectedId;

  // Sin país seleccionado
  if (!id) {
    showToast('⚠️ Selecciona un país primero', 'info');
    return;
  }

  // Ya activo en este país
  if (GS.autoClicks[id]) {
    showToast(`🤖 Ya hay auto-clicks activos en ${cName(id) || 'ese país'}`, 'info');
    return;
  }

  // Límite de 3 simultáneos
  if (Object.keys(GS.autoClicks).length >= AC_MAX) {
    showToast(`🤖 Límite de ${AC_MAX} auto-clicks simultáneos alcanzado`, 'info');
    return;
  }

  // Sin monedas suficientes
  if (!spendCoins(AC_COST)) return;

  const endTime = Date.now() + AC_DURATION;
  const mc      = document.getElementById('map-container');
  const nombre  = cName(id) || 'el país';

  showToast(`🤖 Auto-clicks x${AC_CPS} en ${nombre} · 5 min`, 'gold');
  addFeed(GS.team, `🤖 ${GS.username} activó auto-clicks en ${nombre}`);
  addEventBadge('autoclicks-' + id, '🤖', `Auto x3 · ${nombre}`, '#7c3aed', AC_DURATION);

  const iv = setInterval(() => {
    // Tiempo agotado — limpiar slot
    if (Date.now() >= endTime) {
      clearInterval(iv);
      delete GS.autoClicks[id];
      GS.autoClickIv = Object.keys(GS.autoClicks).length > 0 ? true : null;
      removeEventBadge('autoclicks-' + id);
      showToast(`🤖 Auto-clicks terminados en ${cName(id) || 'el país'}`, 'info');
      updateShopButtons();
      return;
    }

    // Aplicar AC_CPS clicks al país original (no al seleccionado actual)
    for (let i = 0; i < AC_CPS; i++) {
      applyClick(null, null, id, 1);
    }

    // Partículas visuales sobre el país
    const pos = asGetCountryScreenPos(id);
    if (pos && mc) {
      const mcRect = mc.getBoundingClientRect();
      const jitter = () => (Math.random() - 0.5) * 30;
      for (let i = 0; i < 2; i++) {
  const p = document.createElement('div');
  p.className   = 'ac-particle';
  p.textContent = GS.team === 'messi' ? '🔵' : '🔴';
  // svgRect.left - mcRect.left puede agregar offset incorrecto, usamos pos directo
  p.style.left  = (pos.cx + (Math.random() - .5) * 30) + 'px';
  p.style.top   = (pos.cy + (Math.random() - .5) * 20) + 'px';
  mc.appendChild(p);
  setTimeout(() => p.remove(), 700);
}
      // showBotScorePop espera coordenadas absolutas de pantalla
      showBotScorePop(
  mcRect.left + pos.cx + (Math.random() - .5) * 20,
  mcRect.top  + pos.cy + (Math.random() - .5) * 20,
  `+${AC_CPS}`
);
    }
  }, 1000);

  GS.autoClicks[id] = iv;
  GS.autoClickIv    = true; // compatibilidad legado
  updateShopButtons();
}

/* ─── updateShopButtons — refleja estado de los slots ───── */
function updateShopButtons() {
  const hasPais   = !!GS.selectedId;
  const activoAqui = hasPais && !!GS.autoClicks[GS.selectedId];
  const slotsUsed  = Object.keys(GS.autoClicks).length;
  const slotsLleno = slotsUsed >= AC_MAX;

  // Botón auto-clicks
  const btnAuto = document.getElementById('sv2-btn-auto') || document.getElementById('shop-btn-autoclicks');
  if (btnAuto) {
    const disabled = !hasPais || activoAqui || slotsLleno;
    btnAuto.classList.toggle('sv2-buy-btn--disabled',  disabled);
    btnAuto.classList.toggle('shop-btn-disabled',      disabled);
    btnAuto.classList.toggle('sv2-buy-btn--active',    activoAqui);

    if (activoAqui)        btnAuto.textContent = '⚡ ACTIVO';
    else if (slotsLleno)   btnAuto.textContent = `${AC_MAX}/${AC_MAX} LLENO`;
    else                   btnAuto.textContent = 'COMPRAR';
  }

  // Resto de botones — solo dependen de si hay país seleccionado
  ['sv2-btn-focus', 'sv2-btn-shield', 'sv2-btn-airstrike',
   'shop-btn-focus', 'shop-btn-shield', 'shop-btn-airstrike'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('sv2-buy-btn--disabled', !hasPais);
    btn.classList.toggle('shop-btn-disabled',     !hasPais);
  });
}

/* ─── sv2RefreshButtons apunta a updateShopButtons ──────── */
window.sv2RefreshButtons = updateShopButtons;
window.updateShopButtons = updateShopButtons;

/* ─── Sincronizar GS.autoClickIv cada segundo ───────────── */
setInterval(() => {
  GS.autoClickIv = Object.keys(GS.autoClicks).length > 0 ? true : null;
  updateShopButtons();
}, 1000);

/* ─── 9. FOCO EXTENDIDO 30 MIN ──────────────────────────── */
function activateExtendedFocus() {
  if (!spendCoins(200)) return;
  if (!GS.selectedId) {
    showToast('⚠️ Selecciona un país primero', 'info');
    GS.coins += 200; updateCoinsNav(); return;
  }

  if (GS.focusIv) clearInterval(GS.focusIv);
  GS.focusId    = GS.selectedId;
  GS.focusLeft  = 1800;
  GS.focusActivated++;

  const ov = document.getElementById('map-focus-overlay');
  ov.style.display = 'flex';
  document.getElementById('focus-country-name').textContent = cName(GS.selectedId) || `País ${GS.selectedId}`;

  showToast(`🎯 Foco x2 extendido 30 min en ${cName(GS.selectedId) || 'el país'}`, 'gold');
  addFeed(GS.team, `🎯 ${GS.username} activó foco extendido en ${cName(GS.selectedId) || 'un país'}`);
  addEventBadge('focus', '🎯', `Foco x2 · ${cName(GS.selectedId) || 'país'}`, '#c8960a', 1800000);

  GS.focusIv = setInterval(() => {
    GS.focusLeft--;
    const m = Math.floor(GS.focusLeft / 60), s = GS.focusLeft % 60;
    document.getElementById('focus-timer').textContent = `${m}:${String(s).padStart(2, '0')}`;
    if (GS.focusLeft <= 0) {
      clearFocus();
      removeEventBadge('focus');
    }
  }, 1000);
}

/* ─── 10. ESCUDO PARCIAL (COMPRA) ───────────────────────── */
function activateShield() {
  if (!spendCoins(500)) return;
  if (!GS.selectedId) {
    showToast('⚠️ Selecciona un país primero', 'info');
    GS.coins += 500; updateCoinsNav(); return;
  }

  const id     = GS.selectedId;
  const expiry = Date.now() + 30 * 60 * 1000;
  GS.shields[id] = expiry;
  activateShieldSVG(id);

  showToast(`🛡️ Escudo activado en ${cName(id) || 'el país'} · 30 min`, 'gold');
  addFeed(GS.team, `🛡️ ${GS.username} protegió ${cName(id) || 'un país'} con escudo parcial`);
  addEventBadge('shield-' + id, '🛡️', `Escudo · ${cName(id) || 'país'}`, '#0077cc', 30 * 60 * 1000);
}

/* ─── 11. AIRSTRIKE COMPRADO ────────────────────────────── */
function activateAirstrikeReset() {
  if (!spendCoins(150)) return;
  if (!GS.selectedId) {
    showToast('⚠️ Selecciona un país primero', 'info');
    GS.coins += 150; updateCoinsNav(); return;
  }
  if (AS.active) {
    showToast('✈️ Ya hay un airstrike en curso', 'info');
    GS.coins += 150; updateCoinsNav(); return;
  }

  const id = GS.selectedId;
  delete AS.cds[id];
  AS.hist[id] = [];
  AS.active   = false;

  // +100 clicks instantáneos
  if (!CDB[id]) CDB[id] = { m: 50, r: 50 };
  for (let i = 0; i < 100; i++) {
    if (GS.team === 'messi') CDB[id].m += 1;
    else                      CDB[id].r += 1;
  }
  GS.myClicks += 100;
  GS.streak   += 100;
  if (GS.streak > GS.bestStreak) GS.bestStreak = GS.streak;
  GS.countriesDominated = Object.entries(CDB).filter(([, c]) => {
    const t = c.m + c.r; if (!t) return false;
    return (GS.team === 'messi' ? c.m : c.r) / t >= .65;
  }).length;
  updateAll();
  checkLogros();
  showScorePop(window.innerWidth / 2, window.innerHeight / 2, '+100');
  showToast(`⚡ +100 clicks instantáneos en ${cName(id) || 'el país'}`, 'gold');

  // Animación completa (+40 clicks adicionales de las 8 pelotas)
  asHideHUD();
  AS.active  = true;
  AS.cds[id] = Date.now();
  doAirstrike(id);

  addFeed(GS.team, `✈️⚽ ${GS.username} compró airstrike sobre ${cName(id) || 'un país'} (+140 clicks)`);
}

/* ─── 13. FIX FOCO — IZQUIERDA ──────────────────────────── */
(function fixFocusPosition() {
  const apply = () => {
    const ov = document.getElementById('map-focus-overlay');
    if (!ov) return;
    ov.style.left      = '12px';
    ov.style.right     = 'auto';
    ov.style.transform = 'none';
    ov.style.top       = '10px';
  };
  apply();
  setTimeout(apply, 1500);
  setTimeout(apply, 3000);
})();


/* ─── 15. PAGO MERCADOPAGO (DEMO) ───────────────────────── */
const MP_BACKEND_URL = 'https://tu-backend.com/create_preference';

async function openPayment(coins, priceCLP) {
  showToast('💳 Preparando pago…', 'info');
  try {
    const res = await fetch(MP_BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: `${coins} Monedas — GOAT WAR`, quantity:1, price:priceCLP, uid:GS.uid, coins })
    });
    const data = await res.json();
    if (data.init_point) window.open(data.init_point, '_blank');
    else showToast('❌ Error al crear el pago', 'info');
  } catch {
    showToast('⚠️ Modo demo — monedas acreditadas directamente', 'info');
    addCoins(coins, 'compra demo');
  }
}

/* ─── 16. GUARDAR COINS EN FIREBASE ─────────────────────── */
(function patchSaveSession() {
  const _orig = saveSessionToFirebase;
  window.saveSessionToFirebase = function() {
    _orig.call(this);
    if (!FB || !GS.uid) return;
    const { db, ref, update } = FB;
    update(ref(db, `users/${GS.uid}`), { coins: GS.coins }).catch(() => {});
  };
})();

function listenForPendingCoins() {
  if (!FB || !GS.uid) return;
  const { db, ref, onValue, update } = FB;
  onValue(ref(db, `users/${GS.uid}/pendingCoins`), snap => {
    if (!snap.exists()) return;
    const coins = snap.val();
    if (!coins || coins <= 0) return;
    addCoins(coins, '¡compra acreditada!');
    update(ref(db, `users/${GS.uid}`), { pendingCoins: 0 });
  });
}

/* ─── 17. NAV BAR — MONEDAS + BOTÓN TIENDA ─────────────── */
function injectNavCoins() {
  const nav = document.querySelector('.game-nav');
  if (!nav || document.getElementById('nav-coins-wrap')) return;

  const coinsWrap = document.createElement('div');
  coinsWrap.id = 'nav-coins-wrap';
  coinsWrap.className = 'game-nav__score';
  coinsWrap.style.cursor = 'pointer';
  coinsWrap.title = 'Abrir tienda';
  coinsWrap.innerHTML = `
    <span class="game-nav__score-label">🪙 MONEDAS</span>
    <span class="game-nav__score-value" id="nav-coins-value" style="color:#c8960a">0</span>
  `;
  coinsWrap.addEventListener('click', openShop);

  const shopBtn = document.createElement('button');
  shopBtn.className = 'game-nav__panel-toggle';
  shopBtn.style.display = 'block';
  shopBtn.title = 'Tienda';
  shopBtn.textContent = '🛒 TIENDA';
  shopBtn.addEventListener('click', openShop);

  const actions = nav.querySelector('.game-nav__actions');
  nav.insertBefore(coinsWrap, actions);
  actions.insertBefore(shopBtn, actions.firstChild);
}

/* ─── 18. INICIALIZACIÓN ────────────────────────────────── */
(function patchBootGame() {
  const _orig = bootGame;
  window.bootGame = function() {
    _orig.call(this);
    injectNavCoins();
    injectActiveEventsPanel();
    updateCoinsNav();
    setTimeout(() => {
      initShieldsLayer();
      listenForPendingCoins();
    }, 3000);
  };
})();

console.log('✅ Coins + Shield + Fixes v3 cargado');

/* ══════════════════════════════════════════════════════════
   GOAT WAR · PATCH FILE
   Pegar este contenido al FINAL de goat_war.js
   (después del console.log final)
   
   CAMBIOS:
   1. Animación bots = animación click manual con +3
   2. Ocultar MIS CLICKS del nav (ya está en MIS STATS)
   3. Tienda premium rediseñada
   ══════════════════════════════════════════════════════════ */

/* ─── PATCH 1: OCULTAR MIS CLICKS DEL NAV ─────────────── */
(function hideNavClicksScore() {
  // Ocultar el score de MIS CLICKS del nav — ya está en MIS STATS
  const style = document.createElement('style');
  style.id = 'patch-hide-nav-clicks';
  style.textContent = `
    /* Ocultar MIS CLICKS del nav — disponible en MIS STATS */
    .game-nav__score:not(#nav-coins-wrap) {
      display: none !important;
    }
    /* Darle más protagonismo al área derecha del nav */
    .game-nav__actions {
      gap: 8px;
    }
    /* Botón tienda más prominente */
    .game-nav__actions .game-nav__panel-toggle:first-child {
      background: linear-gradient(135deg, #c8960a, #e0a80c);
      border-color: #c8960a;
      color: #fff;
      font-size: 16px;
      padding: 6px 14px;
      border-radius: 8px;
      letter-spacing: 0.5px;
      font-family: var(--ff-ui);
      font-weight: 700;
      box-shadow: 0 2px 12px rgba(200,150,10,0.35);
      transition: all 0.2s ease;
    }
    .game-nav__actions .game-nav__panel-toggle:first-child:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 18px rgba(200,150,10,0.5);
    }
    /* Monedas en nav más visible */
    #nav-coins-wrap {
      background: linear-gradient(135deg, rgba(200,150,10,0.1), rgba(200,150,10,0.05));
      border: 1px solid rgba(200,150,10,0.3);
      border-radius: 8px;
      padding: 4px 10px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    #nav-coins-wrap:hover {
      background: linear-gradient(135deg, rgba(200,150,10,0.2), rgba(200,150,10,0.1));
      border-color: rgba(200,150,10,0.5);
    }
    #nav-coins-value {
      font-size: 20px !important;
    }
  `;
  document.head.appendChild(style);
  
  // Actualizar texto del botón tienda
  setTimeout(() => {
    const actions = document.querySelector('.game-nav__actions');
    if (actions) {
      const shopBtn = actions.querySelector('.game-nav__panel-toggle');
      if (shopBtn && shopBtn.textContent === '🛒') {
        shopBtn.textContent = '🛒 TIENDA';
        shopBtn.style.display = 'block';
      }
    }
  }, 2000);
})();


/* +3 pop idéntico a showScorePop pero con coordenadas absolutas */
function showBotScorePop(absX, absY, txt) {
  const el = document.createElement('div');
  el.className = 'score-pop';
  el.textContent = txt;
  // click-particles es fixed inset:0, por eso usa coordenadas absolutas de pantalla
  el.style.cssText = `left:${absX - 12}px;top:${absY - 22}px;color:${GS.team === 'messi' ? '#0077cc' : '#cc1133'};font-size:26px;`;
  document.getElementById('click-particles').appendChild(el);
  setTimeout(() => el.remove(), 650);
}

/* ─── PATCH 3: TIENDA PREMIUM ───────────────────────────── */
/* ══════════════════════════════════════════════════════════
   GOAT WAR · TIENDA PREMIUM v2
   Pegar este bloque al FINAL de goat_war.js
   (reemplaza completamente la tienda anterior)
   ══════════════════════════════════════════════════════════ */

(function injectShopV2CSS() {
  const old = document.getElementById('shop-v2-css');
  if (old) old.remove();

  const s = document.createElement('style');
  s.id = 'shop-v2-css';
  s.textContent = `
    /* ── Fuentes ── */
    @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700;800&family=Barlow:wght@400;500&display=swap');

    /* ── Variables ── */
    :root {
      --shop-bg:       #080c14;
      --shop-surface:  #0e1420;
      --shop-border:   rgba(255,255,255,0.07);
      --shop-gold:     #e8b50c;
      --shop-gold2:    #c8960a;
      --shop-text:     rgba(255,255,255,0.88);
      --shop-muted:    rgba(255,255,255,0.32);
      --shop-purple:   #7c3aed;
      --shop-blue:     #1a6fc4;
      --shop-red:      #c0152a;
      --shop-radius:   20px;
    }

    /* ── OVERLAY ── */
    #modal-shop-v2 {
      position: fixed;
      inset: 0;
      background: rgba(4, 7, 14, 0.88);
      backdrop-filter: blur(24px) saturate(1.4);
      -webkit-backdrop-filter: blur(24px) saturate(1.4);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9000;
      padding: 16px;
      animation: shopFadeIn 0.25s ease;
    }
    #modal-shop-v2[hidden] { display: none !important; }
    @keyframes shopFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }

    /* ── PANEL PRINCIPAL ── */
    .sv2-panel {
      position: relative;
      background: var(--shop-bg);
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: var(--shop-radius);
      width: 100%;
      max-width: 520px;
      max-height: 92vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow:
        0 0 0 1px rgba(232,181,12,0.06),
        0 40px 100px rgba(0,0,0,0.75),
        inset 0 1px 0 rgba(255,255,255,0.06);
      animation: shopPanelIn 0.38s cubic-bezier(0.34,1.4,0.64,1);
    }
    @keyframes shopPanelIn {
      from { opacity:0; transform: translateY(32px) scale(0.96); }
      to   { opacity:1; transform: translateY(0)    scale(1);    }
    }

    /* Línea dorada superior decorativa */
    .sv2-panel::before {
      content: '';
      position: absolute;
      top: 0; left: 20%; right: 20%;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--shop-gold), transparent);
      border-radius: 0 0 4px 4px;
    }

    /* ── BOTÓN CERRAR (fuera del panel, fixed) ── */
    .sv2-close {
      position: fixed;
      top: 18px; right: 18px;
      width: 38px; height: 38px;
      border-radius: 50%;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.15);
      color: rgba(255,255,255,0.7);
      font-size: 17px;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      z-index: 9999;
      transition: background 0.2s, color 0.2s, transform 0.25s;
      line-height: 1;
    }
    .sv2-close:hover {
      background: rgba(255,255,255,0.16);
      color: #fff;
      transform: rotate(90deg);
    }

    /* ── HEADER ── */
    .sv2-header {
      padding: 28px 28px 0;
      flex-shrink: 0;
      text-align: center;
      position: relative;
    }
    /* glow de fondo */
    .sv2-header::after {
      content: '';
      position: absolute;
      top: -10px; left: 50%; transform: translateX(-50%);
      width: 300px; height: 110px;
      background: radial-gradient(ellipse at center,
        rgba(232,181,12,0.13) 0%, transparent 70%);
      pointer-events: none;
    }
    .sv2-eyebrow {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 5px;
      text-transform: uppercase;
      color: var(--shop-gold2);
      opacity: 0.75;
      margin-bottom: 6px;
    }
    .sv2-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 52px;
      letter-spacing: 5px;
      color: #fff;
      line-height: 1;
      margin-bottom: 18px;
    }
    .sv2-title em {
      font-style: normal;
      background: linear-gradient(135deg, #ffd700 0%, #e8b50c 50%, #c8960a 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Pill de monedas */
    .sv2-coins-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 20px;
      background: rgba(232,181,12,0.08);
      border: 1px solid rgba(232,181,12,0.22);
      border-radius: 100px;
      margin-bottom: 20px;
      cursor: default;
    }
    .sv2-coins-pill__lbl {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: rgba(232,181,12,0.6);
    }
    .sv2-coins-pill__val {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 24px;
      color: var(--shop-gold);
      line-height: 1;
    }

    /* ── TABS ── */
    .sv2-tabs {
      display: flex;
      border-bottom: 1px solid var(--shop-border);
      padding: 0 28px;
      flex-shrink: 0;
    }
    .sv2-tab {
      flex: 1;
      padding: 11px 8px;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--shop-muted);
      cursor: pointer;
      transition: color 0.2s, border-color 0.2s;
    }
    .sv2-tab:hover { color: rgba(255,255,255,0.6); }
    .sv2-tab.active {
      color: var(--shop-gold);
      border-bottom-color: var(--shop-gold);
    }

    /* ── BODY ── */
    .sv2-body {
      flex: 1;
      overflow-y: auto;
      padding: 20px 24px 24px;
      scrollbar-width: thin;
      scrollbar-color: rgba(232,181,12,0.25) transparent;
    }
    .sv2-body::-webkit-scrollbar { width: 3px; }
    .sv2-body::-webkit-scrollbar-thumb {
      background: rgba(232,181,12,0.25);
      border-radius: 2px;
    }

    /* ── PANEL VISIBILITY ── */
    .sv2-panel-section { display: none; }
    .sv2-panel-section.active { display: block; }

    /* ── AVISO SIN PAÍS ── */
    .sv2-no-country {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      background: rgba(232,181,12,0.06);
      border: 1px solid rgba(232,181,12,0.18);
      border-radius: 10px;
      margin-bottom: 16px;
      font-family: 'Barlow', sans-serif;
      font-size: 11px;
      color: rgba(232,181,12,0.65);
    }

    /* ── SECCIÓN LABEL ── */
    .sv2-section-lbl {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: rgba(255,255,255,0.22);
      margin-bottom: 10px;
      padding-left: 2px;
    }

    /* ── ITEMS DE VENTAJAS ── */
    .sv2-items { display: flex; flex-direction: column; gap: 9px; margin-bottom: 8px; }

    .sv2-item {
      display: grid;
      grid-template-columns: 48px 1fr auto;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      background: var(--shop-surface);
      border: 1px solid var(--shop-border);
      border-radius: 14px;
      transition: border-color 0.2s, background 0.2s, transform 0.18s;
      position: relative;
      overflow: hidden;
    }
    .sv2-item::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, rgba(255,255,255,0.025) 0%, transparent 55%);
      pointer-events: none;
    }
    .sv2-item:hover {
      border-color: rgba(255,255,255,0.13);
      background: rgba(255,255,255,0.04);
      transform: translateX(3px);
    }
    .sv2-item.featured {
      border-color: rgba(232,181,12,0.22);
      background: rgba(232,181,12,0.04);
    }

    /* Icono del item */
    .sv2-item__ico {
      width: 48px; height: 48px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      font-size: 22px;
      flex-shrink: 0;
    }
    .sv2-item__ico--purple { background: rgba(124,58,237,0.18); border: 1px solid rgba(124,58,237,0.28); }
    .sv2-item__ico--gold   { background: rgba(200,150,10,0.18); border: 1px solid rgba(200,150,10,0.28); }
    .sv2-item__ico--blue   { background: rgba(26,111,196,0.18); border: 1px solid rgba(26,111,196,0.28); }
    .sv2-item__ico--red    { background: rgba(192,21,42,0.15);  border: 1px solid rgba(192,21,42,0.25); }

    /* Texto del item */
    .sv2-item__name {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.3px;
      color: var(--shop-text);
      margin-bottom: 3px;
    }
    .sv2-item__desc {
      font-family: 'Barlow', sans-serif;
      font-size: 10.5px;
      color: rgba(255,255,255,0.32);
      line-height: 1.4;
    }

    /* Lado derecho: precio + botón */
    .sv2-item__right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 7px;
      flex-shrink: 0;
    }
    .sv2-item__price {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 22px;
      color: var(--shop-gold);
      line-height: 1;
      display: flex;
      align-items: center;
      gap: 3px;
      white-space: nowrap;
    }
    .sv2-item__price small { font-size: 13px; opacity: 0.7; }

    /* Botón comprar */
    .sv2-buy-btn {
      padding: 7px 16px;
      border-radius: 8px;
      border: none;
      background: linear-gradient(135deg, #c8960a, #e8b50c);
      color: #080c14;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.18s ease;
      box-shadow: 0 3px 12px rgba(200,150,10,0.28);
      white-space: nowrap;
    }
    .sv2-buy-btn:hover:not(.sv2-buy-btn--disabled) {
      transform: translateY(-1px);
      box-shadow: 0 5px 20px rgba(200,150,10,0.45);
      background: linear-gradient(135deg, #e8b50c, #ffd700);
    }
    .sv2-buy-btn:active:not(.sv2-buy-btn--disabled) { transform: translateY(0); }
    .sv2-buy-btn--disabled {
  opacity: 0.28;
  cursor: not-allowed;
}
    .sv2-buy-btn--active {
      background: linear-gradient(135deg, #5b21b6, #7c3aed);
      color: #fff;
      box-shadow: 0 3px 12px rgba(124,58,237,0.35);
    }

    /* ── CARDS DE MONEDAS ── */
    .sv2-coins-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }

    .sv2-coin-card {
      background: var(--shop-surface);
      border: 1px solid var(--shop-border);
      border-radius: 14px;
      padding: 20px 10px 16px;
      text-align: center;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: border-color 0.22s, transform 0.22s, box-shadow 0.22s;
    }
    .sv2-coin-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
    }
    .sv2-coin-card:hover {
      border-color: rgba(232,181,12,0.35);
      transform: translateY(-3px);
      box-shadow: 0 10px 35px rgba(0,0,0,0.4);
    }
    .sv2-coin-card--feat {
      border-color: rgba(232,181,12,0.3);
      background: rgba(232,181,12,0.06);
    }

    /* Badge "POPULAR" — ya no tapa el precio */
    .sv2-coin-card__badge {
      display: inline-block;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #c8960a, #e8b50c);
      color: #080c14;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 8px;
      font-weight: 800;
      letter-spacing: 2px;
      padding: 3px 9px;
      border-radius: 4px;
      text-transform: uppercase;
    }
    /* Espacio reservado si no hay badge para alinear */
    .sv2-coin-card__badge-placeholder {
      display: inline-block;
      height: 18px; /* misma altura que el badge */
      margin-bottom: 10px;
    }

    .sv2-coin-card__icon { font-size: 26px; display: block; margin-bottom: 8px; filter: drop-shadow(0 4px 10px rgba(232,181,12,0.35)); }
    .sv2-coin-card__amount {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 30px;
      color: var(--shop-gold);
      line-height: 1;
      margin-bottom: 3px;
    }
    .sv2-coin-card__bonus {
      font-family: 'Barlow', sans-serif;
      font-size: 9.5px;
      color: rgba(232,181,12,0.5);
      margin-bottom: 12px;
      min-height: 14px;
    }
    .sv2-coin-card__price {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 13px;
      font-weight: 700;
      color: rgba(255,255,255,0.45);
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.07);
      padding: 5px 8px;
      border-radius: 6px;
      transition: all 0.2s;
      display: block;
    }
    .sv2-coin-card:hover .sv2-coin-card__price {
      background: rgba(232,181,12,0.15);
      color: var(--shop-gold);
      border-color: rgba(232,181,12,0.3);
    }

    /* Info pago */
    .sv2-pay-info {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 14px;
      background: rgba(255,255,255,0.025);
      border: 1px solid var(--shop-border);
      border-radius: 10px;
      margin-top: 6px;
    }
    .sv2-pay-info span:first-child { font-size: 15px; opacity: 0.45; }
    .sv2-pay-info__txt {
      font-family: 'Barlow', sans-serif;
      font-size: 10.5px;
      color: rgba(255,255,255,0.28);
      line-height: 1.45;
    }

    /* ── DISCLAIMER ── */
    .sv2-disclaimer {
      flex-shrink: 0;
      text-align: center;
      padding: 10px 24px 18px;
      font-family: 'Barlow', sans-serif;
      font-size: 9.5px;
      color: rgba(255,255,255,0.15);
      letter-spacing: 0.4px;
      border-top: 1px solid var(--shop-border);
    }

    /* ── RESPONSIVE ── */
    @media (max-width: 560px) {
      #modal-shop-v2 { padding: 0; align-items: flex-end; }
      .sv2-panel {
        border-radius: 20px 20px 0 0;
        max-width: 100%;
        max-height: 88vh;
        border-bottom: none;
      }
      .sv2-panel::before { display: none; }
      .sv2-header { padding: 22px 20px 0; }
      .sv2-title { font-size: 40px; }
      .sv2-tabs { padding: 0 20px; }
      .sv2-body { padding: 16px 16px 20px; }
      .sv2-coins-grid { gap: 7px; }
      .sv2-coin-card { padding: 14px 6px 12px; }
      .sv2-coin-card__amount { font-size: 24px; }
      .sv2-close { top: 12px; right: 12px; }
      .sv2-item { grid-template-columns: 42px 1fr auto; gap: 10px; padding: 12px 12px; }
      .sv2-item__ico { width: 42px; height: 42px; font-size: 19px; border-radius: 10px; }
      .sv2-disclaimer { padding: 10px 16px 16px; }
    }
  `;
  document.head.appendChild(s);
})();

/* ── Función principal de la tienda ─────────────────────── */
window.openShop = function openShopV2() {
  // Limpiar modal anterior si existía
  ['modal-shop', 'modal-shop-v2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });

  const hasPais = !!GS.selectedId;
  const hasAuto = !!GS.autoClicks[GS.selectedId];

const noPaisHTML = hasPais ? '' : `
    <div class="sv2-no-country">
      <span>⚠️</span>
      <span>Toca un país en el mapa primero — las ventajas se activan sobre el país seleccionado</span>
    </div>`;

  /* Helper: genera badge o placeholder para alinear cards */
  function badgeOrSpace(show, label) {
    return show
      ? `<span class="sv2-coin-card__badge">${label}</span>`
      : `<span class="sv2-coin-card__badge-placeholder"></span>`;
  }

  const overlay = document.createElement('div');
  overlay.id = 'modal-shop-v2';

  overlay.innerHTML = `
    <!-- Botón cerrar fuera del panel para no ser cortado por overflow:hidden -->
    <button class="sv2-close" id="sv2-close-btn" aria-label="Cerrar tienda">✕</button>

    <div class="sv2-panel">
      <!-- HEADER -->
      <div class="sv2-header">
        <div class="sv2-eyebrow">Arsenal de Guerra</div>
        <div class="sv2-title">TIENDA <em>GOA</em>T</div>
        <div class="sv2-coins-pill">
          <span>🪙</span>
          <span class="sv2-coins-pill__lbl">Mis monedas</span>
          <span class="sv2-coins-pill__val" id="sv2-coins-val">${fmtN(GS.coins)}</span>
        </div>
      </div>

      <!-- TABS -->
      <div class="sv2-tabs">
        <button class="sv2-tab active" data-tab="ventajas">⚡ Ventajas</button>
        <button class="sv2-tab" data-tab="monedas">🪙 Monedas</button>
      </div>

      <!-- BODY -->
      <div class="sv2-body">

        <!-- PANEL VENTAJAS -->
        <div class="sv2-panel-section active" id="sv2-sec-ventajas">
          ${noPaisHTML}
          <div class="sv2-section-lbl">Potencia tu ataque</div>
          <div class="sv2-items">

            <div class="sv2-item">
              <div class="sv2-item__ico sv2-item__ico--purple">🤖</div>
              <div>
                <div class="sv2-item__name">Auto-clicks x3</div>
                <div class="sv2-item__desc">3 clicks automáticos por segundo · 5 minutos</div>
              </div>
              <div class="sv2-item__right">
                <div class="sv2-item__price"><small>🪙</small>300</div>
                <button id="sv2-btn-auto"
                  class="sv2-buy-btn ${!hasPais || hasAuto ? 'sv2-buy-btn--disabled' : ''} ${hasAuto ? 'sv2-buy-btn--active' : ''}"
                  onclick="if(!GS.selectedId){showToast('🗺️ Selecciona un país en el mapa primero','info');return;} activateAutoClicks(); sv2RefreshCoins(); sv2RefreshButtons()">
                  ${hasAuto ? '⚡ ACTIVO' : 'COMPRAR'}
                </button>
              </div>
            </div>

            <div class="sv2-item">
              <div class="sv2-item__ico sv2-item__ico--gold">🎯</div>
              <div>
                <div class="sv2-item__name">Foco Extendido</div>
                <div class="sv2-item__desc">x2 influencia por click · 30 minutos activo</div>
              </div>
              <div class="sv2-item__right">
                <div class="sv2-item__price"><small>🪙</small>200</div>
                <button id="sv2-btn-focus"
                  class="sv2-buy-btn ${!hasPais ? 'sv2-buy-btn--disabled' : ''}"
                  onclick="if(!GS.selectedId){showToast('🗺️ Selecciona un país en el mapa primero','info');return;} activateExtendedFocus(); sv2RefreshCoins(); sv2RefreshButtons()">
                  COMPRAR
                </button>
              </div>
            </div>

            <div class="sv2-item">
              <div class="sv2-item__ico sv2-item__ico--blue">🛡️</div>
              <div>
                <div class="sv2-item__name">Escudo Parcial</div>
                <div class="sv2-item__desc">Rivales hacen 50% daño · 30 min · visible en mapa</div>
              </div>
              <div class="sv2-item__right">
                <div class="sv2-item__price"><small>🪙</small>500</div>
                <button id="sv2-btn-shield"
                  class="sv2-buy-btn ${!hasPais ? 'sv2-buy-btn--disabled' : ''}"
                  onclick="if(!GS.selectedId){showToast('🗺️ Selecciona un país en el mapa primero','info');return;} activateShield(); sv2RefreshCoins(); sv2RefreshButtons()">
                  COMPRAR
                </button>
              </div>
            </div>

            <div class="sv2-item">
              <div class="sv2-item__ico sv2-item__ico--red">✈️</div>
              <div>
                <div class="sv2-item__name">Airstrike Inmediato</div>
                <div class="sv2-item__desc">+100 clicks instantáneos + animación completa (+140 total)</div>
              </div>
              <div class="sv2-item__right">
                <div class="sv2-item__price"><small>🪙</small>150</div>
                <button id="sv2-btn-airstrike"
                  class="sv2-buy-btn ${!hasPais ? 'sv2-buy-btn--disabled' : ''}"
                  onclick="if(!GS.selectedId){showToast('🗺️ Selecciona un país en el mapa primero','info');return;} activateAirstrikeReset(); sv2RefreshCoins(); sv2RefreshButtons()">
                  COMPRAR
                </button>
              </div>
            </div>

          </div>
        </div>

        <!-- PANEL MONEDAS -->
        <div class="sv2-panel-section" id="sv2-sec-monedas">
          <div class="sv2-section-lbl">Elige tu pack</div>
          <div class="sv2-coins-grid">

            <div class="sv2-coin-card" onclick="openPayment(500, 990)">
              ${badgeOrSpace(false, '')}
              <span class="sv2-coin-card__icon">🪙</span>
              <div class="sv2-coin-card__amount">500</div>
              <div class="sv2-coin-card__bonus">monedas</div>
              <span class="sv2-coin-card__price">$990</span>
            </div>

            <div class="sv2-coin-card sv2-coin-card--feat" onclick="openPayment(1500, 2490)">
              ${badgeOrSpace(true, '+ POPULAR')}
              <span class="sv2-coin-card__icon">🪙</span>
              <div class="sv2-coin-card__amount">1.500</div>
              <div class="sv2-coin-card__bonus">+20% gratis</div>
              <span class="sv2-coin-card__price">$2.490</span>
            </div>

            <div class="sv2-coin-card" onclick="openPayment(4000, 4990)">
              ${badgeOrSpace(false, '')}
              <span class="sv2-coin-card__icon">🪙</span>
              <div class="sv2-coin-card__amount">4.000</div>
              <div class="sv2-coin-card__bonus">+33% gratis</div>
              <span class="sv2-coin-card__price">$4.990</span>
            </div>

          </div>

          <div class="sv2-pay-info">
            <span>💳</span>
            <span class="sv2-pay-info__txt">Pagos seguros con MercadoPago · WebPay · débito y crédito chileno</span>
          </div>
        </div>

      </div><!-- /sv2-body -->

      <div class="sv2-disclaimer">Las ventajas son cosméticas y de gameplay · No pay-to-win extremo</div>
    </div><!-- /sv2-panel -->
  `;

  document.body.appendChild(overlay);

/* Mensaje + sonido cuando no hay país seleccionado */
overlay.querySelectorAll('.sv2-buy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!GS.selectedId && btn.classList.contains('sv2-buy-btn--disabled')) {
      if (window.SFX) SFX.play('error');
      
      // Mostrar mensaje DENTRO de la tienda
      let msgEl = document.getElementById('sv2-no-country-msg');
      if (!msgEl) {
        msgEl = document.createElement('div');
        msgEl.id = 'sv2-no-country-msg';
        msgEl.style.cssText = `
          position: sticky;
          bottom: 0;
          left: 0; right: 0;
          background: rgba(220, 50, 50, 0.95);
          color: #fff;
          font-family: 'Barlow', sans-serif;
          font-size: 13px;
          font-weight: 600;
          padding: 12px 18px;
          text-align: center;
          border-radius: 0 0 12px 12px;
          animation: shopFadeIn 0.2s ease;
          z-index: 10;
        `;
        document.querySelector('.sv2-panel')?.appendChild(msgEl);
      }
      msgEl.textContent = '🗺️ Primero toca un país en el mapa para activar ventajas';
      clearTimeout(msgEl._timer);
      msgEl._timer = setTimeout(() => msgEl.remove(), 3000);
    }
  }, true);
});
  function closeShop() { overlay.setAttribute('hidden', ''); }
  document.getElementById('sv2-close-btn').addEventListener('click', closeShop);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeShop(); });

  /* Tabs */
  overlay.querySelectorAll('.sv2-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      overlay.querySelectorAll('.sv2-tab').forEach(t => t.classList.remove('active'));
      overlay.querySelectorAll('.sv2-panel-section').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const sec = document.getElementById('sv2-sec-' + tab.dataset.tab);
      if (sec) sec.classList.add('active');
    });
  });
};

/* ── Helpers globales para refrescar la tienda ─────────── */
window.sv2RefreshCoins = function() {
  const el = document.getElementById('sv2-coins-val');
  if (el) el.textContent = fmtN(GS.coins);
  // También actualizar nav
  const nav = document.getElementById('nav-coins-value');
  if (nav) nav.textContent = fmtN(GS.coins);
};

window.sv2RefreshButtons = function() {
  const hasPais = !!GS.selectedId;
  const hasAuto = !!GS.autoClicks[GS.selectedId];

  const map = {
    'sv2-btn-auto':      { disabled: !hasPais || hasAuto, active: hasAuto, activeText: '⚡ ACTIVO', defaultText: 'COMPRAR' },
    'sv2-btn-focus':     { disabled: !hasPais },
    'sv2-btn-shield':    { disabled: !hasPais },
    'sv2-btn-airstrike': { disabled: !hasPais },
  };

  Object.entries(map).forEach(([id, cfg]) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('sv2-buy-btn--disabled', cfg.disabled);
    if (cfg.active !== undefined) {
      btn.classList.toggle('sv2-buy-btn--active', cfg.active);
      btn.textContent = cfg.active ? cfg.activeText : cfg.defaultText;
    }
  });
};

/* ── Parchear updateShopCoins y updateShopButtons ────── */
window.updateShopCoins   = window.sv2RefreshCoins;
window.updateShopButtons = window.sv2RefreshButtons;

/* ── Actualizar botones periódicamente ─────────────────── */
setInterval(window.sv2RefreshButtons, 800);

console.log('✅ Tienda Premium v2 — X fix + cards alineadas + look pro');

/* ══════════════════════════════════════════════════════════
   GOAT WAR · SOUND MODULE v2 — Howler.js + sonidos reales
   ══════════════════════════════════════════════════════════ */

// Cargar Howler.js dinámicamente
(function loadHowler() {
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.4/howler.min.js';
  s.onload = () => initSounds();
  document.head.appendChild(s);
})();

function initSounds() {
window.SFX = {
  click:             new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], volume: 0.3, html5: true }),
  logro:             new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2067/2067-preview.mp3'],  volume: 0.6, html5: true }),
  conquest:          new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3'], volume: 0.7, html5: true }),
  war:               new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2658/2658-preview.mp3'], volume: 0.5, html5: true }),
  selectTeamMessi:   new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/1362/1362-preview.mp3'], volume: 0.6, html5: true }),
  selectTeamRonaldo: new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/1362/1362-preview.mp3'], volume: 0.6, html5: true }),
  focus:             new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3'], volume: 0.4, html5: true }),
  purchase:          new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2006/2006-preview.mp3'], volume: 0.5, html5: true }),
  error:             new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2955/2955-preview.mp3'], volume: 0.4, html5: true }),
  coins:             new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2003/2003-preview.mp3'], volume: 0.4, html5: true }),
  defend:            new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2726/2726-preview.mp3'], volume: 0.5, html5: true }),
  streak:            new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/270/270-preview.mp3'],  volume: 0.4, html5: true }),
  autoClick:         new Howl({ src: ['https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3'], volume: 0.15, rate: 1.8, html5: true }),
  bgMusic:           new Howl({ src: ['sonidos/musica-juego.mp3'], volume: 0.5, loop: true, html5: true }),
  play(name) { try { if (this[name]) this[name].play(); } catch(e) {} }
};

  // ── Conectar sonidos a eventos ──────────────────────

  // Selección de bando
  const _origSelectTeam = window.selectTeam;
  window.selectTeam = function(team) {
    SFX.play(team === 'messi' ? 'selectTeamMessi' : 'selectTeamRonaldo');
    return _origSelectTeam.call(this, team);
  };

  // Click manual en país
  const _origApplyClick = window.applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    if (cx !== null) SFX.play('click');
    const result = _origApplyClick.call(this, cx, cy, countryId, multi);
    // Streak cada 10
    if (cx !== null && GS.streak % 10 === 0 && GS.streak > 0) SFX.play('streak');
    return result;
  };

  // Logro desbloqueado
  const _origCheckLogros = window.checkLogros;
  window.checkLogros = function() {
    const before = new Set(logrosDesbloqueados);
    _origCheckLogros.call(this);
    logrosDesbloqueados.forEach(id => {
      if (!before.has(id)) SFX.play('logro');
    });
  };

  // Conquista de país
  const _origConquest = window.showConquestModal;
  window.showConquestModal = function(id) {
    SFX.play('conquest');
    return _origConquest.call(this, id);
  };

  // Modal de guerra
  const _origWar = window.showWarModal;
  window.showWarModal = function(id) {
    SFX.play('war');
    return _origWar.call(this, id);
  };

  // Foco
  const _origFocus = window.setFocus;
  window.setFocus = function(id) {
    SFX.play('focus');
    return _origFocus.call(this, id);
  };

  // Defensa
  document.getElementById('war-defend-btn').addEventListener('click',
    () => SFX.play('defend'), { capture: true });

  // Compras
  ['activateAutoClicks','activateExtendedFocus','activateShield','activateAirstrikeReset']
    .forEach(fn => {
      const _orig = window[fn];
      if (!_orig) return;
      window[fn] = function() {
        SFX.play('purchase');
        return _orig.apply(this, arguments);
      };
    });

  // Monedas
  const _origAddCoins = window.addCoins;
  window.addCoins = function(amount, reason) {
    SFX.play('coins');
    return _origAddCoins.call(this, amount, reason);
  };

  // Error sin monedas
  const _origSpend = window.spendCoins;
  window.spendCoins = function(amount) {
    const ok = _origSpend.call(this, amount);
    if (!ok) SFX.play('error');
    return ok;
  };

// Música de fondo solo arranca cuando entra al juego
document.addEventListener('click', () => {
  const enJuego = document.getElementById('screen-game').classList.contains('screen--active');
  if (SFX.bgMusic && !SFX.bgMusic.playing() && enJuego) {
    SFX.bgMusic.play();
  }
}, { once: false }); // once:false para que siga intentando hasta que esté en el juego

// ── Música de la pantalla Welcome ──────────────────────
window.SFX.welcomeMusic = new Howl({
  src: ['https://assets.mixkit.co/active_storage/sfx/684/684-preview.mp3'],
  volume: 0.5,
  loop: true,
  html5: true,
});

// Arrancar cuando el usuario interactúa por primera vez (requerido por browsers)
document.addEventListener('click', () => {
  const welcome = document.getElementById('screen-welcome');
  if (welcome && (welcome.classList.contains('screen--active') || welcome.style.display === 'flex')) {
    if (!SFX.welcomeMusic.playing()) SFX.welcomeMusic.play();
  }
}, { once: true });

// Detener la música welcome cuando se entra al juego
const _origBootGame = window.bootGame;
window.bootGame = function() {
  if (SFX.welcomeMusic && SFX.welcomeMusic.playing()) {
    SFX.welcomeMusic.fade(0.5, 0, 600);
    setTimeout(() => SFX.welcomeMusic.stop(), 650);
  }
  const result = _origBootGame.apply(this, arguments);
  setTimeout(() => {
    if (SFX.bgMusic && !SFX.bgMusic.playing()) {
      SFX.bgMusic.play();
    }
  }, 700);
  return result;
};

// Sonido al entrar a la pantalla de bienvenida
const _origShowScreen = window.showScreen;
window.showScreen = function(id) {
  _origShowScreen.call(this, id);
  if (id === 'screen-welcome') {
    SFX.play('selectTeamMessi');
  }
};
  console.log('✅ Sound module v2 (Howler) cargado');
}


/* ══════════════════════════════════════════════════════════
   GOAT WAR · CAMBIO DE EQUIPO
   Pegar este bloque al FINAL de goat_war.js
   ══════════════════════════════════════════════════════════ */

(function initTeamSwitch() {

  /* ── CSS del modal de cambio ────────────────────────────── */
  const css = document.createElement('style');
  css.textContent = `
    #modal-team-switch {
      position: fixed;
      inset: 0;
      background: rgba(4, 7, 14, 0.90);
      backdrop-filter: blur(20px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9500;
      padding: 20px;
      animation: tsFadeIn 0.22s ease;
    }
    #modal-team-switch[hidden] { display: none !important; }
    @keyframes tsFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    .ts-panel {
      background: #080c14;
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 20px;
      padding: 36px 32px 28px;
      max-width: 380px;
      width: 100%;
      text-align: center;
      box-shadow: 0 40px 80px rgba(0,0,0,0.7);
      animation: tsPanelIn 0.35s cubic-bezier(0.34,1.4,0.64,1);
      position: relative;
    }
    @keyframes tsPanelIn {
      from { opacity:0; transform: scale(0.9) translateY(20px); }
      to   { opacity:1; transform: scale(1)   translateY(0);    }
    }
    .ts-panel::before {
      content: '';
      position: absolute;
      top: 0; left: 20%; right: 20%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #e8b50c, transparent);
      border-radius: 0 0 4px 4px;
    }
    .ts-icon  { font-size: 48px; margin-bottom: 10px; display: block; }
    .ts-title {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 34px;
      letter-spacing: 3px;
      color: #fff;
      margin-bottom: 6px;
    }
    .ts-desc {
      font-family: 'Barlow', sans-serif;
      font-size: 13px;
      color: rgba(255,255,255,0.45);
      margin-bottom: 24px;
      line-height: 1.5;
    }
    .ts-desc strong { color: #e8b50c; }
    .ts-teams {
      display: flex;
      gap: 12px;
      margin-bottom: 20px;
    }
    .ts-team-btn {
      flex: 1;
      padding: 18px 10px;
      border-radius: 14px;
      border: 2px solid rgba(255,255,255,0.08);
      background: rgba(255,255,255,0.03);
      cursor: pointer;
      transition: all 0.22s ease;
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 13px;
      letter-spacing: 1px;
      color: rgba(255,255,255,0.6);
    }
    .ts-team-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    }
    .ts-team-btn--messi:hover  { border-color: #2288dd; color: #fff; background: rgba(34,136,221,0.1); }
    .ts-team-btn--ronaldo:hover { border-color: #cc1133; color: #fff; background: rgba(204,17,51,0.1); }
    .ts-team-btn--current {
      opacity: 0.3;
      cursor: not-allowed;
      pointer-events: none;
    }
    .ts-team-btn__flag  { font-size: 32px; display: block; margin-bottom: 8px; }
    .ts-team-btn__name  { display: block; font-size: 15px; margin-bottom: 3px; }
    .ts-team-btn__label { display: block; font-size: 10px; opacity: 0.5; font-weight: 400; }
    .ts-cancel {
      background: none;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      color: rgba(255,255,255,0.35);
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 12px;
      letter-spacing: 1px;
      padding: 8px 20px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .ts-cancel:hover { color: rgba(255,255,255,0.6); border-color: rgba(255,255,255,0.2); }
    .ts-coins-warn {
      font-family: 'Bebas Neue', sans-serif;
      font-size: 18px;
      color: #e8b50c;
      margin-bottom: 20px;
    }
  `;
  document.head.appendChild(css);

  /* ── Función principal ──────────────────────────────────── */
  window.openTeamSwitch = function() {
    if (document.getElementById('modal-team-switch')) return;

    const overlay = document.createElement('div');
    overlay.id = 'modal-team-switch';

    const currentIsMessi = GS.team === 'messi';

    overlay.innerHTML = `
      <div class="ts-panel">
        <span class="ts-icon">⚽</span>
        <div class="ts-title">CAMBIAR BANDO</div>
        <div class="ts-desc">
          Elige tu nuevo equipo.<br>
          Costo: <strong>🪙 100 monedas</strong>
        </div>
        <div class="ts-coins-warn">Tienes: 🪙 ${fmtN(GS.coins)}</div>
        <div class="ts-teams">
          <button class="ts-team-btn ts-team-btn--messi ${currentIsMessi ? 'ts-team-btn--current' : ''}"
                  id="ts-btn-messi">
            <span class="ts-team-btn__flag">🇦🇷</span>
            <span class="ts-team-btn__name">EL NÚMERO 10</span>
            <span class="ts-team-btn__label">${currentIsMessi ? '— tu equipo actual —' : 'La Leyenda Argentina'}</span>
          </button>
          <button class="ts-team-btn ts-team-btn--ronaldo ${!currentIsMessi ? 'ts-team-btn--current' : ''}"
                  id="ts-btn-ronaldo">
            <span class="ts-team-btn__flag">🇵🇹</span>
            <span class="ts-team-btn__name">EL MÍTICO 7</span>
            <span class="ts-team-btn__label">${!currentIsMessi ? '— tu equipo actual —' : 'La Leyenda Europea'}</span>
          </button>
        </div>
        <button class="ts-cancel" id="ts-cancel-btn">Cancelar</button>
      </div>
    `;

    document.body.appendChild(overlay);

    function close() { overlay.remove(); }

    document.getElementById('ts-cancel-btn').addEventListener('click', close);
    overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

    function switchTo(newTeam) {
      if (newTeam === GS.team) { close(); return; }
      if (!spendCoins(100)) { close(); return; }

      GS.team = newTeam;

      // Actualizar nav
      document.getElementById('nav-avatar').textContent = newTeam === 'messi' ? '🔵' : '🔴';
      const badge = document.getElementById('nav-team-badge');
      badge.textContent = newTeam === 'messi' ? '🇦🇷 EL 10' : '🇵🇹 EL 7';
      badge.className = `game-nav__team-badge game-nav__team-badge--${newTeam === 'messi' ? 'diez' : 'siete'}`;
      document.getElementById('mobile-click-btn').style.borderColor =
        newTeam === 'messi' ? 'var(--diez)' : 'var(--siete)';

      // Guardar en Firebase
      if (FB && GS.uid) {
        const { db, ref, update } = FB;
        update(ref(db, `users/${GS.uid}`), {
          team:  newTeam,
          coins: GS.coins,
        }).catch(() => {});
      }

      const nombre = newTeam === 'messi' ? '🇦🇷 El Número 10' : '🇵🇹 El Mítico 7';
      showToast(`⚽ ¡Cambiaste al bando ${nombre}!`, 'gold');
      addFeed(newTeam, `🔄 ${GS.username} cambió de bando a ${nombre}`);

      // Actualizar monos si el módulo mascot está activo
      if (typeof setVideoSources === 'function') {
        setVideoSources(newTeam);
      }

      close();
    }

    document.getElementById('ts-btn-messi').addEventListener('click',   () => switchTo('messi'));
    document.getElementById('ts-btn-ronaldo').addEventListener('click', () => switchTo('ronaldo'));
  };

  /* ── Agregar botón en la tienda (ventajas) ──────────────── */
  const _origOpenShop = window.openShop;
  window.openShop = function() {
    _origOpenShop.apply(this, arguments);

    // Esperar a que el DOM de la tienda esté listo
    setTimeout(() => {
      const itemsEl = document.querySelector('#sv2-sec-ventajas .sv2-items');
      if (!itemsEl || document.getElementById('sv2-item-teamswitch')) return;

      const item = document.createElement('div');
      item.className = 'sv2-item';
      item.id = 'sv2-item-teamswitch';
      item.innerHTML = `
        <div class="sv2-item__ico" style="background:rgba(232,181,12,0.15);border:1px solid rgba(232,181,12,0.3);font-size:22px;width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;">🔄</div>
        <div>
          <div class="sv2-item__name">Cambiar de Bando</div>
          <div class="sv2-item__desc">Únete al equipo rival · instantáneo</div>
        </div>
        <div class="sv2-item__right">
          <div class="sv2-item__price"><small>🪙</small>100</div>
          <button class="sv2-buy-btn" onclick="openTeamSwitch()">CAMBIAR</button>
        </div>
      `;
      itemsEl.appendChild(item);
    }, 80);
  };

  console.log('✅ Team Switch cargado');

})();

/* ── RANKING TOGGLE ── */
(function initRankingToggle() {
  const btn  = document.getElementById('btn-ranking-toggle');
  const body = document.getElementById('ranking-body');
  const chev = document.getElementById('ranking-chevron');
  if (!btn || !body) return;

  btn.addEventListener('click', () => {
    const isOpen = body.classList.contains('open');
    body.classList.toggle('open', !isOpen);
    chev.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
})();

/* ══════════════════════════════════════════════════════════
   GOAT WAR · CHAT EN VIVO v2 — CORREGIDO
   ══════════════════════════════════════════════════════════ */

(function initLiveChat() {

  /* ─── FILTRO DE PALABRAS ─────────────────────────────── */
  const BAD_WORDS = [
    'puta','puto','mierda','culo','verga','coño','polla','hdp',
    'joder','cabrón','cabron','pendejo','hijo de puta',
    'fuck','shit','bitch','cunt','ass',
    'marica','maricón','maricon','concha','chinga','chingada',
    'boludo','pelotudo','forro','idiota','imbecil','imbécil',
    'estupido','estúpido','retrasado','subnormal',
  ];

  function filterText(raw) {
    let txt = raw;
    BAD_WORDS.forEach(w => {
      txt = txt.replace(new RegExp(w, 'gi'), '·'.repeat(w.length));
    });
    return txt;
  }

  /* ─── EMOJIS RÁPIDOS ─────────────────────────────────── */
  const QUICK_EMOJIS = [
    '🇦🇷','🇵🇹','🔵','🔴','⚽','🏆','🔥','💪','😤','😂','👑','🐐','⚔️','🛡️','🌍','✨'
  ];

  function injectEmojiButtons() {
    const wrap = document.getElementById('chat-flags');
    if (!wrap) return;

    [{ iso:'ar', team:'messi' }, { iso:'pt', team:'ronaldo' }].forEach(({ iso, team }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-flag-btn';
      btn.innerHTML = `<img src="${flagUrl(iso)}" style="width:18px;height:18px;border-radius:50%" />`;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const li = document.createElement('li');
        li.className = 'chat-item chat-item--me';
        li.innerHTML = `<span class="chat-item__text chat-item__text--me"><img src="${flagUrl(iso)}" style="width:18px;height:18px;border-radius:50%;vertical-align:middle" /></span>`;
        const list = document.getElementById('chat-list');
        list.appendChild(li);
        list.scrollTop = list.scrollHeight;
      });
      wrap.appendChild(btn);
    });

    QUICK_EMOJIS.forEach(emoji => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chat-flag-btn';
      btn.textContent = emoji;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const inp = document.getElementById('chat-input');
        if (!inp) return;
        if (inp.value.length < 78) inp.value += emoji;
        inp.focus();
      });
      wrap.appendChild(btn);
    });
  }

  /* ─── RENDER DE UN MENSAJE ───────────────────────────── */
  function escapeHTML(str) {
    return String(str)
      .replace(/&/g,'&amp;')
      .replace(/</g,'&lt;')
      .replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;');
  }

  function renderMsg(msg) {
    const list = document.getElementById('chat-list');
    if (!list) return;

    const isMe = msg.uid && msg.uid === GS.uid;
    const icon = msg.team === 'messi' ? '🔵' : msg.team === 'ronaldo' ? '🔴' : '⚙️';
    const type = msg.isBot ? 'chat-item--bot' : (msg.team || 'system');

    const li = document.createElement('li');
    li.className = `chat-item chat-item--${type}${isMe ? ' chat-item--me' : ''}`;
    li.innerHTML = isMe
      ? `<span class="chat-item__text chat-item__text--me">${escapeHTML(msg.text)}</span>`
      : `<span class="chat-item__author">${icon} ${escapeHTML(msg.username)}</span>
         <span class="chat-item__text">${escapeHTML(msg.text)}</span>`;

    list.appendChild(li);
    while (list.children.length > 50) list.removeChild(list.firstChild);
    list.scrollTop = list.scrollHeight;
  }

  /* ─── ENVIAR MENSAJE ─────────────────────────────────── */
  let _lastSend = 0;

  function sendMsg() {
    const inp = document.getElementById('chat-input');
    if (!inp) return;

    const raw = inp.value.trim();
    if (!raw) return;

    // ✅ FIX: leer username y team en el momento exacto del envío
    const username = GS.username || '';
    const team     = GS.team     || '';
    const uid      = GS.uid      || 'local';

    if (!username || !team) {
      showToast('⚠️ Debes estar en el juego para chatear', 'info');
      return;
    }

    const now = Date.now();
    if (now - _lastSend < 2500) {
      showToast('⏳ Espera antes de enviar otro mensaje', 'info');
      return;
    }
    _lastSend = now;

    const msg = {
      uid:       uid,
      username:  username,   // ✅ FIX: usa la variable local, no GS directamente
      team:      team,       // ✅ FIX: ídem para el equipo
      text:      filterText(raw),
      timestamp: now,
    };

    inp.value = '';

     if (FB && FB.db && FB.push && FB.ref && FB.set) {
      const newRef = FB.push(FB.ref(FB.db, 'chat/messages'));
      FB.set(newRef, msg).catch(() => renderMsg(msg));
    } else {
      renderMsg(msg);
    }
  }

  /* ─── ESCUCHAR FIREBASE ──────────────────────────────── */
  let _chatLoaded = false;

  function listenFirebaseChat() {
    if (!FB || !FB.db || !FB.ref || !FB.onValue) return;

    const { db, ref, onValue } = FB;

    let chatRef;
    if (FB.query && FB.limitToLast) {
      chatRef = FB.query(ref(db, 'chat/messages'), FB.limitToLast(50));
    } else {
      chatRef = ref(db, 'chat/messages');
    }

    const _renderedKeys = new Set();

    onValue(chatRef, snap => {
      if (!snap.exists()) return;
      snap.forEach(child => {
        if (!_renderedKeys.has(child.key)) {
          _renderedKeys.add(child.key);
          renderMsg(child.val());
        }
      });
    });
  }

  /* ─── BOTS EN EL CHAT ────────────────────────────────── */
  const BOT_CHAT_MSGS = [
    // Messi
    { team:'messi', text:'vamos el 10!! 🏆' },
    { team:'messi', text:'el mejor de la historia sin dudas' },
    { team:'messi', text:'qatar 2022 fue épico' },
    { team:'messi', text:'acabo de dominar brasil jaja' },
    { team:'messi', text:'alguien más del team 10?' },
    { team:'messi', text:'el 10 no se discute' },
    { team:'messi', text:'sudamérica es nuestra 💪' },
    { team:'messi', text:'clickeen más rápido!!' },
    { team:'messi', text:'el foco x2 es una locura' },
    { team:'messi', text:'perdí europa por 2% 😤' },
    { team:'messi', text:'necesito aliados en asia' },
    { team:'messi', text:'ya dominé 8 países' },
    { team:'messi', text:'jaja el 7 no puede con nosotros' },
    { team:'messi', text:'⚽' },
    { team:'messi', text:'🏆' },
    { team:'messi', text:'💪' },
    // Ronaldo
    { team:'ronaldo', text:'SIUUU!! el 7 arriba' },
    { team:'ronaldo', text:'el que más trabaja gana, simple' },
    { team:'ronaldo', text:'europa está dominada 🔴' },
    { team:'ronaldo', text:'el 10 no tiene mis números' },
    { team:'ronaldo', text:'alguien del team 7 por acá?' },
    { team:'ronaldo', text:'acabo de conquistar alemania' },
    { team:'ronaldo', text:'el airstrike vale la pena' },
    { team:'ronaldo', text:'5 balones de oro hablan solos' },
    { team:'ronaldo', text:'voy por asia ahora' },
    { team:'ronaldo', text:'el 7 nunca para 💪' },
    { team:'ronaldo', text:'perdí argentina por poco 😤' },
    { team:'ronaldo', text:'necesito refuerzos en africa' },
    { team:'ronaldo', text:'🔥' },
    { team:'ronaldo', text:'⚽' },
    { team:'ronaldo', text:'👑' },

    // English bot messages — añadir dentro de BOT_CHAT_MSGS
    { team:'messi', text:'messi is the GOAT, no debate 🐐' },
    { team:'messi', text:'the world cup 2022 was insane!!' },
    { team:'messi', text:'anyone else on team 10?' },
    { team:'messi', text:'just dominated europe 💪' },
    { team:'messi', text:'click faster guys!!' },
    { team:'messi', text:'south america is ours 🏆' },
    { team:'messi', text:'the 10 never stops ⚽' },
    { team:'messi', text:'we need backup in asia' },
    { team:'messi', text:'lost africa by 3%... 😤' },
    { team:'messi', text:'let\'s gooo!! 🔵' },

    { team:'ronaldo', text:'SIUUU!! team 7 let\'s go 🔴' },
    { team:'ronaldo', text:'cr7 is the greatest of all time' },
    { team:'ronaldo', text:'5 ballon d\'or says it all 👑' },
    { team:'ronaldo', text:'just took germany 💪' },
    { team:'ronaldo', text:'europe is almost ours!!' },
    { team:'ronaldo', text:'anyone defending africa with me?' },
    { team:'ronaldo', text:'the airstrike is totally worth it' },
    { team:'ronaldo', text:'team 7 never gives up 🔥' },
    { team:'ronaldo', text:'the 10 can\'t handle us' },
    { team:'ronaldo', text:'who else is grinding rn?' },
  ];

  function startBotChat() {
    function postBotMsg() {
      const tmpl = BOT_CHAT_MSGS[Math.floor(Math.random() * BOT_CHAT_MSGS.length)];
      const pool = BOT_POOL.filter(b => b.team === tmpl.team);
      const bot  = pool[Math.floor(Math.random() * pool.length)];
      if (!bot) return;

      const msg = {
        uid:       'bot_' + bot.name,
        username:  bot.name,
        team:      tmpl.team,
        text:      tmpl.text,
        timestamp: Date.now(),
        isBot:     true,
      };

      if (FB && FB.db && FB.push && FB.ref && FB.set) {
        const newRef = FB.push(FB.ref(FB.db, 'chat/messages'));
        FB.set(newRef, msg).catch(() => renderMsg(msg));
      } else {
        renderMsg(msg);
      }
    }

    // Primer mensaje a los 4s, luego intervalo aleatorio entre 8 y 20s
    setTimeout(postBotMsg, 4000);
    setInterval(() => {
      if (Math.random() < 0.7) postBotMsg(); // no siempre manda, más natural
    }, 8000 + Math.random() * 12000);
  }

  /* ─── INICIALIZAR TODO ───────────────────────────────── */
  function init() {
    if (window._chatInitialized) return;
    window._chatInitialized = true;
    injectEmojiButtons();

    const inp = document.getElementById('chat-input');
    if (inp) {
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          sendMsg();
        }
      });
    }

    const btn = document.getElementById('chat-send-btn');
    if (btn) {
      btn.type = 'button'; // ✅ FIX: evita comportamiento inesperado
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        sendMsg();
      });
    }

    setTimeout(() => {
      listenFirebaseChat();
      startBotChat();
    }, 3000);
  }

  const _orig = window.bootGame;
  window.bootGame = function() {
    _orig.apply(this, arguments);
    setTimeout(init, 800);
  };

  const btnClose = document.getElementById('btn-sidebar-close-right');
  if (btnClose) {
    btnClose.addEventListener('click', () => {
      document.getElementById('game-sidebar-right')?.classList.remove('open');
      document.getElementById('sidebar-backdrop')?.classList.remove('visible');
    });
  }

  console.log('✅ Chat en vivo v2 cargado — fixes: username, color, bots 10s, emojis');
})();

/* ══════════════════════════════════════════════════════════
   GOAT WAR · AI CHAT BOTS — Claude API
   ══════════════════════════════════════════════════════════ */

(function initAIChat() {

  // Esperar a que el juego esté listo
  const _origBoot = window.bootGame;
  window.bootGame = function() {
    _origBoot.apply(this, arguments);
    setTimeout(startAIChat, 15000); // primer mensaje a los 15s
  };

  async function generateAIMessage() {
    // Contexto actual del juego para que Claude lo use
    let tm = 0, tr = 0;
    Object.values(CDB).forEach(c => { tm += c.m; tr += c.r; });
    const tot = tm + tr || 1;
    const messiPct = Math.round(tm / tot * 100);
    const ronaldoPct = 100 - messiPct;

    const topMessi   = Object.entries(CDB)
      .filter(([,c]) => c.m / (c.m + c.r) >= 0.70)
      .map(([id]) => cName(+id)).filter(Boolean).slice(0, 3).join(', ') || 'ninguno';

    const topRonaldo = Object.entries(CDB)
      .filter(([,c]) => c.r / (c.m + c.r) >= 0.70)
      .map(([id]) => cName(+id)).filter(Boolean).slice(0, 3).join(', ') || 'ninguno';

    // Elegir bando aleatorio para el bot
    const team = Math.random() < 0.5 ? 'messi' : 'ronaldo';
    const pool = BOT_POOL.filter(b => b.team === team);
    const bot  = pool[Math.floor(Math.random() * pool.length)];

    const prompt = `Eres ${bot.name}, un hincha fanático del ${team === 'messi' ? 'equipo de Messi (El 10, Argentina)' : 'equipo de Ronaldo (El 7, Portugal)'} en un juego llamado GOAT WAR donde los jugadores compiten por dominar países del mundo haciendo clicks.

Estado actual del juego:
- El 10 (Messi) domina el ${messiPct}% del mundo
- El 7 (Ronaldo) domina el ${ronaldoPct}% del mundo
- Países liderando El 10: ${topMessi}
- Países liderando El 7: ${topRonaldo}

Escribe UN SOLO mensaje corto de chat (máximo 12 palabras) como si fuera un hincha real comentando la partida. 
- A veces en español, a veces en inglés (50/50)
- Usa emojis ocasionalmente
- Sé apasionado, gracioso o provocador según el contexto
- NO uses comillas ni explicaciones, solo el mensaje directo`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 60,
          messages: [{ role: "user", content: prompt }]
        })
      });

      const data = await response.json();
      const text = data.content?.[0]?.text?.trim();
      if (!text) return;

      const msg = {
        uid:       'aibot_' + bot.name,
        username:  bot.name,
        team:      team,
        text:      filterText(text),
        timestamp: Date.now(),
        isBot:     true,
      };

      // Meter al Firebase o directo al chat
      if (FB && FB.db && FB.push && FB.ref && FB.set) {
        const newRef = FB.push(FB.ref(FB.db, 'chat/messages'));
        FB.set(newRef, msg).catch(() => renderMsg(msg));
      } else {
        renderMsg(msg);
      }

    } catch(e) {
      console.log('AI chat falló silenciosamente:', e);
      // No pasa nada — el chat normal sigue funcionando
    }
  }

  function startAIChat() {
    // Llamar cada 25-45 segundos de forma aleatoria
    function scheduleNext() {
      const delay = 25000 + Math.random() * 20000;
      setTimeout(async () => {
        await generateAIMessage();
        scheduleNext(); // programar el siguiente
      }, delay);
    }
    scheduleNext();
  }

})();

/* ── MISIONES DIARIAS ── */
(function initMisionesDiarias() {

  const HOY = new Date().toDateString();

  const MISIONES_DEF = [
    { id:'login',      icon:'🟢', name:'Iniciar sesión',          desc:'Entra al juego hoy.',                      cond: gs => true                        },
    { id:'clicks50',   icon:'👆', name:'50 clicks hoy',           desc:'Haz 50 clicks en cualquier país.',          cond: gs => gs.misionClicks >= 50       },
    { id:'clicks200',  icon:'💥', name:'200 clicks hoy',          desc:'Llega a 200 clicks en el día.',             cond: gs => gs.misionClicks >= 200      },
    { id:'dominar1',   icon:'🌍', name:'Dominar 1 país hoy',      desc:'Lleva un país al 65%+ de influencia.',      cond: gs => gs.misionDominados >= 1     },
    { id:'racha30',    icon:'🔥', name:'Racha de 30 clicks',      desc:'Haz 30 clicks seguidos sin parar.',         cond: gs => gs.streak >= 30             },
  ];

  // Cargar progreso del día
  function loadMisionProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem('gw_misiones_' + HOY) || '{}');
      GS.misionClicks    = saved.clicks    || 0;
      GS.misionDominados = saved.dominados || 0;
      GS.misionCompletas = new Set(saved.completas || []);
    } catch {
      GS.misionClicks    = 0;
      GS.misionDominados = 0;
      GS.misionCompletas = new Set();
    }
  }

  function saveMisionProgress() {
    try {
      localStorage.setItem('gw_misiones_' + HOY, JSON.stringify({
        clicks:    GS.misionClicks,
        dominados: GS.misionDominados,
        completas: [...GS.misionCompletas],
      }));
    } catch {}
  }

  function renderMisiones() {
    const ul = document.getElementById('misiones-list');
    if (!ul) return;
    ul.innerHTML = '';
    MISIONES_DEF.forEach(m => {
      const done   = GS.misionCompletas.has(m.id) || m.cond(GS);
      const isNew  = done && !GS.misionCompletas.has(m.id);
      if (done) GS.misionCompletas.add(m.id);

      const li = document.createElement('li');
      li.className = `logro-item ${done ? 'logro-item--unlocked' : 'logro-item--locked'}${isNew ? ' logro-item--new' : ''}`;
      li.innerHTML = `
        <span class="logro-item__icon">${m.icon}</span>
        <div class="logro-item__info">
          <div class="logro-item__name">${m.name}</div>
          <div class="logro-item__desc">${m.desc}</div>
        </div>
        <span class="logro-item__check">${done ? '✅' : '🔒'}</span>`;
      ul.appendChild(li);
    });
    saveMisionProgress();
  }

  // Patch applyClick para trackear clicks del día
  const _origApply = window.applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    _origApply.apply(this, arguments);
    GS.misionClicks = (GS.misionClicks || 0) + (multi || 1);
    // Dominados del día
    GS.misionDominados = Object.entries(CDB).filter(([, c]) => {
      const t = c.m + c.r; if (!t) return false;
      return (GS.team === 'messi' ? c.m : c.r) / t >= .65;
    }).length;
    renderMisiones();
  };

  // Toggle colapsable
  function initToggle() {
    const btn  = document.getElementById('btn-misiones-toggle');
    const body = document.getElementById('misiones-body');
    const chev = document.getElementById('misiones-chevron');
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const isOpen = body.classList.contains('open');
      body.classList.toggle('open', !isOpen);
      chev.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Arrancar junto al juego
  const _origBoot = window.bootGame;
  window.bootGame = function() {
    _origBoot.apply(this, arguments);
    loadMisionProgress();
    setTimeout(() => { renderMisiones(); initToggle(); }, 600);
  };

  console.log('✅ Misiones Diarias cargadas');
})();

/* ══════════════════════════════════════════════════════════
   GOAT WAR · BARRA INFERIOR + MISIONES v2
   Pegar al FINAL de goat_war.js
══════════════════════════════════════════════════════════ */

(function initBottomNav() {

  /* ── 1. CSS DEL BOTTOM SHEET ─────────────────────────── */
  const css = document.createElement('style');
  css.textContent = `
    #game-bottom-nav {
    display: none;
      position: fixed;
      bottom: 0; left: 0; right: 0;
      height: 62px;
      background: #fff;
      border-top: 1px solid var(--border2);
      z-index: 40;
      box-shadow: 0 -2px 12px rgba(0,0,0,.10);
    }
    .gbn-item {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 6px 0 4px;
      position: relative;
      transition: background var(--tr);
      -webkit-tap-highlight-color: transparent;
    }
    .gbn-item:active { background: var(--bg2); }
    .gbn-item__icon  { font-size: 20px; line-height: 1; }
    .gbn-item__label {
      font-family: var(--ff-ui);
      font-size: 9px; font-weight: 700;
      letter-spacing: .5px;
      text-transform: uppercase;
      color: var(--text3);
      line-height: 1;
    }
    .gbn-item.active .gbn-item__label { color: var(--diez); }
    .gbn-item.active::after {
      content: '';
      position: absolute;
      top: 0; left: 20%; right: 20%;
      height: 2px;
      background: var(--diez);
      border-radius: 0 0 3px 3px;
    }

    /* ── BOTTOM SHEET ── */
    #gbn-sheet-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,.45);
      backdrop-filter: blur(3px);
      z-index: 45;
    }
    #gbn-sheet-overlay.visible { display: block; }

    #gbn-sheet {
      position: fixed;
      bottom: 62px; left: 0; right: 0;
      max-height: 78vh;
      background: #fff;
      border-radius: 20px 20px 0 0;
      border-top: 1px solid var(--border2);
      z-index: 46;
      display: flex;
      flex-direction: column;
      transform: translateY(100%);
      transition: transform .35s cubic-bezier(.32,1,.32,1);
      box-shadow: 0 -8px 40px rgba(0,0,0,.18);
      overflow: hidden;
    }
    #gbn-sheet.open { transform: translateY(0); }

    .gbn-sheet__handle {
      width: 40px; height: 4px;
      background: var(--border2);
      border-radius: 2px;
      margin: 10px auto 4px;
      flex-shrink: 0;
    }

    .gbn-sheet__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 18px 10px;
      border-bottom: 1px solid var(--border);
      flex-shrink: 0;
    }
    .gbn-sheet__title {
      font-family: var(--ff-ui);
      font-size: 13px; font-weight: 700;
      letter-spacing: 3px;
      text-transform: uppercase;
      color: var(--text2);
    }
    .gbn-sheet__close {
      background: none; border: none;
      font-size: 20px; color: var(--text3);
      cursor: pointer; padding: 2px 6px;
      border-radius: 6px;
      transition: background var(--tr);
      line-height: 1;
    }
    .gbn-sheet__close:hover { background: var(--bg2); }

    .gbn-sheet__body {
      flex: 1;
      overflow-y: auto;
      padding: 14px 16px 20px;
      -webkit-overflow-scrolling: touch;
    }

    @media (max-width: 768px) {
      #game-bottom-nav { display: flex; }
      .mobile-click-area { bottom: 72px; }
      .event-banner { bottom: 128px; }
      .toast-container { bottom: 72px; top: auto; }
    }
  `;
  document.head.appendChild(css);

  /* ── 2. CREAR ELEMENTOS DEL SHEET ────────────────────── */
  function createSheet() {
    if (document.getElementById('gbn-sheet')) return;

    const overlay = document.createElement('div');
    overlay.id = 'gbn-sheet-overlay';
    document.body.appendChild(overlay);

    const sheet = document.createElement('div');
    sheet.id = 'gbn-sheet';
    sheet.innerHTML = `
      <div class="gbn-sheet__handle"></div>
      <div class="gbn-sheet__header">
        <span class="gbn-sheet__title" id="gbn-sheet-title">—</span>
        <button class="gbn-sheet__close" id="gbn-sheet-close">✕</button>
      </div>
      <div class="gbn-sheet__body" id="gbn-sheet-body"></div>
    `;
    document.body.appendChild(sheet);

    overlay.addEventListener('click', closeSheet);
    document.getElementById('gbn-sheet-close').addEventListener('click', closeSheet);
  }

  function openSheet(title, buildContent) {
    const sheet  = document.getElementById('gbn-sheet');
    const body   = document.getElementById('gbn-sheet-body');
    const ttl    = document.getElementById('gbn-sheet-title');
    const overlay = document.getElementById('gbn-sheet-overlay');

    ttl.textContent = title;
    body.innerHTML  = '';
    buildContent(body);

    overlay.classList.add('visible');
    requestAnimationFrame(() => sheet.classList.add('open'));
  }

  function closeSheet() {
    const sheet   = document.getElementById('gbn-sheet');
    const overlay = document.getElementById('gbn-sheet-overlay');
    sheet.classList.remove('open');
    overlay.classList.remove('visible');

    // Quitar active de todos los botones del nav
    document.querySelectorAll('#game-bottom-nav .gbn-item')
      .forEach(b => b.classList.remove('active'));
  }

  /* ── 3. BUILDERS DE CONTENIDO ────────────────────────── */

  function buildMisiones(body) {
    // Clonar el contenido del panel de misiones
    const src = document.getElementById('misiones-list');
    if (src) {
      const wrap = document.createElement('div');
      wrap.innerHTML = src.innerHTML || '<p style="color:var(--text3);font-family:var(--ff-ui);font-size:13px;text-align:center;padding:20px 0">Cargando misiones…</p>';
      body.appendChild(wrap);
    } else {
      body.innerHTML = '<p style="color:var(--text3);font-family:var(--ff-ui);font-size:13px;text-align:center;padding:20px 0">Las misiones cargan al iniciar el juego</p>';
    }
  }

  function buildLogros(body) {
    const ul = document.createElement('ul');
    ul.className = 'logros-list';
    ul.style.gap = '8px';
    LOGROS_DEF.forEach(l => {
      const unlocked = logrosDesbloqueados.has(l.id);
      const li = document.createElement('li');
      li.className = `logro-item ${unlocked ? 'logro-item--unlocked' : 'logro-item--locked'}`;
      li.innerHTML = `
        <span class="logro-item__icon">${l.icon}</span>
        <div class="logro-item__info">
          <div class="logro-item__name">${l.name}</div>
          <div class="logro-item__desc">${l.desc}</div>
        </div>
        <span class="logro-item__check">${unlocked ? '✅' : '🔒'}</span>`;
      ul.appendChild(li);
    });
    body.appendChild(ul);
  }

  function buildStats(body) {
    const tauntTxt = document.getElementById('taunt-text')?.textContent || '…';
    body.innerHTML = `
      <div class="taunt-box" style="margin-bottom:16px">
        <span>${tauntTxt}</span>
      </div>
      <ul class="stats-list">
        <li class="stats-list__item">
          <span class="stats-list__label">Clicks totales</span>
          <span class="stats-list__value">${fmtN(GS.myClicks)}</span>
        </li>
        <li class="stats-list__item">
          <span class="stats-list__label">Clicks / seg</span>
          <span class="stats-list__value">${(GS.cpsWin.length / 5).toFixed(1)}</span>
        </li>
        <li class="stats-list__item">
          <span class="stats-list__label">Países dominados</span>
          <span class="stats-list__value">${GS.countriesDominated}</span>
        </li>
        <li class="stats-list__item">
          <span class="stats-list__label">Mejor racha</span>
          <span class="stats-list__value">${GS.bestStreak}</span>
        </li>
        <li class="stats-list__item">
          <span class="stats-list__label">Monedas</span>
          <span class="stats-list__value" style="color:var(--gold)">🪙 ${fmtN(GS.coins)}</span>
        </li>
      </ul>`;
  }

  function buildRanking(body) {
    // Tabs
    const tabBar = document.createElement('div');
    tabBar.className = 'leaderboard-tabs';
    tabBar.innerHTML = `
      <button class="leaderboard-tab leaderboard-tab--active" data-tab="all">Global</button>
      <button class="leaderboard-tab" data-tab="messi">🇦🇷 El 10</button>
      <button class="leaderboard-tab" data-tab="ronaldo">🇵🇹 El 7</button>`;
    body.appendChild(tabBar);

    const listEl = document.createElement('ol');
    listEl.className = 'leaderboard-list';
    listEl.style.maxHeight = '55vh';
    body.appendChild(listEl);

    const refreshBtn = document.createElement('button');
    refreshBtn.className = 'leaderboard-refresh';
    refreshBtn.textContent = '↻ Actualizar';
    body.appendChild(refreshBtn);

    let tab = 'all';

    function render() {
      let players = [{ name: GS.username, team: GS.team, clicks: GS.myClicks, me: true }, ...bots];
      if (tab === 'messi')   players = players.filter(p => p.team === 'messi');
      if (tab === 'ronaldo') players = players.filter(p => p.team === 'ronaldo');
      players.sort((a, b) => b.clicks - a.clicks);
      listEl.innerHTML = '';
      players.slice(0, 12).forEach((p, i) => {
        const li = document.createElement('li');
        li.className = 'leaderboard-item' + (p.me ? ' leaderboard-item--me' : '');
        const rc = i === 0 ? 'leaderboard-item__rank--gold' : i === 1 ? 'leaderboard-item__rank--silver' : i === 2 ? 'leaderboard-item__rank--bronze' : '';
        li.innerHTML = `
          <span class="leaderboard-item__rank ${rc}">${i < 3 ? ['🥇','🥈','🥉'][i] : '#'+(i+1)}</span>
          <span class="leaderboard-item__team">${p.team === 'messi' ? '🇦🇷' : '🇵🇹'}</span>
          <span class="leaderboard-item__name">${p.name}${p.me ? ' 👈' : ''}</span>
          <span class="leaderboard-item__score">${fmtN(Math.floor(p.clicks))}</span>`;
        listEl.appendChild(li);
      });
    }

    tabBar.querySelectorAll('.leaderboard-tab').forEach(t => {
      t.addEventListener('click', () => {
        tabBar.querySelectorAll('.leaderboard-tab').forEach(x => x.classList.remove('leaderboard-tab--active'));
        t.classList.add('leaderboard-tab--active');
        tab = t.dataset.tab;
        render();
      });
    });
    refreshBtn.addEventListener('click', render);
    render();
  }

  /* ── 4. INYECTAR BARRA ───────────────────────────────── */
  function injectBottomNav() {
    if (document.getElementById('game-bottom-nav')) return;
    createSheet();

    const nav = document.createElement('div');
    nav.id = 'game-bottom-nav';
    nav.innerHTML = `
      <button class="gbn-item" data-panel="misiones" id="gbn-misiones">
        <span class="gbn-item__icon">📅</span>
        <span class="gbn-item__label">Misiones</span>
      </button>
      <button class="gbn-item" data-panel="logros" id="gbn-logros">
        <span class="gbn-item__icon">🎖️</span>
        <span class="gbn-item__label">Logros</span>
      </button>
      <button class="gbn-item" data-panel="stats" id="gbn-stats">
        <span class="gbn-item__icon">📊</span>
        <span class="gbn-item__label">Stats</span>
      </button>
      <button class="gbn-item" data-panel="ranking" id="gbn-ranking">
        <span class="gbn-item__icon">🌍</span>
        <span class="gbn-item__label">Ranking</span>
      </button>
      <button class="gbn-item" data-panel="tienda" id="gbn-tienda">
        <span class="gbn-item__icon">🛒</span>
        <span class="gbn-item__label">Tienda</span>
      </button>
    `;

    const gameScreen = document.getElementById('screen-game');
    if (gameScreen) gameScreen.appendChild(nav);

    nav.querySelectorAll('.gbn-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const panel = btn.dataset.panel;

        if (panel === 'tienda') {
          openShop();
          return;
        }

        // Marcar activo
        nav.querySelectorAll('.gbn-item').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const configs = {
          misiones: { title: '📅 MISIONES DIARIAS', build: buildMisiones },
          logros:   { title: '🎖️ MIS LOGROS',       build: buildLogros   },
          stats:    { title: '📊 MIS STATS',         build: buildStats    },
          ranking:  { title: '🏆 RANKING MUNDIAL',   build: buildRanking  },
        };

        const cfg = configs[panel];
        if (cfg) openSheet(cfg.title, cfg.build);
      });
    });
  }

  /* ── 5. ARRANCAR ─────────────────────────────────────── */
  const _origBoot = window.bootGame;
  window.bootGame = function() {
    _origBoot.apply(this, arguments);
    setTimeout(injectBottomNav, 400);
  };

})();

(function initMisionesDiariasV2() {

  const HOY = new Date().toDateString();

  /* ── Seed determinista basado en la fecha ── */
  function seedRandom(seed) {
    let s = 0;
    for (let i = 0; i < seed.length; i++) s = (Math.imul(31, s) + seed.charCodeAt(i)) | 0;
    return function() {
      s = (Math.imul(1664525, s) + 1013904223) | 0;
      return ((s >>> 0) / 4294967296);
    };
  }

  /* ── Pool completo de misiones ── */
  const MISIONES_POOL = [
    {
      id: 'login',
      icon: '🌐', iconBg: '#E8F5E9',
      name: 'Iniciar sesión',
      desc: 'Entra al juego hoy.',
      monedas: 50, color: '#66BB6A',
      getProgress: gs => ({ curr: 1, total: 1 }),
    },
    {
      id: 'clicks50',
      icon: '👆', iconBg: '#E3F2FD',
      name: '50 clicks hoy',
      desc: 'Haz 50 clicks en cualquier país.',
      monedas: 75, color: '#42A5F5',
      getProgress: gs => ({ curr: Math.min(gs.misionClicks || 0, 50), total: 50 }),
    },
    {
      id: 'clicks200',
      icon: '💥', iconBg: '#EDE7F6',
      name: '200 clicks hoy',
      desc: 'Llega a 200 clicks en el día.',
      monedas: 100, color: '#AB47BC',
      getProgress: gs => ({ curr: Math.min(gs.misionClicks || 0, 200), total: 200 }),
    },
    {
      id: 'clicks500',
      icon: '⚡', iconBg: '#FFF3E0',
      name: '500 clicks hoy',
      desc: 'Medio millar de clicks en un día.',
      monedas: 175, color: '#FF7043',
      getProgress: gs => ({ curr: Math.min(gs.misionClicks || 0, 500), total: 500 }),
    },
    {
      id: 'clicks1000',
      icon: '🚀', iconBg: '#FCE4EC',
      name: '1.000 clicks hoy',
      desc: '¡Un millar de clicks en el día!',
      monedas: 300, color: '#E91E63',
      getProgress: gs => ({ curr: Math.min(gs.misionClicks || 0, 1000), total: 1000 }),
    },
    {
      id: 'dominar1',
      icon: '🏴', iconBg: '#FFF3E0',
      name: 'Dominar 1 país',
      desc: 'Lleva un país al 65%+ de influencia.',
      monedas: 150, color: '#FF7043',
      getProgress: gs => ({ curr: Math.min(gs.misionDominados || 0, 1), total: 1 }),
    },
    {
      id: 'dominar3',
      icon: '🌍', iconBg: '#E8F5E9',
      name: 'Dominar 3 países',
      desc: 'Ten 3 países al 65%+ al mismo tiempo.',
      monedas: 250, color: '#43A047',
      getProgress: gs => ({ curr: Math.min(gs.misionDominados || 0, 3), total: 3 }),
    },
    {
      id: 'dominar5',
      icon: '🗺️', iconBg: '#E0F7FA',
      name: 'Dominar 5 países',
      desc: 'Controla 5 países simultáneamente.',
      monedas: 400, color: '#00ACC1',
      getProgress: gs => ({ curr: Math.min(gs.misionDominados || 0, 5), total: 5 }),
    },
    {
      id: 'racha30',
      icon: '🔥', iconBg: '#FAFAFA',
      name: 'Racha de 30 clicks',
      desc: 'Haz 30 clicks seguidos sin parar.',
      monedas: 125, color: '#EF5350',
      getProgress: gs => ({ curr: Math.min(gs.streak || 0, 30), total: 30 }),
    },
    {
      id: 'racha100',
      icon: '💫', iconBg: '#F3E5F5',
      name: 'Racha de 100 clicks',
      desc: 'Mantén una racha de 100 clicks.',
      monedas: 200, color: '#8E24AA',
      getProgress: gs => ({ curr: Math.min(gs.streak || 0, 100), total: 100 }),
    },
    {
      id: 'racha300',
      icon: '🌪️', iconBg: '#E8EAF6',
      name: 'Racha de 300 clicks',
      desc: 'Imparable: 300 clicks sin parar.',
      monedas: 350, color: '#3949AB',
      getProgress: gs => ({ curr: Math.min(gs.streak || 0, 300), total: 300 }),
    },
    {
      id: 'conquista1',
      icon: '🏆', iconBg: '#FFFDE7',
      name: 'Primera conquista',
      desc: 'Lleva un país al 90%+ de control.',
      monedas: 200, color: '#F9A825',
      getProgress: gs => ({ curr: Math.min(gs.conquests || 0, 1), total: 1 }),
    },
    {
      id: 'conquista3',
      icon: '👑', iconBg: '#FFF8E1',
      name: 'Triple conquista',
      desc: 'Conquista 3 países al 90%+ hoy.',
      monedas: 450, color: '#FFB300',
      getProgress: gs => ({ curr: Math.min(gs.conquests || 0, 3), total: 3 }),
    },
    {
      id: 'defensa1',
      icon: '🛡️', iconBg: '#E3F2FD',
      name: 'Defender el territorio',
      desc: 'Usa el botón defender en un ataque.',
      monedas: 100, color: '#1E88E5',
      getProgress: gs => ({ curr: Math.min(gs.defenses || 0, 1), total: 1 }),
    },
    {
      id: 'defensa3',
      icon: '🧱', iconBg: '#EFEBE9',
      name: 'Muro infranqueable',
      desc: 'Defiende 3 ataques en el día.',
      monedas: 250, color: '#6D4C41',
      getProgress: gs => ({ curr: Math.min(gs.defenses || 0, 3), total: 3 }),
    },
    {
      id: 'cps5',
      icon: '⚡', iconBg: '#FFFDE7',
      name: 'Velocidad: 5 CPS',
      desc: 'Alcanza 5 clicks por segundo.',
      monedas: 150, color: '#FDD835',
      getProgress: gs => ({ curr: Math.min(parseFloat((gs.cpsWin.length / 5).toFixed(1)) || 0, 5), total: 5 }),
    },
    {
      id: 'cps10',
      icon: '🤖', iconBg: '#F3E5F5',
      name: 'Velocidad: 10 CPS',
      desc: 'Alcanza 10 clicks por segundo.',
      monedas: 300, color: '#7B1FA2',
      getProgress: gs => ({ curr: Math.min(parseFloat((gs.cpsWin.length / 5).toFixed(1)) || 0, 10), total: 10 }),
    },
    {
      id: 'foco1',
      icon: '🎯', iconBg: '#E8F5E9',
      name: 'Activar el foco',
      desc: 'Activa el modo FOCO en un país.',
      monedas: 75, color: '#388E3C',
      getProgress: gs => ({ curr: Math.min(gs.focusActivated || 0, 1), total: 1 }),
    },
    {
      id: 'foco3',
      icon: '🔭', iconBg: '#E0F2F1',
      name: 'Maestro del foco',
      desc: 'Activa el foco 3 veces hoy.',
      monedas: 175, color: '#00796B',
      getProgress: gs => ({ curr: Math.min(gs.misionFocos || 0, 3), total: 3 }),
    },
    {
      id: 'airstrike1',
      icon: '✈️', iconBg: '#FFEBEE',
      name: 'Primer airstrike',
      desc: 'Lanza un ataque aéreo hoy.',
      monedas: 125, color: '#C62828',
      getProgress: gs => ({ curr: Math.min(gs.misionAirstrikes || 0, 1), total: 1 }),
    },
  ];

  /* ── Selección diaria: 5 misiones distintas según la fecha ── */
  function getMisionesDelDia() {
    const rand = seedRandom(HOY);
    const pool = [...MISIONES_POOL];
    const seleccion = [];
    while (seleccion.length < 5 && pool.length > 0) {
      const idx = Math.floor(rand() * pool.length);
      seleccion.push(pool.splice(idx, 1)[0]);
    }
    return seleccion;
  }

  const MISIONES_DEF = getMisionesDelDia();
  const PREMIO_TOTAL = 500;

  /* ── Persistencia ── */
  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem('gw_misiones_' + HOY) || '{}');
      GS.misionClicks          = saved.clicks          || 0;
      GS.misionDominados       = saved.dominados       || 0;
      GS.misionFocos           = saved.focos           || 0;
      GS.misionAirstrikes      = saved.airstrikes      || 0;
      GS.misionCompletas       = new Set(saved.completas || []);
      GS.misionPremioReclamado = saved.premioReclamado  || false;
    } catch {
      GS.misionClicks          = 0;
      GS.misionDominados       = 0;
      GS.misionFocos           = 0;
      GS.misionAirstrikes      = 0;
      GS.misionCompletas       = new Set();
      GS.misionPremioReclamado = false;
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem('gw_misiones_' + HOY, JSON.stringify({
        clicks:          GS.misionClicks,
        dominados:       GS.misionDominados,
        focos:           GS.misionFocos,
        airstrikes:      GS.misionAirstrikes,
        completas:       [...GS.misionCompletas],
        premioReclamado: GS.misionPremioReclamado,
      }));
    } catch {}
  }

  /* ── Render ── */
  function renderMisionesDiarias() {
    const container = document.getElementById('misiones-list');
    if (!container) return;

    MISIONES_DEF.forEach(m => {
      const { curr, total } = m.getProgress(GS);
      if (curr >= total && !GS.misionCompletas.has(m.id)) {
        GS.misionCompletas.add(m.id);
        if (typeof addCoins === 'function') addCoins(m.monedas, `misión: ${m.name}`);
        saveProgress();
      }
    });

    const completadasCount = MISIONES_DEF.filter(m => GS.misionCompletas.has(m.id)).length;
    const pctTotal = Math.round(completadasCount / MISIONES_DEF.length * 100);

    container.innerHTML = '';

    /* Barra total + fecha */
    const rewardBar = document.createElement('div');
    rewardBar.className = 'misiones-reward-bar';
    const fechaLabel = new Date().toLocaleDateString('es-CL', { weekday:'long', day:'numeric', month:'short' });
    rewardBar.innerHTML = `
      <span class="misiones-reward-bar__label">📅 ${fechaLabel}</span>
      <div class="misiones-reward-bar__track">
        <div class="misiones-reward-bar__fill" style="width:${pctTotal}%"></div>
      </div>
      <span class="misiones-reward-bar__count">${completadasCount}/${MISIONES_DEF.length} · 🪙${PREMIO_TOTAL}</span>
    `;
    container.appendChild(rewardBar);

    MISIONES_DEF.forEach(m => {
      const done = GS.misionCompletas.has(m.id);
      const { curr, total } = m.getProgress(GS);
      const pct = Math.round(Math.min(curr / total, 1) * 100);

      const card = document.createElement('div');
      card.className = `mision-card${done ? ' mision-card--done' : ''}`;
      card.innerHTML = `
        <div class="mision-card__top">
          <div class="mision-card__ico" style="background:${m.iconBg}">${m.icon}</div>
          <div class="mision-card__info">
            <div class="mision-card__name">${m.name}</div>
            <div class="mision-card__desc">${m.desc}</div>
          </div>
          <div class="mision-card__coin"><span>🪙</span><span>+${m.monedas}</span></div>
          ${done ? `<div class="mision-card__check">✓</div>` : ''}
        </div>
        <div class="mision-card__prog-track">
          <div class="mision-card__prog-fill" style="width:${pct}%;background:${m.color}"></div>
        </div>
        <div class="mision-card__prog-lbl">
          <span>${done ? 'Completado' : 'En progreso'}</span>
          <span>${Math.min(curr, total)}/${total}</span>
        </div>
      `;
      container.appendChild(card);
    });

    /* Banner de premio */
    if (completadasCount === MISIONES_DEF.length && !GS.misionPremioReclamado) {
      const banner = document.createElement('div');
      banner.className = 'misiones-all-done';
      banner.id = 'misiones-all-done-banner';
      banner.innerHTML = `
        <div>
          <div class="misiones-all-done__text">¡Todo completado! 🎉</div>
          <div class="misiones-all-done__sub">Reclama tus ${PREMIO_TOTAL} monedas</div>
        </div>
        <button class="misiones-all-done__btn" id="btn-reclamar-misiones">Reclamar</button>
      `;
      container.appendChild(banner);
      document.getElementById('btn-reclamar-misiones').addEventListener('click', () => {
        if (!GS.misionPremioReclamado) {
          GS.misionPremioReclamado = true;
          saveProgress();
          if (typeof addCoins === 'function') addCoins(PREMIO_TOTAL, '¡todas las misiones completadas!');
          banner.remove();
          showToast(`🏆 +${PREMIO_TOTAL} monedas por completar todas las misiones!`, 'gold');
        }
      });
    }
  }

  /* ── Patch applyClick ── */
  const _origApply = window.applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    _origApply.apply(this, arguments);
    GS.misionClicks = (GS.misionClicks || 0) + (multi || 1);
    GS.misionDominados = Object.entries(CDB).filter(([, c]) => {
      const t = c.m + c.r; if (!t) return false;
      return (GS.team === 'messi' ? c.m : c.r) / t >= .65;
    }).length;
    renderMisionesDiarias();
  };

  /* ── Trackear focos y airstrikes ── */
  const _origSetFocus = window.setFocus;
  window.setFocus = function(id) {
    GS.misionFocos = (GS.misionFocos || 0) + 1;
    saveProgress();
    return _origSetFocus.call(this, id);
  };

  const _origAirstrike = window.activateAirstrikeReset;
  window.activateAirstrikeReset = function() {
    GS.misionAirstrikes = (GS.misionAirstrikes || 0) + 1;
    saveProgress();
    return _origAirstrike.apply(this, arguments);
  };

  /* ── Toggle ── */
  function initToggle() {
    const btn  = document.getElementById('btn-misiones-toggle');
    const body = document.getElementById('misiones-body');
    if (!btn || !body) return;
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', () => {
      const isOpen = body.classList.contains('open');
      body.classList.toggle('open', !isOpen);
      const c = document.getElementById('misiones-chevron');
      if (c) c.classList.toggle('open', !isOpen);
      newBtn.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  /* ── Arrancar ── */
  const _origBoot = window.bootGame;
  window.bootGame = function() {
    _origBoot.apply(this, arguments);
    loadProgress();
    setTimeout(() => { renderMisionesDiarias(); initToggle(); }, 700);
  };

  console.log('✅ Misiones Diarias v3 — pool rotativo cargado. Misiones de hoy:', MISIONES_DEF.map(m => m.name));
})();

/* ── LOGROS TOGGLE ── */
(function initLogrosToggle() {
  const btn  = document.getElementById('btn-logros-toggle');
  const body = document.getElementById('logros-body');
  const chev = document.getElementById('logros-chevron');
  if (!btn || !body) return;
  btn.addEventListener('click', () => {
    const isOpen = body.classList.contains('open');
    body.classList.toggle('open', !isOpen);
    chev.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  });
})();

/* ══════════════════════════════════════════════════════
   GOAT WAR · PARCHE DARK MODE + MENÚ CONFIGURACIÓN
   ➜ Pegar al FINAL de goat_war.js
══════════════════════════════════════════════════════ */
window.openSettings = function() {
  const old = document.getElementById('modal-settings');
  if (old) old.remove();

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const currentLang = localStorage.getItem('gw_lang') || 'es';
  const teamName  = GS.team === 'messi' ? 'El Número 10' : 'El Mítico 7';
  const teamEmoji = GS.team === 'messi' ? '🇦🇷' : '🇵🇹';
  const initials  = (GS.username || 'U').slice(0,2).toLowerCase();

  const panelBg  = isDark ? '#1c1c1e' : '#f2f2f7';
  const cardBg   = isDark ? '#2c2c2e' : '#ffffff';
  const divider  = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
  const txtMain  = isDark ? '#ffffff' : '#000000';
  const txtSub   = isDark ? '#8e8e93' : '#6d6d72';
  const lblColor = isDark ? '#8e8e93' : '#6d6d72';
  const closeBg  = isDark ? '#3a3a3c' : '#e5e5ea';
  const closeClr = isDark ? '#aeaeb2' : '#636366';

  const LANG_OPTIONS = [
    { code:'es', flag:'🇪🇸', name:'Español' },
    { code:'en', flag:'🇬🇧', name:'English' },
    { code:'pt', flag:'🇧🇷', name:'Português' },
    { code:'fr', flag:'🇫🇷', name:'Français' },
  ];
  const langOptions = LANG_OPTIONS.map(l =>
    `<option value="${l.code}" ${l.code === currentLang ? 'selected' : ''}>${l.flag} ${l.name}</option>`
  ).join('');

  // Toggle HTML
  function mkToggle(id, checked) {
    const onColor  = '#34c759';
    const offColor = isDark ? '#39393d' : '#e5e5ea';
    const trackBg  = checked ? onColor : offColor;
    const thumbPos = checked ? '22px' : '2px';
    return `<label style="position:relative;display:inline-block;width:51px;height:31px;flex-shrink:0;cursor:pointer;">
      <input type="checkbox" id="${id}" ${checked ? 'checked' : ''} style="position:absolute;opacity:0;width:0;height:0;">
      <span id="${id}T" style="position:absolute;inset:0;border-radius:16px;background:${trackBg};transition:background .22s;"></span>
      <span id="${id}K" style="position:absolute;top:2px;left:${thumbPos};width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,0.3);transition:left .22s;"></span>
    </label>`;
  }

  // Fila con icono + texto + lado derecho
  function mkRow(iconBg, iconEmoji, title, sub, right, isLast) {
    return `<div style="display:flex;align-items:center;gap:13px;padding:11px 16px;${!isLast ? `border-bottom:1px solid ${divider};` : ''}">
      <div style="width:34px;height:34px;border-radius:8px;background:${iconBg};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">${iconEmoji}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:15px;font-weight:400;color:${txtMain};line-height:1.25;">${title}</div>
        <div style="font-size:12px;color:${txtSub};margin-top:1px;">${sub}</div>
      </div>
      <div style="flex-shrink:0;">${right}</div>
    </div>`;
  }

  function mkLabel(text) {
    return `<div style="font-size:12px;font-weight:400;color:${lblColor};text-transform:uppercase;letter-spacing:.5px;padding:16px 4px 6px;">${text}</div>`;
  }

  function mkCard(content) {
    return `<div style="background:${cardBg};border-radius:12px;overflow:hidden;">${content}</div>`;
  }

  const soundOn = localStorage.getItem('gw_sound') !== 'off';

  const overlay = document.createElement('div');
  overlay.id = 'modal-settings';
  overlay.style.cssText = `position:fixed;inset:0;background:rgba(0,0,0,.4);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);z-index:9800;display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;`;

  overlay.innerHTML = `
    <div style="background:${panelBg};border-radius:20px;width:100%;max-width:350px;max-height:88vh;overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,0.25);">

      <div style="padding:20px 20px 0;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:16px;">
          <div>
            <div style="font-size:11px;color:${txtSub};letter-spacing:.3px;margin-bottom:2px;">GOAT WAR</div>
            <div style="font-size:30px;font-weight:300;color:${txtMain};letter-spacing:-.5px;line-height:1.1;">Configuración</div>
          </div>
          <button id="settings-close-btn" style="width:30px;height:30px;border-radius:50%;background:${closeBg};border:none;color:${closeClr};font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;margin-top:4px;flex-shrink:0;">✕</button>
        </div>

        ${mkLabel('Apariencia')}
        ${mkCard(mkRow(
          isDark ? '#3a2e00' : '#fff5cc',
          isDark ? '🌙' : '☀️',
          isDark ? 'Modo oscuro' : 'Modo claro',
          'Cambia el look del juego',
          mkToggle('stTheme', isDark),
          true
        ))}

        ${mkLabel('Perfil')}
        ${mkCard(
          `<div style="display:flex;align-items:center;gap:13px;padding:11px 16px;border-bottom:1px solid ${divider};">
            <div style="width:34px;height:34px;border-radius:50%;background:${isDark ? '#3a3a3c' : '#e5e5ea'};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;color:${txtSub};flex-shrink:0;">${initials}</div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:15px;font-weight:400;color:${txtMain};overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${GS.username || '—'}</div>
              <div style="font-size:12px;color:${txtSub};margin-top:1px;">AR ${teamEmoji} ${teamName} · 🪙 ${fmtN(GS.coins)} monedas</div>
            </div>
          </div>
          <div id="settings-team-switch-btn" style="display:flex;align-items:center;gap:13px;padding:11px 16px;cursor:pointer;">
            <div style="width:34px;height:34px;border-radius:8px;background:${isDark ? '#1a2a40' : '#dce8fd'};display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">🔄</div>
            <div style="flex:1;">
              <div style="font-size:15px;font-weight:400;color:${txtMain};">Cambiar de bando</div>
              <div style="font-size:12px;color:${txtSub};margin-top:1px;">Cuesta 🪙 100 monedas</div>
            </div>
            <div style="color:${isDark ? '#636366' : '#c7c7cc'};font-size:20px;line-height:1;">›</div>
          </div>`
        )}

        ${mkLabel('Audio')}
        ${mkCard(mkRow(
          isDark ? '#0d2a3a' : '#d4eaf8',
          '🔊',
          'Efectos de sonido',
          'Clicks, logros, conquistas',
          mkToggle('stSound', soundOn),
          true
        ))}

        ${mkLabel('Idioma')}
        ${mkCard(`
          <div style="padding:0 16px;">
            <select id="stLang" style="width:100%;padding:12px 0;background:transparent;border:none;outline:none;font-size:15px;font-weight:400;color:${txtMain};cursor:pointer;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif;">
              ${langOptions}
            </select>
          </div>
        `)}

        <div style="text-align:center;padding:16px 0 20px;font-size:11px;color:${txtSub};">GOAT WAR · Creado por Santiago Quero</div>
      </div>
    </div>`;

  document.body.appendChild(overlay);

  function close() { overlay.remove(); }
  document.getElementById('settings-close-btn').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

  // Toggle tema
  document.getElementById('stTheme').addEventListener('change', function() {
    const dark = this.checked;
    const onC = '#34c759', offC = isDark ? '#39393d' : '#e5e5ea';
    document.getElementById('stThemeT').style.background = dark ? onC : offC;
    document.getElementById('stThemeK').style.left = dark ? '22px' : '2px';
    if (typeof applyTheme === 'function') applyTheme(dark);
    showToast(dark ? '🌙 Modo oscuro' : '☀️ Modo claro', 'info');
  });

  // Toggle sonido
  document.getElementById('stSound').addEventListener('change', function() {
    const on = this.checked;
    const onC = '#34c759', offC = isDark ? '#39393d' : '#e5e5ea';
    document.getElementById('stSoundT').style.background = on ? onC : offC;
    document.getElementById('stSoundK').style.left = on ? '22px' : '2px';
    localStorage.setItem('gw_sound', on ? 'on' : 'off');
    if (window.Howler) { Howler.mute(!on); if (window.SFX?.bgMusic) on ? SFX.bgMusic.play() : SFX.bgMusic.pause(); }
    showToast(on ? '🔊 Sonido activado' : '🔇 Silenciado', 'info');
  });

  // Cambiar equipo
  document.getElementById('settings-team-switch-btn').addEventListener('click', () => {
    close();
    setTimeout(() => { if (typeof openTeamSwitch === 'function') openTeamSwitch(); }, 150);
  });

  // Idioma
  document.getElementById('stLang').addEventListener('change', e => {
    localStorage.setItem('gw_lang', e.target.value);
    if (typeof applyLang === 'function') applyLang();
    showToast('Idioma cambiado', 'info');
  });
};

/* ── FIX: Re-inyectar botón de ajustes ── */
(function fixSettingsButton() {
  function injectBtn() {
    if (document.getElementById('btn-settings')) return;
    const actions = document.querySelector('.game-nav__actions');
    if (!actions) return;
    const btn = document.createElement('button');
    btn.id = 'btn-settings';
    btn.className = 'game-nav__panel-toggle';
    btn.style.cssText = 'display:block;font-size:17px;padding:6px 10px;';
    btn.textContent = '⚙️';
    btn.title = 'Configuración';
    btn.addEventListener('click', () => {
      if (typeof openSettings === 'function') openSettings();
    });
    actions.appendChild(btn);
  }

  // Intentar en cuanto el DOM esté listo
  document.addEventListener('DOMContentLoaded', injectBtn);

  // Y también al arrancar el juego por si acaso
  const _orig = window.bootGame;
  window.bootGame = function() {
    _orig.apply(this, arguments);
    setTimeout(injectBtn, 600);
    setTimeout(injectBtn, 1500);
  };
})();

/* ── FIX: applyTheme global ── */
window.applyTheme = function(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  localStorage.setItem('gw_theme', dark ? 'dark' : 'light');
  const btn = document.getElementById('btn-settings');
  if (btn) btn.title = dark ? 'Modo oscuro activo' : 'Modo claro activo';
};

/* Aplicar tema guardado al cargar */
(function() {
  const saved = localStorage.getItem('gw_theme');
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  window.applyTheme(dark);
})();

/* ══ SISTEMA DE IDIOMAS — Google Translate API (reactivo) ══ */

const SELECTORES_LANG = [
  '.game-nav__logo',
  '.countdown-bar__label', '.countdown-bar__end', '.countdown-unit__lbl',
  '.global-bar__title',
  '.sidebar-panel__title',
  '.stats-list__label',
  '.leaderboard-tab',
  '#btn-refresh-leaderboard',
  '.focus-bonus',
  '#tt-focus-btn',
  '.map-loading-msg',
  '.modal__title', '.modal__body', '.modal__bonus',
  '#conquest-close-btn', '#war-defend-btn', '#war-ignore-btn', '#logros-close-btn',
  '.gbn-item__label',
  '.logro-item__name', '.logro-item__desc',
  '.mision-card__name', '.mision-card__desc',
  '.misiones-all-done__text', '.misiones-all-done__sub', '.misiones-all-done__btn',
  '.misiones-reward-bar__label',
  '.taunt-box',
  '.team-card__name', '.team-card__alias', '.team-card__cta',
  '.welcome__tagline', '.welcome__choose', '.welcome__disclaimer', '.welcome__label',
  '.splash__sub',
  '.mobile-click-btn__label',
];

/* Guarda el texto español original en data-lang-orig antes de traducir */
function _langSaveOriginals() {
  const chatContainer = document.getElementById('chat-list');
  const chatInput     = document.getElementById('chat-input');
  SELECTORES_LANG.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (chatContainer && chatContainer.contains(el)) return;
      if (chatInput && chatInput === el) return;
      if (!el.dataset.langOrig) {
        const txt = el.textContent.trim();
        if (txt && txt.length > 1) el.dataset.langOrig = txt;
      }
    });
  });
}

/* Restaura todos los textos originales (vuelta a español) */
function _langRestore() {
  SELECTORES_LANG.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (el.dataset.langOrig) el.textContent = el.dataset.langOrig;
    });
  });
  const chatInput = document.getElementById('chat-input');
  if (chatInput) chatInput.placeholder = 'Escribe algo…';
}

window.applyLang = async function() {
  const lang = localStorage.getItem('gw_lang') || 'es';

  // Siempre guardar los originales primero (por si hay elementos nuevos)
  _langSaveOriginals();

  if (lang === 'es') {
    _langRestore();
    return;
  }

  const chatContainer = document.getElementById('chat-list');
  const chatInput     = document.getElementById('chat-input');

  // Recopilar nodos usando el texto ORIGINAL guardado
  const nodos = [];
  SELECTORES_LANG.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (chatContainer && chatContainer.contains(el)) return;
      if (chatInput && chatInput === el) return;
      const txt = el.dataset.langOrig || el.textContent.trim();
      if (txt && txt.length > 1) nodos.push({ el, txt });
    });
  });

  if (!nodos.length) return;

  try {
    const textos = nodos.map(n => n.txt);
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=${lang}&dt=t&q=${encodeURIComponent(textos.join('\n||||\n'))}`;
    const res  = await fetch(url);
    const data = await res.json();

    const traducido = data[0].map(t => t[0]).join('').split('\n||||\n');
    traducido.forEach((txt, i) => {
      if (nodos[i] && txt) nodos[i].el.textContent = txt.trim();
    });

    // Placeholder del input de chat
    if (chatInput) {
      const phUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=${lang}&dt=t&q=${encodeURIComponent('Escribe algo…')}`;
      const phRes  = await fetch(phUrl);
      const phData = await phRes.json();
      chatInput.placeholder = phData[0][0][0];
    }

    console.log('✅ Traducción aplicada:', lang);
  } catch(e) {
    console.warn('⚠️ Error traduciendo:', e);
  }
};

// Aplicar al cargar el juego
const _origBootLang = window.bootGame;
window.bootGame = function() {
  _origBootLang.apply(this, arguments);
  setTimeout(window.applyLang, 1500);
};

/* ══════════════════════════════════════════════════════════
   GOAT WAR · BANNER PATCH v2
   ➜ Pegar al FINAL de goat_war.js
   
   Los efectos neón (glow, chispas, velocidad) solo se
   activan en modo oscuro. En modo claro se aplican versiones
   suaves y limpias.
══════════════════════════════════════════════════════════ */

(function initBannerPatch() {

  /* ── Detectar modo actual ── */
  function isDark() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  /* ══════════════════════════════════════════════════════
     1. PARCHAR updateGlobalBar
  ══════════════════════════════════════════════════════ */
  const _origUpdateGlobalBar = window.updateGlobalBar;
  window.updateGlobalBar = function () {
    _origUpdateGlobalBar.call(this);

    const fillEl = document.getElementById('global-fill-messi');
    if (!fillEl) return;
    const b = parseFloat(fillEl.style.width) || 50;

    if (isDark()) {
      neonUpdateGlow(b);
      neonUpdatePctGlow(b);
      neonUpdateEnergySpeed(b);
    } else {
      lightUpdateGlow(b);
      lightUpdatePctLabels(b);
    }

    updateDots(b);
    updateDivider(b);
  };

  /* ══════════════════════════════════════════════════════
     2. EFECTOS MODO OSCURO — neón
  ══════════════════════════════════════════════════════ */

  function neonUpdateGlow(b) {
    const glow = document.getElementById('neon-track-glow');
    if (!glow) return;
    const diff = Math.abs(b - 50);
    const str  = Math.min(diff / 32, 1);
    if (b > 50) {
      glow.style.boxShadow = `0 0 ${4 + str*18}px rgba(0,200,255,${0.08 + str*0.5}), 0 0 ${10 + str*38}px rgba(0,200,255,${0.04 + str*0.22})`;
      glow.style.border    = `1px solid rgba(0,200,255,${0.08 + str*0.38})`;
    } else {
      glow.style.boxShadow = `0 0 ${4 + str*18}px rgba(255,30,60,${0.08 + str*0.5}), 0 0 ${10 + str*38}px rgba(255,30,60,${0.04 + str*0.22})`;
      glow.style.border    = `1px solid rgba(255,30,60,${0.08 + str*0.38})`;
    }
  }

  function neonUpdatePctGlow(b) {
    const r    = 100 - b;
    const diff = Math.abs(b - 50);
    const str  = Math.min(diff / 32, 1);
    const lblB = document.querySelector('.global-bar__label--diez');
    const lblR = document.querySelector('.global-bar__label--siete');
    if (!lblB || !lblR) return;

    if (b > r) {
      lblB.style.textShadow = `0 0 ${6+str*18}px #00c8ff, 0 0 ${16+str*44}px rgba(0,200,255,${0.3+str*0.7})`;
      lblB.style.fontSize   = `clamp(12px,1.8vw,${13+str*3}px)`;
      lblR.style.textShadow = `0 0 3px #ff2040`;
      lblR.style.fontSize   = `clamp(11px,1.6vw,13px)`;
    } else {
      lblR.style.textShadow = `0 0 ${6+str*18}px #ff2040, 0 0 ${16+str*44}px rgba(255,30,60,${0.3+str*0.7})`;
      lblR.style.fontSize   = `clamp(12px,1.8vw,${13+str*3}px)`;
      lblB.style.textShadow = `0 0 3px #00c8ff`;
      lblB.style.fontSize   = `clamp(11px,1.6vw,13px)`;
    }
  }

  function neonUpdateEnergySpeed(b) {
    const blueAdv = Math.max(0, b - 50) / 32;
    const redAdv  = Math.max(0, (100-b) - 50) / 32;
    const blueDur = Math.max(0.6, 1.8 - blueAdv * 1.2).toFixed(2) + 's';
    const redDur  = Math.max(0.6, 1.8 - redAdv  * 1.2).toFixed(2) + 's';

    let styleEl = document.getElementById('neon-speed-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'neon-speed-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `
      .global-bar__fill--diez::after  { animation-duration: ${blueDur} !important; }
      .global-bar__fill--siete::after { animation-duration: ${redDur}  !important; }
    `;
  }

  /* ══════════════════════════════════════════════════════
     3. EFECTOS MODO CLARO — suaves
  ══════════════════════════════════════════════════════ */

  function lightUpdateGlow(b) {
    const glow = document.getElementById('neon-track-glow');
    if (!glow) return;
    const diff = Math.abs(b - 50);
    const str  = Math.min(diff / 40, 1);
    if (b > 50) {
      glow.style.boxShadow = `0 2px ${6 + str*10}px rgba(0,100,200,${0.06 + str*0.18}), 0 0 ${8 + str*14}px rgba(0,100,200,${0.04 + str*0.1})`;
      glow.style.border    = `1px solid rgba(0,100,200,${0.1 + str*0.2})`;
    } else {
      glow.style.boxShadow = `0 2px ${6 + str*10}px rgba(200,0,40,${0.06 + str*0.18}), 0 0 ${8 + str*14}px rgba(200,0,40,${0.04 + str*0.1})`;
      glow.style.border    = `1px solid rgba(200,0,40,${0.1 + str*0.2})`;
    }
  }

  function lightUpdatePctLabels(b) {
    const r    = 100 - b;
    const diff = Math.abs(b - 50);
    const str  = Math.min(diff / 40, 1);
    const lblB = document.querySelector('.global-bar__label--diez');
    const lblR = document.querySelector('.global-bar__label--siete');
    if (!lblB || !lblR) return;

    if (b > r) {
      lblB.style.textShadow = `0 1px ${4+str*8}px rgba(0,100,200,${0.2+str*0.4})`;
      lblB.style.fontSize   = `clamp(12px,1.8vw,${13+str*2}px)`;
      lblR.style.textShadow = `none`;
      lblR.style.fontSize   = `clamp(11px,1.6vw,13px)`;
    } else {
      lblR.style.textShadow = `0 1px ${4+str*8}px rgba(200,0,40,${0.2+str*0.4})`;
      lblR.style.fontSize   = `clamp(12px,1.8vw,${13+str*2}px)`;
      lblB.style.textShadow = `none`;
      lblB.style.fontSize   = `clamp(11px,1.6vw,13px)`;
    }
  }

  /* ══════════════════════════════════════════════════════
     4. COMPARTIDOS (dots y divisor)
  ══════════════════════════════════════════════════════ */

  function updateDots(b) {
    const blueDots = Math.round(b / 10);
    for (let i = 0; i < 10; i++) {
      const d = document.getElementById('ndot' + i);
      if (!d) continue;
      d.className = 'neon-dot ' + (i < blueDots ? 'blue-on' : 'red-on');
    }
  }

  function updateDivider(b) {
    const divider = document.getElementById('neon-divider');
    if (divider) divider.style.left = b + '%';
  }

  /* ══════════════════════════════════════════════════════
     7. CARGAR FUENTE ORBITRON
  ══════════════════════════════════════════════════════ */
  function loadOrbitron() {
    if (document.getElementById('orbitron-font')) return;
    const link = document.createElement('link');
    link.id   = 'orbitron-font';
    link.rel  = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&display=swap';
    document.head.appendChild(link);
  }

  /* ══════════════════════════════════════════════════════
     8. REACCIONAR A CAMBIOS DE TEMA (cuando el usuario
        cambia el modo desde Configuración)
  ══════════════════════════════════════════════════════ */
  const _origApplyTheme = window.applyTheme;
  window.applyTheme = function (dark) {
    if (_origApplyTheme) _origApplyTheme.call(this, dark);

    // Limpiar estilos inline del glow al cambiar modo
    const glow = document.getElementById('neon-track-glow');
    if (glow) {
      glow.style.boxShadow = '';
      glow.style.border    = '';
    }

    // Limpiar estilos inline de los labels
    const lblB = document.querySelector('.global-bar__label--diez');
    const lblR = document.querySelector('.global-bar__label--siete');
    if (lblB) { lblB.style.textShadow = ''; lblB.style.fontSize = ''; }
    if (lblR) { lblR.style.textShadow = ''; lblR.style.fontSize = ''; }

    // Forzar actualización visual inmediata
    if (typeof updateGlobalBar === 'function') {
      setTimeout(updateGlobalBar, 50);
    }
  };

  /* ══════════════════════════════════════════════════════
     9. ARRANCAR CON EL JUEGO
  ══════════════════════════════════════════════════════ */
  const _origBoot = window.bootGame;
  window.bootGame = function () {
    _origBoot.apply(this, arguments);
    loadOrbitron();
  };

  console.log('✅ Banner Patch v2 cargado — dark: neón | light: clean');
})();

/* ══════════════════════════════════════════════════════════
   GOAT WAR · COMBO SYSTEM — Clicks Rítmicos
   x2 (5 clicks), x3 (10 clicks), x5 (20 clicks rítmicos)
   ➜ Pegar al FINAL de goat_war.js
══════════════════════════════════════════════════════════ */

(function initComboSystem() {

  /* ── Estado del combo ────────────────────────────────── */
  const COMBO = {
    count:       0,       // clicks consecutivos en ritmo
    lastClick:   0,       // timestamp del último click
    multiplier:  1,       // multiplicador actual (1,2,3,5)
    decayTimer:  null,    // timer de reset
    WINDOW:      600,     // ms máximos entre clicks para mantener combo
    DECAY:       1200,    // ms sin click antes de resetear
  };

  /* ── CSS del HUD de combo ────────────────────────────── */
  (function injectComboCSS() {
    if (document.getElementById('combo-system-css')) return;
    const s = document.createElement('style');
    s.id = 'combo-system-css';
    s.textContent = `
      /* ── HUD flotante de combo ── */
      #combo-hud {
        position: fixed;
        top: 62px;
        left: 50%;
        transform: translateX(-50%) scale(0.8);
        z-index: 200;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.25s ease, transform 0.25s ease;
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }
      #combo-hud.visible {
        opacity: 1;
        transform: translateX(-50%) scale(1);
      }

      /* Multiplicador principal */
      .combo-multiplier {
        font-family: 'Bebas Neue', sans-serif;
        font-size: 52px;
        line-height: 1;
        letter-spacing: 2px;
        color: #fff;
        text-shadow:
          0 0 10px currentColor,
          0 0 30px currentColor,
          0 2px 4px rgba(0,0,0,0.5);
        animation: comboPulse 0.3s ease;
      }
      .combo-multiplier.x2 { color: #00ccff; text-shadow: 0 0 10px #00ccff, 0 0 30px #00ccff88; }
      .combo-multiplier.x3 { color: #ffcc00; text-shadow: 0 0 10px #ffcc00, 0 0 30px #ffcc0088; }
      .combo-multiplier.x5 { color: #ff4400; text-shadow: 0 0 10px #ff4400, 0 0 40px #ff440088; }

      @keyframes comboPulse {
        0%   { transform: scale(1.4); }
        100% { transform: scale(1); }
      }

      /* Barra de progreso */
      .combo-bar-wrap {
        width: 120px;
        height: 4px;
        background: rgba(255,255,255,0.2);
        border-radius: 2px;
        overflow: hidden;
      }
      .combo-bar-fill {
        height: 100%;
        border-radius: 2px;
        transition: width 0.1s ease;
        background: #fff;
      }
      .combo-bar-fill.x2 { background: #00ccff; }
      .combo-bar-fill.x3 { background: #ffcc00; }
      .combo-bar-fill.x5 { background: #ff4400; }

      /* Label "COMBO x3" */
      .combo-label {
        font-family: 'Barlow Condensed', sans-serif;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: rgba(255,255,255,0.7);
      }

      /* Notificación de nuevo nivel */
      .combo-level-toast {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        z-index: 300;
        font-family: 'Bebas Neue', sans-serif;
        font-size: 80px;
        letter-spacing: 4px;
        color: #fff;
        text-shadow: 0 0 30px currentColor, 0 0 80px currentColor;
        pointer-events: none;
        animation: comboLevelAnim 0.9s ease-out forwards;
      }
      .combo-level-toast.x2 { color: #00ccff; }
      .combo-level-toast.x3 { color: #ffcc00; }
      .combo-level-toast.x5 { color: #ff4400; }

      @keyframes comboLevelAnim {
        0%   { transform: translate(-50%, -50%) scale(0);   opacity: 0; }
        20%  { transform: translate(-50%, -50%) scale(1.3); opacity: 1; }
        60%  { transform: translate(-50%, -50%) scale(1);   opacity: 1; }
        100% { transform: translate(-50%, -60%) scale(0.8); opacity: 0; }
      }

      /* Partícula de score con combo */
      .combo-score-pop {
        position: absolute;
        font-family: 'Bebas Neue', sans-serif;
        font-size: 32px;
        pointer-events: none;
        z-index: 55;
        animation: comboScorePop 0.7s ease-out forwards;
        white-space: nowrap;
        text-shadow: 0 2px 8px rgba(0,0,0,0.5);
      }
      @keyframes comboScorePop {
        0%   { opacity: 1; transform: translateY(0)    scale(1);   }
        100% { opacity: 0; transform: translateY(-80px) scale(1.5); }
      }
    `;
    document.head.appendChild(s);
  })();

  /* ── Crear HUD ───────────────────────────────────────── */
  function createComboHUD() {
    if (document.getElementById('combo-hud')) return;
    const hud = document.createElement('div');
    hud.id = 'combo-hud';
    hud.innerHTML = `
      <div class="combo-label" id="combo-label">COMBO</div>
      <div class="combo-multiplier x2" id="combo-multiplier">x2</div>
      <div class="combo-bar-wrap">
        <div class="combo-bar-fill x2" id="combo-bar-fill" style="width:0%"></div>
      </div>
    `;
    document.body.appendChild(hud);
  }

  /* ── Obtener multiplicador según combo count ─────────── */
  function getMultiplier(count) {
    if (count >= 20) return 5;
    if (count >= 10) return 3;
    if (count >= 5)  return 2;
    return 1;
  }

  /* ── Clase CSS según multiplicador ──────────────────── */
  function multClass(m) {
    if (m === 5) return 'x5';
    if (m === 3) return 'x3';
    return 'x2';
  }

  /* ── Mostrar notificación de nivel nuevo ─────────────── */
  let lastNotifiedMult = 1;
  function showComboLevelToast(mult) {
    if (mult === lastNotifiedMult) return;
    lastNotifiedMult = mult;
    const el = document.createElement('div');
    el.className = `combo-level-toast ${multClass(mult)}`;
    el.textContent = `x${mult}`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 950);

    // Sonido si está disponible
    if (window.SFX) SFX.play('streak');
  }

  /* ── Actualizar HUD ──────────────────────────────────── */
  function updateHUD() {
    const hud  = document.getElementById('combo-hud');
    const mult = document.getElementById('combo-multiplier');
    const bar  = document.getElementById('combo-bar-fill');
    const lbl  = document.getElementById('combo-label');
    if (!hud || !mult || !bar) return;

    const m = COMBO.multiplier;

    if (m <= 1 && COMBO.count < 3) {
      hud.classList.remove('visible');
      return;
    }

    hud.classList.add('visible');

    // Calcular progreso hacia el siguiente nivel
    let pct, nextTarget;
    if      (COMBO.count < 5)  { pct = (COMBO.count / 5)  * 100; nextTarget = 5; }
    else if (COMBO.count < 10) { pct = ((COMBO.count - 5)  / 5)  * 100; nextTarget = 10; }
    else if (COMBO.count < 20) { pct = ((COMBO.count - 10) / 10) * 100; nextTarget = 20; }
    else                       { pct = 100; nextTarget = 20; }

    // Actualizar clase del multiplicador
    const cls = multClass(m);
    mult.className = `combo-multiplier ${cls}`;
    mult.textContent = m > 1 ? `x${m}` : '';
    bar.className = `combo-bar-fill ${cls}`;
    bar.style.width = pct + '%';
    lbl.textContent = m > 1 ? `COMBO` : `${COMBO.count}/${nextTarget}`;
  }

  /* ── Mostrar pop con info del combo ──────────────────── */
  function showComboScorePop(cx, cy, val, mult) {
    if (!cx) return;
    const el = document.createElement('div');
    el.className = 'combo-score-pop';

    const colors = { 2: '#00ccff', 3: '#ffcc00', 5: '#ff4400' };
    el.style.color = colors[mult] || '#fff';
    el.style.left = (cx - 20) + 'px';
    el.style.top  = (cy - 30) + 'px';
    el.textContent = `+${val} x${mult}`;

    document.getElementById('click-particles')?.appendChild(el);
    setTimeout(() => el.remove(), 700);
  }

  /* ── Resetear combo ──────────────────────────────────── */
  function resetCombo() {
    COMBO.count      = 0;
    COMBO.multiplier = 1;
    lastNotifiedMult = 1;
    updateHUD();
    const hud = document.getElementById('combo-hud');
    if (hud) hud.classList.remove('visible');
  }

  /* ── Parchear applyClick ─────────────────────────────── */
  const _origApply = window.applyClick;
  window.applyClick = function(cx, cy, countryId, multi) {
    const now = Date.now();
    const gap = now - COMBO.lastClick;

    // Solo contar clicks manuales (cx !== null) sobre un país
    if (cx !== null && countryId) {
      if (gap <= COMBO.WINDOW || COMBO.count === 0) {
        // Click rítmico — incrementar combo
        COMBO.count++;
        COMBO.lastClick = now;

        const newMult = getMultiplier(COMBO.count);

        // Notificar nuevo nivel
        if (newMult > COMBO.multiplier) {
          showComboLevelToast(newMult);
        }
        COMBO.multiplier = newMult;

      } else {
        // Romper combo (tardó demasiado)
        COMBO.count      = 1;
        COMBO.multiplier = 1;
        lastNotifiedMult = 1;
        COMBO.lastClick  = now;
      }

      // Reiniciar decay timer
      if (COMBO.decayTimer) clearTimeout(COMBO.decayTimer);
      COMBO.decayTimer = setTimeout(resetCombo, COMBO.DECAY);
      updateHUD();
    }

    // El multiplicador SOLO aplica a clicks manuales (cx !== null)
const effectiveMulti = cx !== null
  ? (multi || 1) * COMBO.multiplier
  : (multi || 1); // autoclick, airstrike, defensa → sin bonus

_origApply.call(this, cx, cy, countryId, effectiveMulti);

// Pop visual solo en clicks manuales con combo activo
if (cx !== null && COMBO.multiplier > 1) {
  showComboScorePop(cx, cy, effectiveMulti, COMBO.multiplier);
}
  };

  /* ── Arrancar con el juego ───────────────────────────── */
  const _origBoot = window.bootGame;
  window.bootGame = function() {
    _origBoot.apply(this, arguments);
    setTimeout(createComboHUD, 500);
  };

  console.log('✅ Combo System cargado — x2(5), x3(10), x5(20) clicks rítmicos');
})();