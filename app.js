const AUTH_ENDPOINT = "";
const SESSION_KEY = "ve_trailfit_session_v1";
const PROGRESS_KEY = "ve_trailfit_progress_v1";
const LANG_KEY = "ve_trailfit_lang_v1";

const EXERCISE_IMAGES = {
  squat: "./squat.png",
  lunge: "./lunge.png",
  pushup: "./pushup.png",
  plank: "./plank.png",
  birddog: "./birddog.png",
  jacks: "./jumping-jacks.png"
};

const I18N = {
  es: {
    gateEyebrow: "Beneficio exclusivo",
    gateTitle: "Activa tu acceso con Explorers Pass",
    gateDesc: "Ingresa el correo registrado en VExplorers y el código alfanumérico fijo de tu tarjeta.",
    emailLabel: "Correo electrónico",
    codeLabel: "Código fijo de beneficios",
    enterBtn: "Entrar a VE-TrailFit",
    getPassLink: "¿Aún no tienes tu Explorers Pass? Consíguelo gratis",
    appEyebrow: "Plan semanal outdoor",
    appTitle: "Entrena en casa para el fin de semana",
    logoutBtn: "Cambiar cuenta",
    restLabel: "Descanso",
    skipBtn: "Saltar",
    verifying: "Verificando credencial...",
    invalid: "No pudimos validar ese correo y código. Revisa tu Explorers Pass.",
    musclesLabel: "Músculos clave",
    setPrefix: "Serie",
    tempoLabel: "Ritmo: 3s control · 1s empuje"
  },
  en: {
    gateEyebrow: "Exclusive benefit",
    gateTitle: "Activate access with Explorers Pass",
    gateDesc: "Enter the email registered in VExplorers and the fixed alphanumeric code from your card.",
    emailLabel: "Email address",
    codeLabel: "Fixed benefits code",
    enterBtn: "Enter VE-TrailFit",
    getPassLink: "Don't have your Explorers Pass yet? Get it free",
    appEyebrow: "Weekly outdoor plan",
    appTitle: "Train at home for the weekend",
    logoutBtn: "Switch account",
    restLabel: "Rest",
    skipBtn: "Skip",
    verifying: "Verifying pass...",
    invalid: "We couldn't validate that email and code. Check your Explorers Pass.",
    musclesLabel: "Key muscles",
    setPrefix: "Set",
    tempoLabel: "Tempo: 3s control · 1s drive"
  }
};

function exerciseMedia(ex, altText) {
  const src = EXERCISE_IMAGES[ex.img] || EXERCISE_IMAGES.squat;
  const zones = ex.zones[lang] || [];
  const chips = zones
    .map((z, idx) => `<button type="button" class="zone-chip ${idx === 0 ? "active" : ""}" data-zone="${z}">${z}</button>`)
    .join("");
  return `
    <div class="media-stack">
      <div class="media-frame anim-${ex.anim || "squat"} variant-${ex.variant || "base"}">
        <img class="exercise-img" src="${src}" alt="${altText}" loading="lazy" />
        <span class="muscle-beacon" aria-hidden="true"></span>
        <span class="tempo-pill">${t("tempoLabel")}</span>
      </div>
      <div class="zone-chips" role="group" aria-label="${t("musclesLabel")}">${chips}</div>
    </div>
  `;
}

