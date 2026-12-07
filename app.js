// Sebastian Uriarte Ramos | 13 de noviembre de 2026
// Presentación, sonido y despiece interactivo de Blue Launch.
'use strict';

const byId = (id) => document.getElementById(id);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const number = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1, minimumFractionDigits: 1 });

const effectsButtons = [byId('audio'), byId('event-effects')];
const effectsStatus = byId('effects-status');
const clickEffect = [
  [320, 760, .21, .14],
  [910, 460, .18, .08, .07],
];
const launchEffect = [
  [240, 68, .55, .23, 0, 'triangle'],
  [580, 1100, .45, .12, .03],
];
let audioContext;
let effectsOutput;
let soundOn = false;
let soundChoice = false;
let soundRevision = 0;

function setSound(enabled) {
  soundOn = enabled;
  soundRevision += 1;
  for (const button of effectsButtons) button.setAttribute('aria-pressed', String(enabled));
  effectsStatus.textContent = '';
  if (effectsOutput) effectsOutput.gain.value = enabled ? 1 : 0;
}

function scheduleTone(start, [from, to, duration, volume, delay = 0, type = 'sine']) {
  start += delay;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + .02);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  osc.connect(gain).connect(effectsOutput);
  osc.start(start);
  osc.stop(start + duration);
}

async function playEffect(notes, fromGesture = false) {
  if (!soundOn) return;
  const revision = soundRevision;
  const requestedAt = performance.now();
  try {
    if (fromGesture) {
      if (!audioContext || audioContext.state === 'closed') {
        const Context = window.AudioContext || window.webkitAudioContext;
        if (!Context) throw new Error('Web Audio is unavailable');
        audioContext = new Context();
        effectsOutput = audioContext.createGain();
        effectsOutput.connect(audioContext.destination);
      }
      if (audioContext.state !== 'running') await audioContext.resume();
    }
    if (audioContext?.state !== 'running' || revision !== soundRevision || performance.now() - requestedAt > 500) return;
    const start = audioContext.currentTime + .015;
    for (const note of notes) scheduleTone(start, note);
  } catch {
    if (revision === soundRevision) effectsStatus.textContent = 'No se pudieron reproducir los efectos de sonido.';
  }
}

for (const button of effectsButtons) {
  button.addEventListener('click', () => {
    soundChoice = true;
    setSound(!soundOn);
    if (soundOn) playEffect(clickEffect, true);
  });
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('.audio-controls, #event-effects, #lanzar, #quick-launch')) {
    playEffect(clickEffect, true);
  }
});

const eventClock = byId('contador').querySelector('.event-panel');
const eventDate = Date.parse(byId('contador').querySelector('time').dateTime);
const eventDigits = ['event-days', 'event-hours', 'event-minutes', 'event-seconds'].map(byId);
let previousSecond;

function tickVolume(rect, viewportHeight) {
  const distance = Math.abs(rect.top + rect.height / 2 - viewportHeight / 2);
  const radius = (viewportHeight + rect.height) / 2 + 100;
  const proximity = Math.max(0, 1 - distance / radius);
  return .032 * proximity ** 2;
}

function updateEventClock() {
  const remaining = Math.max(0, eventDate - Date.now());
  const seconds = Math.ceil(remaining / 1000);
  const changed = previousSecond !== undefined && seconds < previousSecond;
  previousSecond = seconds;

  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  eventDigits.forEach((element, index) => {
    element.textContent = String(values[index]).padStart(2, '0');
  });

  if (changed && soundOn && !document.hidden) {
    const volume = tickVolume(eventClock.getBoundingClientRect(), window.innerHeight);
    if (volume > .001) playEffect([[760, 490, .055, volume]]);
  }

  if (remaining > 0) {
    setTimeout(updateEventClock, (remaining % 1000 || 1000) + 12);
  } else {
    byId('event-status').textContent = 'Misión final realizada · 4 de diciembre de 2026 · Recuperación completa · Altura medida: 64 m.';
  }
}

updateEventClock();

const music = byId('ambient-music');
const musicToggle = byId('music-toggle');
const musicStatus = byId('music-status');
const updateMusicButton = () => {
  musicToggle.setAttribute('aria-pressed', String(!music.paused && !music.ended && !music.error));
};

music.addEventListener('playing', updateMusicButton);
music.addEventListener('pause', updateMusicButton);
music.addEventListener('ended', updateMusicButton);
music.addEventListener('error', updateMusicButton);
musicToggle.addEventListener('click', () => {
  musicStatus.textContent = '';
  if (!music.paused) {
    music.pause();
    updateMusicButton();
    return;
  }
  music.play().catch((error) => {
    if (error.name !== 'AbortError') {
      updateMusicButton();
      musicStatus.textContent = 'No se pudo reproducir la música. Vuelve a pulsar para intentarlo.';
    }
  });
});