const PLAN = [
  {
    id: "d1",
    tab: { es: "Día 1 · Piernas", en: "Day 1 · Legs" },
    title: { es: "Tren Inferior y Potencia", en: "Lower Body & Power" },
    desc: {
      es: "Base para subidas con mochila y frenado seguro en bajadas técnicas.",
      en: "Foundation for uphill climbs with a pack and controlled descents."
    },
    tags: { es: ["Senderismo", "Trekking", "Rodillas"], en: ["Hiking", "Trekking", "Knees"] },
    exercises: [
      {
        id: "squat",
        img: "squat",
        anim: "squat",
        variant: "base",
        zones: { es: ["Cuádriceps", "Glúteos", "Core"], en: ["Quads", "Glutes", "Core"] },
        name: { es: "Sentadilla controlada", en: "Controlled Squat" },
        muscles: { es: "Cuádriceps y glúteos", en: "Quads & glutes" },
        how: {
          es: "Baja en 3 segundos manteniendo el pecho arriba y empuja con los talones.",
          en: "Lower for 3 seconds with your chest up, then drive through your heels."
        },
        sets: 4,
        reps: { es: "12 reps", en: "12 reps" }
      },
      {
        id: "lunge",
        img: "lunge",
        anim: "lunge",
        variant: "base",
        zones: { es: ["Glúteos", "Cuádriceps", "Estabilidad"], en: ["Glutes", "Quads", "Balance"] },
        name: { es: "Zancada atrás alterna", en: "Alternating Reverse Lunge" },
        muscles: { es: "Glúteos, cuádriceps y estabilidad", en: "Glutes, quads & balance" },
        how: {
          es: "Da un paso largo hacia atrás sin golpear la rodilla y vuelve firme.",
          en: "Step back smoothly without slamming the knee and return tall."
        },
        sets: 3,
        reps: { es: "10 por pierna", en: "10 per leg" }
      }
    ]
  },
  {
    id: "d2",
    tab: { es: "Día 2 · Superior", en: "Day 2 · Upper" },
    title: { es: "Empuje y Postura", en: "Push & Posture" },
    desc: {
      es: "Fuerza para paleada en kayak, agarre y alivio de postura de oficina.",
      en: "Strength for kayak strokes, grip, and desk-posture relief."
    },
    tags: { es: ["Kayak", "Escalada", "Antioficina"], en: ["Kayaking", "Climbing", "Anti-desk"] },
    exercises: [
      {
        id: "pushup",
        img: "pushup",
        anim: "pushup",
        variant: "base",
        zones: { es: ["Pecho", "Hombros", "Tríceps"], en: ["Chest", "Shoulders", "Triceps"] },
        name: { es: "Flexiones (o inclinadas)", en: "Push-ups (or incline)" },
        muscles: { es: "Pecho, hombros y tríceps", en: "Chest, shoulders & triceps" },
        how: {
          es: "Cuerpo en línea recta; usa una mesa o pared si estás empezando.",
          en: "Keep a straight body line; use a desk or wall to scale."
        },
        sets: 4,
        reps: { es: "10 reps", en: "10 reps" }
      },
      {
        id: "ytw",
        img: "pushup",
        anim: "scapula",
        variant: "scapula",
        zones: { es: ["Escápulas", "Trapecio medio", "Postura"], en: ["Scapulae", "Mid traps", "Posture"] },
        name: { es: "Activación escapular Y-T-W", en: "Y-T-W Scapular Activation" },
        muscles: { es: "Espalda alta y hombros", en: "Upper back & shoulders" },
        how: {
          es: "De pie o inclinado, junta omóplatos dibujando las letras Y, T y W.",
          en: "Standing or hinged, squeeze shoulder blades through Y, T, and W."
        },
        sets: 3,
        reps: { es: "12 ciclos", en: "12 cycles" }
      }
    ]
  },
  {
    id: "d3",
    tab: { es: "Día 3 · Core", en: "Day 3 · Core" },
    title: { es: "Core y Zona Lumbar", en: "Core & Lower Back" },
    desc: {
      es: "Estabilidad central para cargar mochila y transferir fuerza al palear.",
      en: "Midline stability for carrying a pack and transferring paddling power."
    },
    tags: { es: ["Kayak", "Mochila", "Equilibrio"], en: ["Kayaking", "Backpacking", "Balance"] },
    exercises: [
      {
        id: "plank",
        img: "plank",
        anim: "plank",
        variant: "base",
        zones: { es: ["Abdomen", "Lumbar", "Hombros"], en: ["Abs", "Lower back", "Shoulders"] },
        name: { es: "Plancha frontal", en: "Front Plank" },
        muscles: { es: "Abdominales profundos y lumbar", en: "Deep abs & lower back" },
        how: {
          es: "Aprieta glúteos y abdomen sin dejar caer la cadera ni contener el aire.",
          en: "Brace glutes and abs without sagging hips or holding your breath."
        },
        sets: 4,
        reps: { es: "30 seg", en: "30 sec" }
      },
      {
        id: "birddog",
        img: "birddog",
        anim: "birddog",
        variant: "base",
        zones: { es: ["Anti-rotación", "Glúteo", "Espalda baja"], en: ["Anti-rotation", "Glutes", "Lower back"] },
        name: { es: "Bird-Dog", en: "Bird-Dog" },
        muscles: { es: "Core anti-rotación y espalda baja", en: "Anti-rotation core & spine" },
        how: {
          es: "Extiende brazo y pierna contrarios manteniendo la cadera estable.",
          en: "Extend opposite arm and leg while keeping your hips level."
        },
        sets: 3,
        reps: { es: "8 por lado", en: "8 per side" }
      }
    ]
  },
  {
    id: "d4",
    tab: { es: "Día 4 · Movilidad", en: "Day 4 · Mobility" },
    title: { es: "Caderas, Tobillos y Espalda", en: "Hips, Ankles & Back" },
    desc: {
      es: "Descompresión diaria tras horas sentado para evitar lesiones en terreno irregular.",
      en: "Daily decompression after sitting to prevent trail injuries."
    },
    tags: { es: ["Antioficina", "Prevención", "Escalada"], en: ["Anti-desk", "Injury-free", "Climbing"] },
    exercises: [
      {
        id: "hipflex",
        img: "lunge",
        anim: "mobility",
        variant: "hips",
        zones: { es: ["Flexores cadera", "Tobillos", "Psoas"], en: ["Hip flexors", "Ankles", "Psoas"] },
        name: { es: "Movilidad de cadera y tobillo", en: "Hip & Ankle Mobility" },
        muscles: { es: "Flexores de cadera y tobillos", en: "Hip flexors & ankles" },
        how: {
          es: "En zancada suave, empuja la rodilla hacia adelante sin levantar el talón.",
          en: "In a gentle lunge, glide the knee forward while keeping the heel down."
        },
        sets: 3,
        reps: { es: "40 seg por lado", en: "40 sec per side" }
      }
    ]
  },
  {
    id: "d5",
    tab: { es: "Día 5 · Cardio", en: "Day 5 · Cardio" },
    title: { es: "Resistencia Outdoor", en: "Outdoor Endurance" },
    desc: {
      es: "Cuerpo completo a ritmo ágil para llegar listo al fin de semana.",
      en: "Full-body pacing to arrive ready for weekend adventures."
    },
    tags: { es: ["Trail", "Resistencia", "Full Body"], en: ["Trail", "Endurance", "Full Body"] },
    exercises: [
      {
        id: "jj",
        img: "jacks",
        anim: "jacks",
        variant: "base",
        zones: { es: ["Cardio", "Hombros", "Gemelos"], en: ["Cardio", "Shoulders", "Calves"] },
        name: { es: "Jumping Jacks (o paso lateral)", en: "Jumping Jacks (or step-out)" },
        muscles: { es: "Cardio, hombros y gemelos", en: "Cardio, shoulders & calves" },
        how: {
          es: "Mantén ritmo constante y aterrizaje suave; usa paso lateral sin impacto.",
          en: "Keep a steady pace and soft landings; step out for low impact."
        },
        sets: 4,
        reps: { es: "45 seg", en: "45 sec" }
      }
    ]
  }
];

let lang = localStorage.getItem(LANG_KEY) || "es";
let activeDay = "d1";
let progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
let restInterval = null;

function t(key) { return I18N[lang][key] || key; }

function applyLang() {
  document.documentElement.lang = lang;
  document.getElementById("btn-es").classList.toggle("active", lang === "es");
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  renderApp();
}

function normalizeEmail(v) { return v.trim().toLowerCase(); }
function normalizeCode(v) { return v.trim().toUpperCase().replace(/[^A-Z0-9-]/g, ""); }

async function verifyPass(email, code) {
  if (!AUTH_ENDPOINT) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && code.length >= 4;
    return { authorized: ok };
  }
  const res = await fetch(AUTH_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, code })
  });
  if (!res.ok) return { authorized: false };
  return res.json();
}

function startRest(seconds = 30) {
  clearInterval(restInterval);
  const bar = document.getElementById("rest-bar");
  const timer = document.getElementById("rest-timer");
  let remaining = seconds;
  bar.hidden = false;
  timer.textContent = `00:${String(remaining).padStart(2, "0")}`;
  restInterval = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(restInterval);
      bar.hidden = true;
      return;
    }
    timer.textContent = `00:${String(remaining).padStart(2, "0")}`;
  }, 1000);
}

function toggleSet(exId, setIndex) {
  const key = `${activeDay}_${exId}_${setIndex}`;
  progress[key] = !progress[key];
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  if (progress[key]) startRest(30);
  renderDay();
}