const mascotMessages = [
  '¿Sabías que el apogeo es el punto más alto del vuelo? Ahí la velocidad vertical llega a cero.',
  'El paracaídas permitió un descenso controlado durante la misión final.',
  '¿Quieres ver dónde va el sensor? Selecciónalo en el despiece del cohete.',
  'Las gráficas de RPL muestran cómo cambian las fuerzas durante el vuelo.',
  'Las estrellas fugaces son meteoros. ¡Mira el cielo de la página y atrapa una con la vista!',
  'El motor deja de empujar y el cohete todavía sube un poco por inercia. ¡Fíjate en el cambio de fase!',
];
let mascotMessageIndex = 0;
byId('medusita').addEventListener('click', () => {
  byId('mascot-message').textContent = mascotMessages[mascotMessageIndex];
  mascotMessageIndex = (mascotMessageIndex + 1) % mascotMessages.length;
});

document.querySelectorAll('.fact button').forEach((button) => {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
  });
});

function sizeCanvas(canvas, context) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return [0, 0];
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return [width, height];
}

function drawRocket(context, x, y, angle, firing) {
  context.save();
  context.translate(x, y);
  context.rotate(angle);
  if (firing) {
    context.fillStyle = '#f6bb61';
    context.beginPath();
    context.moveTo(-2.5, 5); context.lineTo(0, 15); context.lineTo(2.5, 5); context.fill();
  }
  context.fillStyle = '#e7effb';
  context.beginPath();
  context.moveTo(0, -12); context.quadraticCurveTo(5, -6, 4, 3);
  context.lineTo(7, 7); context.lineTo(0, 5); context.lineTo(-7, 7);
  context.lineTo(-4, 3); context.quadraticCurveTo(-5, -6, 0, -12); context.fill();
  context.fillStyle = '#263e64';
  context.fillRect(-3.5, -.5, 7, 2.5);
  context.restore();
}

const sky = byId('cielo');
const skyCtx = sky.getContext('2d');
const stars = Array.from({ length: 160 }, (_, index) => {
  const bright = index % 13 === 0;
  return {
    x: Math.random(),
    y: Math.random(),
    size: bright ? 1.6 + Math.random() * .6 : .7 + Math.random() * .7,
    phase: Math.random() * Math.PI * 2,
    opacity: bright ? .68 : .24 + Math.random() * .28,
    color: index % 7 === 0 ? '#fff0ca' : '#d8e7ff',
  };
});
let sparks = [];
let lastSpark = 0;
let skyFrame;
let skyStart = 0;

document.addEventListener('pointermove', (event) => {
  const now = performance.now();
  if (reduced.matches || event.pointerType === 'touch' || now - lastSpark < 27) return;
  lastSpark = now;
  sparks.push({ x: event.clientX, y: event.clientY, time: now, dx: (Math.random() - .5) * 24 });
});

function renderSky(now) {
  if (!skyCtx) return;
  const [width, height] = sizeCanvas(sky, skyCtx);
  skyCtx.clearRect(0, 0, width, height);
  const time = (now - skyStart) / 1000;
  const staticSky = reduced.matches;
  for (const star of stars) {
    const x = star.x * width;
    const y = star.y * height;
    const twinkle = staticSky ? 0 : Math.sin(time * 1.15 + star.phase) * .10;
    skyCtx.fillStyle = star.color;
    if (star.size > 1.5) {
      skyCtx.globalAlpha = .10;
      skyCtx.beginPath();
      skyCtx.arc(x, y, star.size * 1.25, 0, Math.PI * 2);
      skyCtx.fill();
    }
    skyCtx.globalAlpha = star.opacity + twinkle;
    skyCtx.beginPath();
    skyCtx.arc(x, y, star.size / 2, 0, Math.PI * 2);
    skyCtx.fill();
  }
  skyCtx.globalAlpha = 1;
  if (staticSky) return;

  const meteorTime = time + 1.7;
  const meteor = meteorTime % 3.2;
  if (meteor < 1.35) {
    const lane = Math.floor(meteorTime / 3.2) % 3;
    const x = width * [.82, .62, .91][lane] - meteor * Math.min(240, width * .36);
    const y = height * [.13, .33, .22][lane] + meteor * 130;
    const trail = skyCtx.createLinearGradient(x, y, x + 100, y - 55);
    trail.addColorStop(0, '#e1ecffdf');
    trail.addColorStop(1, '#80aaf800');
    skyCtx.strokeStyle = trail;
    skyCtx.globalAlpha = Math.sin(meteor / 1.35 * Math.PI);
    skyCtx.beginPath();
    skyCtx.moveTo(x, y); skyCtx.lineTo(x + 100, y - 55); skyCtx.stroke();
  }

  const crossing = (time + 7.5) % 15;
  if (crossing < 3.4) {
    const cycle = Math.floor((time + 7.5) / 15);
    const side = cycle % 2 ? .87 : .56;
    skyCtx.globalAlpha = .66 * Math.sin(crossing / 3.4 * Math.PI);
    drawRocket(skyCtx, width * side + crossing * 45, height * .83 - crossing * height * .25, .38, true);
  }
  skyCtx.globalAlpha = 1;
  sparks = sparks.filter((spark) => now - spark.time < 350);
  for (const spark of sparks) {
    const age = (now - spark.time) / 350;
    skyCtx.fillStyle = 'rgba(246,187,97,' + (1 - age) * .64 + ')';
    skyCtx.beginPath();
    skyCtx.arc(spark.x + spark.dx * age, spark.y + 13 * age, Math.max(.2, 1.65 - age), 0, Math.PI * 2);
    skyCtx.fill();
  }
  skyFrame = requestAnimationFrame(renderSky);
}

function updateSky() {
  cancelAnimationFrame(skyFrame);
  sparks = [];
  if (document.hidden) return;
  skyStart = performance.now();
  if (reduced.matches) {
    renderSky(skyStart);
  } else {
    skyFrame = requestAnimationFrame(renderSky);
  }
}
reduced.addEventListener('change', updateSky);
document.addEventListener('visibilitychange', updateSky);
window.addEventListener('resize', () => {
  if (reduced.matches) renderSky(performance.now());
});
updateSky();

const parts = {
  portamotor: {name: 'Portamotor', category: 'SUJECIÓN', description: 'Pieza de PLA Aero situada en la base, diseñada para alojar el motor. Su silueta corresponde al STL del componente.'},
  ojiva: {
    name: 'Ojiva',
    category: 'AERODINÁMICA',
    description: 'Ojiva parabólica de PLA Aero de 130 mm. Se coloca sin adhesivo; el tapón inferior roscado sostiene el clip al que se amarra el paracaídas.',
  },
  sensor: {
    name: 'Sensor',
    category: 'MEDICIÓN',
    description: 'Altímetro Estes de 12 g, representado en la zona de la ojiva en el diseño RPL. Registra la altura alcanzada durante el vuelo.',
  },
  paracaidas: {
    name: 'Paracaídas',
    category: 'RECUPERACIÓN',
    description: 'Viaja plegado dentro del cuerpo. Al abrirse aumenta la resistencia del aire y frena el descenso antes del aterrizaje.',
  },
  fuselaje: {
    name: 'Fuselaje',
    category: 'ESTRUCTURA',
    description: 'Tubo de opalina de aproximadamente 216 mm de largo y 28 mm de diámetro. Se fija con cinta de doble cara y cinta adhesiva convencional, con la identidad azul y dorada de Medusa.',
  },
  motor: {
    name: 'Motor',
    category: 'PROPULSIÓN',
    description: 'Se ubica en la base. Expulsa gases hacia abajo para impulsar el cohete durante los primeros instantes del vuelo.',
  },
  alerones: {
    name: 'Alerones',
    category: 'ESTABILIDAD',
    description: 'Cuatro aletas de PLA Aero situadas en la base. La silueta muestra una aleta del STL original; su función es contribuir a la estabilidad durante el ascenso.',
  },
};
const anatomy = byId('despiece');
const partButtons = [...anatomy.querySelectorAll('[data-part]')];
for (const button of partButtons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.part;
    const part = parts[selected];
    for (const control of partButtons) {
      control.setAttribute('aria-pressed', String(control.dataset.part === selected));
    }
    byId('part-category').textContent = part.category;
    byId('part-name').textContent = part.name;
    byId('part-description').textContent = part.description;
  });
}

const viewButton = byId('anatomy-toggle');
viewButton.addEventListener('click', () => {
  const assembled = anatomy.dataset.assembled !== 'true';
  anatomy.dataset.assembled = String(assembled);
  viewButton.textContent = assembled ? 'Ver despiece' : 'Ver ensamblado';
  byId('anatomy-view').textContent = assembled ? 'VISTA ENSAMBLADA' : 'VISTA DESPIEZADA';
});