function renderDay() {
  const day = PLAN.find((d) => d.id === activeDay) || PLAN[0];
  const tabs = document.getElementById("day-tabs");
  tabs.innerHTML = PLAN.map((d) =>
    `<button type="button" class="day-tab ${d.id === day.id ? "active" : ""}" data-day="${d.id}">${d.tab[lang]}</button>`
  ).join("");
  tabs.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDay = btn.dataset.day;
      renderDay();
    });
  });

  document.getElementById("day-summary").innerHTML = `
    <h2>${day.title[lang]}</h2>
    <p class="muted" style="margin-bottom:0">${day.desc[lang]}</p>
    <div class="badges">${day.tags[lang].map((tag) => `<span class="badge">${tag}</span>`).join("")}</div>
  `;

  const list = document.getElementById("exercises-list");
  list.innerHTML = day.exercises.map((ex) => {
    const setsHtml = Array.from({ length: ex.sets }, (_, i) => {
      const done = Boolean(progress[`${day.id}_${ex.id}_${i}`]);
      return `<button type="button" class="set-btn ${done ? "done" : ""}" data-ex="${ex.id}" data-i="${i}">${t("setPrefix")} ${i + 1} · ${ex.reps[lang]} ${done ? "✓" : ""}</button>`;
    }).join("");
    return `
      <article class="card exercise-card">
        <div class="svg-box">${exerciseMedia(ex, ex.name[lang])}</div>
        <div>
          <p class="eyebrow">${t("musclesLabel")}: ${ex.muscles[lang]}</p>
          <h2>${ex.name[lang]}</h2>
          <p class="muted" style="margin-bottom:0">${ex.how[lang]}</p>
          <div class="sets-grid">${setsHtml}</div>
        </div>
      </article>
    `;
  }).join("");

  list.querySelectorAll(".zone-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const group = chip.closest(".zone-chips");
      group.querySelectorAll(".zone-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  list.querySelectorAll(".set-btn").forEach((btn) => {
    btn.addEventListener("click", () => toggleSet(btn.dataset.ex, Number(btn.dataset.i)));
  });
}

function renderApp() {
  const session = localStorage.getItem(SESSION_KEY);
  document.getElementById("gate-view").hidden = Boolean(session);
  document.getElementById("app-view").hidden = !session;
  if (session) renderDay();
}

document.getElementById("btn-es").addEventListener("click", () => {
  lang = "es"; localStorage.setItem(LANG_KEY, lang); applyLang();
});
document.getElementById("btn-en").addEventListener("click", () => {
  lang = "en"; localStorage.setItem(LANG_KEY, lang); applyLang();
});

document.getElementById("unlock-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const statusEl = document.getElementById("gate-status");
  const email = normalizeEmail(document.getElementById("email").value);
  const code = normalizeCode(document.getElementById("code").value);
  statusEl.textContent = t("verifying");
  const res = await verifyPass(email, code);
  if (!res.authorized) {
    statusEl.textContent = t("invalid");
    return;
  }
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email, unlockedAt: Date.now() }));
  statusEl.textContent = "";
  renderApp();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  renderApp();
});

document.getElementById("rest-skip").addEventListener("click", () => {
  clearInterval(restInterval);
  document.getElementById("rest-bar").hidden = true;
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

applyLang();
