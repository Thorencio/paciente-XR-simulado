// Caso de razonamiento clínico: hombro doloroso tras una caída.
// Las pruebas del examen usan razones de verosimilitud publicadas (ver src).
// Los hallazgos de la anamnesis usan valores didácticos aproximados.

export const CASE = {
  who: 'Jorge Muñoz, 58 años',
  where: 'Consulta de kinesiología',
  story: 'Maestro carpintero, diestro. Hace 3 semanas se cayó de una escalera y desde entonces le duele el hombro derecho. Lo deriva su médico con el diagnóstico de «tendinitis del hombro».',
  call: 'Tu tarea es razonar el caso: pregunta, plantea hipótesis, examina y decide la conducta.',
};

export const STAGES = [
  { id: 'anam', label: 'Anamnesis' },
  { id: 'hyp', label: 'Hipótesis' },
  { id: 'exam', label: 'Examen físico' },
  { id: 'dx', label: 'Diagnóstico' },
  { id: 'plan', label: 'Conducta' },
];

export const HYP = [
  { id: 'mr', label: 'Rotura del manguito rotador', short: 'Rotura', prior: 0.25 },
  { id: 'sub', label: 'Dolor subacromial (tendinopatía)', short: 'Subacrom.', prior: 0.35 },
  { id: 'cap', label: 'Capsulitis adhesiva', short: 'Capsulitis', prior: 0.12 },
  { id: 'fx', label: 'Fractura de húmero proximal', short: 'Fractura', prior: 0.08 },
  { id: 'cerv', label: 'Radiculopatía cervical', short: 'Cervical', prior: 0.1 },
  { id: 'ac', label: 'Lesión acromioclavicular', short: 'AC', prior: 0.1 },
  { id: 'ax', label: 'Lesión del nervio axilar', short: 'N. axilar', prior: 0.04 },
];
export const TRUTH = 'mr';

export const Q_LIMIT = 9;
export const QUESTIONS = [
  { id: 'mec', label: '¿Cómo fue la caída?', key: true,
    a: 'Se me resbaló la escalera, caí como de un metro y puse la mano derecha para frenar. Sentí un tirón fuerte en el hombro.',
    note: 'Caída con el brazo extendido: carga brusca sobre el manguito.',
    lr: { mr: 1.6, sub: 0.6, cap: 0.7, fx: 1.5, cerv: 0.8, ac: 1.3, ax: 1.3 } },
  { id: 'lev', label: '¿Puede levantar el brazo?', key: true,
    a: 'Solo no lo subo más arriba del hombro. Si me ayudo con la otra mano, sube harto más.',
    note: 'Pierde la elevación activa, pero la pasiva sube: no parece rigidez articular.',
    lr: { mr: 2.0, sub: 0.6, cap: 0.5, fx: 0.8, cerv: 0.8, ac: 0.6, ax: 1.6 } },
  { id: 'antes', label: '¿Cómo estaba el hombro antes?', key: true,
    a: 'Bien. A veces me dolía al final del día, pero levantaba tablas y trabajaba sobre la cabeza sin problema.',
    note: 'Función completa antes de la caída, con molestias leves ocasionales.',
    lr: { mr: 1.2, sub: 0.9, cap: 0.8 } },
  { id: 'noc', label: '¿Le duele de noche?',
    a: 'Sí, no me puedo acostar sobre el lado derecho. Me despierta.',
    note: 'Dolor nocturno al apoyarse. Frecuente en casi todos los hombros dolorosos.',
    lr: { mr: 1.1, sub: 1.1, cap: 1.2 } },
  { id: 'irr', label: '¿El dolor le baja por el brazo?', key: true,
    a: 'Me baja hasta la mitad del brazo, por fuera. Más abajo del codo, no. La mano la siento bien.',
    note: 'Dolor referido a la cara lateral del brazo, sin irradiación bajo el codo ni hormigueo.',
    lr: { mr: 1.1, sub: 1.1, cerv: 0.5 } },
  { id: 'cue', label: '¿Le duele el cuello?',
    a: 'No, el cuello lo muevo bien.', note: 'Sin dolor cervical.',
    lr: { cerv: 0.7 } },
  { id: 'red', label: '¿Fiebre, baja de peso o dolor en el pecho?', key: true,
    a: 'No, nada de eso. Aparte del hombro, me siento bien.',
    note: 'Sin banderas rojas infecciosas, tumorales ni cardíacas.', lr: {} },
  { id: 'rx', label: '¿Le tomaron radiografía?', key: true,
    a: 'Sí, el médico pidió una. Me dijo que no había fractura y que el hombro estaba en su lugar.',
    note: 'Radiografía sin fractura ni luxación.',
    lr: { fx: 0.1, ac: 0.6 } },
  { id: 'def', label: '¿Vio el hombro deformado?',
    a: 'No. Se me puso morado el brazo unos días, pero no vi bultos ni nada salido.',
    note: 'Equimosis en el brazo, sin deformidad ni escalón en el hombro.',
    lr: { ac: 0.4, fx: 1.2 } },
  { id: 'adorm', label: '¿Siente dormida alguna zona del hombro?',
    a: 'No, la piel la siento igual que en el otro lado.',
    note: 'Sin hipoestesia referida en la cara lateral del hombro.',
    lr: { ax: 0.5 } },
  { id: 'trat', label: '¿Qué ha hecho hasta ahora?',
    a: 'El médico me dio un antiinflamatorio y me ofreció una infiltración. Lo tengo con un cabestrillo casi todo el día.',
    note: 'Tratado como tendinitis. Usa cabestrillo de forma permanente.', lr: {} },
  { id: 'obj', label: '¿Qué espera de la atención?', key: true,
    a: 'Volver a trabajar. Soy independiente: si no trabajo, no gano.',
    note: 'Trabajador manual independiente, con alta exigencia del hombro.', lr: {} },
  { id: 'enf', label: '¿Enfermedades o fármacos?',
    a: 'Hipertensión, tomo losartán. No tengo diabetes. Fumé hasta hace cinco años.',
    note: 'Hipertenso, exfumador, sin diabetes.',
    lr: { cap: 0.8 } },
  { id: 'dom', label: '¿Con qué mano trabaja?',
    a: 'Con la derecha. Es el brazo que más uso.', note: 'Hombro dominante.', lr: {} },
];

export const T_LIMIT = 7;
// pos: resultado en este paciente. for: hipótesis que evalúa. alt: efecto en otras hipótesis.
export const TESTS = [
  { id: 'arc', label: 'Arco doloroso', for: 'mr', sens: 0.758, spec: 0.618, src: 'Park 2005', pos: true,
    text: 'Dolor entre 70° y 120° de elevación en el plano escapular. Sobre 90° sube el hombro para compensar.', say: 'Ahí, ahí me duele.', alt: { cap: 0.6 } },
  { id: 'erl', label: 'Signo de retraso en rotación externa', for: 'mr', lrp: 7.2, lrn: 0.57, src: 'Hermans 2013', pos: true,
    text: 'Con el codo a 90° y el hombro casi en rotación externa máxima, al soltarlo el antebrazo vuelve unos 20° hacia adentro. No logra mantener la posición.', alt: { sub: 0.5 } },
  { id: 'drop', label: 'Signo del brazo caído', for: 'mr', sens: 0.349, spec: 0.875, src: 'Park 2005', pos: false,
    text: 'Baja el brazo desde 90° lento y con dolor, pero lo controla y no lo deja caer.' },
  { id: 'jobe', label: 'Prueba de Jobe (lata vacía)', for: 'mr', sens: 0.88, spec: 0.62, src: 'Jain 2017', pos: true,
    text: 'Debilidad marcada y dolor al resistir la elevación con el pulgar hacia abajo. Cede casi sin fuerza frente al lado izquierdo.', say: 'No puedo, se me va.' },
  { id: 're', label: 'Fuerza en rotación externa', for: 'mr', sens: 0.505, spec: 0.84, src: 'Park 2005', pos: true,
    text: 'Con el codo junto al cuerpo, la rotación externa cede ante una resistencia moderada. El lado izquierdo es fuerte.' },
  { id: 'neer', label: 'Signo de Neer', for: 'sub', sens: 0.72, spec: 0.6, src: 'Hegedus 2012', pos: true,
    text: 'Dolor en la cara anterolateral del hombro al llevar el brazo a flexión máxima en rotación interna.', say: '¡Uy! Eso duele.' },
  { id: 'rep', label: 'Rotación externa pasiva', for: 'cap', sens: 0.9, spec: 0.8, src: 'aprox', pos: false,
    text: 'Rotación externa pasiva completa y simétrica, unos 80°, con molestia al final. No hay rigidez capsular.' },
  { id: 'spur', label: 'Prueba de Spurling', for: 'cerv', sens: 0.5, spec: 0.86, src: 'Wainner 2003', pos: false,
    text: 'No reproduce dolor en el brazo. Solo una molestia local leve en el cuello.' },
  { id: 'ultt', label: 'Tensión neural del mediano (ULTT A)', for: 'cerv', sens: 0.97, spec: 0.22, src: 'Wainner 2003', pos: false,
    text: 'No aparecen síntomas en el brazo ni diferencias de rango con el lado izquierdo.' },
  { id: 'cross', label: 'Aducción horizontal cruzada', for: 'ac', sens: 0.77, spec: 0.79, src: 'Chronopoulos 2004', pos: false,
    text: 'Molestia leve en la cara lateral del hombro, no sobre la articulación acromioclavicular. Se considera negativa.' },
  { id: 'delt', label: 'Sensibilidad y contracción del deltoides', for: 'ax', sens: 0.85, spec: 0.9, src: 'aprox', pos: false,
    text: 'Sensibilidad normal en la cara lateral del hombro. El deltoides se contrae y se palpa firme al intentar separar el brazo.' },
  { id: 'irl', label: 'Signo de retraso en rotación interna', for: null, pos: false,
    text: 'Mantiene la mano separada de la espalda: el subescapular está indemne. Esta prueba no evalúa el supraespinoso ni el infraespinoso, así que no cambia tus hipótesis.' },
];

export const INSPECTION = 'Hombro derecho sin deformidad ni escalón acromioclavicular. Equimosis amarillenta casi resuelta en la cara interna del brazo. Al intentar elevar, encoge el hombro para compensar.';

export const PLAN = [
  { id: 'deriv', label: 'Derivar pronto a traumatología con ecografía o resonancia', good: true,
    why: 'Una rotura traumática en un adulto activo se evalúa pronto: si se va a reparar, los resultados son mejores cuando no se retrasa meses.' },
  { id: 'ej', label: 'Ejercicio guiado: movilidad asistida y control escapular', good: true,
    why: 'Mantiene el rango pasivo y evita la rigidez mientras se resuelve la derivación, con o sin cirugía.' },
  { id: 'edu', label: 'Educar sobre la lesión, el dolor y el plan', good: true,
    why: 'Jorge cree que tiene una tendinitis. Entender la lesión le ayuda a decidir junto al traumatólogo y a cuidar el hombro mientras tanto.' },
  { id: 'rx', label: 'Pedir una nueva radiografía', good: 'rx',
    why: 'Ya tiene una radiografía sin fractura ni luxación. Repetirla no cambia la conducta.' },
  { id: 'inf', label: 'Infiltrar corticoide y esperar 3 meses', good: false,
    why: 'Tratar la rotura como una tendinitis retrasa el diagnóstico y puede hacer perder el mejor momento para repararla.' },
  { id: 'cab', label: 'Cabestrillo permanente hasta la resonancia', good: false,
    why: 'La inmovilización prolongada favorece la rigidez del hombro.' },
  { id: 'trab', label: 'Volver a trabajar con el brazo sobre la cabeza si tolera', good: false,
    why: 'Cargar sobre la cabeza con el manguito roto aumenta el dolor y puede agrandar la rotura.' },
];

/* ---------- Razonamiento ---------- */
export const lrOf = (t) => {
  if (t.lrmap) return null;
  if (t.lrp) return t.pos ? t.lrp : t.lrn;
  if (t.sens == null) return 1;
  return t.pos ? t.sens / (1 - t.spec) : (1 - t.sens) / t.spec;
};
const upd = (p, lr) => { const o = (p / (1 - p)) * lr; return Math.min(0.995, Math.max(0.005, o / (1 + o))); };

export function createCase() {
  const probs = {}; HYP.forEach((h) => (probs[h.id] = h.prior));
  return { stage: 'anam', asked: [], tests: [], hyp: [], dx: null, plan: [], probs, afterAnam: null, history: [] };
}
export function ask(c, id) {
  const q = QUESTIONS.find((x) => x.id === id);
  if (!q || c.asked.includes(id) || c.asked.length >= Q_LIMIT) return null;
  c.asked.push(id);
  for (const [h, lr] of Object.entries(q.lr)) c.probs[h] = upd(c.probs[h], lr);
  return q;
}
export function closeAnamnesis(c) { c.afterAnam = { ...c.probs }; c.stage = 'hyp'; }
export function toggleHyp(c, id) {
  const i = c.hyp.indexOf(id);
  if (i >= 0) c.hyp.splice(i, 1); else if (c.hyp.length < 3) c.hyp.push(id);
}
export function runTest(c, id) {
  const t = TESTS.find((x) => x.id === id);
  if (!t || c.tests.includes(id) || c.tests.length >= T_LIMIT) return null;
  const before = { ...c.probs };
  c.tests.push(id);
  if (t.lrmap) for (const [h, lr] of Object.entries(t.lrmap)) c.probs[h] = upd(c.probs[h], lr);
  else if (t.for) c.probs[t.for] = upd(c.probs[t.for], lrOf(t));
  if (t.alt) for (const [h, lr] of Object.entries(t.alt)) c.probs[h] = upd(c.probs[h], lr);
  const changes = HYP.map((h) => ({ id: h.id, short: h.short, from: before[h.id], to: c.probs[h.id] })).filter((x) => Math.abs(x.to - x.from) >= 0.005);
  c.history.push({ id, changes, before });
  return { t, changes };
}

export function debrief(c) {
  const items = [];
  const add = (ok, label, detail) => items.push({ ok, label, detail });
  const pct = (p) => `${Math.round(p * 100)}%`;
  const keys = QUESTIONS.filter((q) => q.key);
  const missing = keys.filter((q) => !c.asked.includes(q.id));
  add(missing.length <= 1, 'Preguntas clave', missing.length ? `Hiciste ${keys.length - missing.length} de ${keys.length}. Faltó: ${missing.map((q) => q.label).join(' ')}` : `Hiciste las ${keys.length}.`);
  add(c.asked.includes('red'), 'Banderas rojas', c.asked.includes('red') ? 'Exploraste fiebre, baja de peso y dolor torácico, que puede referirse al hombro.' : 'No preguntaste por fiebre, baja de peso ni dolor en el pecho. El dolor cardíaco puede referirse al hombro.');
  add(c.hyp[0] === TRUTH, 'Hipótesis principal tras la anamnesis', c.hyp.length ? `Elegiste ${HYP.find((h) => h.id === c.hyp[0]).label}. Con la historia, la rotura del manguito era la más probable (${pct(c.afterAnam.mr)}).` : 'No elegiste hipótesis.');
  add(c.tests.includes('erl'), 'Signo de retraso en rotación externa', c.tests.includes('erl') ? 'Es la prueba clínica con mayor razón de verosimilitud positiva para la rotura de espesor completo.' : 'No lo hiciste: es la prueba clínica con mayor razón de verosimilitud positiva para la rotura de espesor completo.');
  const ruled = [];
  if (!c.tests.includes('rep')) ruled.push('capsulitis adhesiva');
  if (!c.tests.includes('spur') && !c.tests.includes('ultt')) ruled.push('radiculopatía cervical');
  if (!c.tests.includes('delt')) ruled.push('nervio axilar');
  if (!c.asked.includes('rx')) ruled.push('fractura');
  if (!c.tests.includes('cross') && !c.asked.includes('def')) ruled.push('articulación acromioclavicular');
  add(ruled.length === 0, 'Diagnósticos diferenciales examinados', ruled.length ? `Faltó examinar: ${ruled.join(', ')}.` : 'Examinaste capsulitis, columna cervical, nervio axilar, fractura y articulación acromioclavicular.');
  const weak = [], redundant = [];
  for (const h of c.history) {
    const t = TESTS.find((x) => x.id === h.id);
    const lrs = t.lrmap ? Object.values(t.lrmap) : t.for ? [lrOf(t)] : [1];
    if (Math.max(...lrs.map((x) => Math.abs(Math.log(x)))) < Math.log(2)) weak.push(t.label);
    else if (t.for && (h.before[t.for] > 0.95 || h.before[t.for] < 0.02)) redundant.push(t.label);
  }
  add(weak.length + redundant.length <= 1, 'Rendimiento de las pruebas',
    [weak.length ? `Con su resultado, casi no cambiaron la probabilidad: ${weak.join(', ')}.` : '', redundant.length ? `La hipótesis ya estaba confirmada o descartada: ${redundant.join(', ')}.` : ''].filter(Boolean).join(' ') || 'Elegiste pruebas que movieron tu razonamiento.');
  add(c.dx === TRUTH, 'Diagnóstico', c.dx ? `Elegiste ${HYP.find((h) => h.id === c.dx).label}. Probabilidad final de rotura del manguito: ${pct(c.probs.mr)}.` : 'Sin diagnóstico.');
  const hadRx = c.asked.includes('rx');
  const goodIds = PLAN.filter((p) => p.good === true || (p.good === 'rx' && !hadRx)).map((p) => p.id);
  const missed = PLAN.filter((p) => p.good === true && !c.plan.includes(p.id));
  const wrong = PLAN.filter((p) => c.plan.includes(p.id) && !goodIds.includes(p.id));
  add(missed.length === 0 && wrong.length === 0, 'Conducta',
    [missed.length ? `Faltó: ${missed.map((p) => p.label.toLowerCase()).join('; ')}.` : '', ...wrong.map((p) => p.why)].filter(Boolean).join(' ') || 'Conducta adecuada.');
  const learn = [
    'Si tras una caída el paciente no eleva el brazo activamente pero sí con ayuda, piensa en rotura del manguito o en lesión nerviosa antes que en tendinitis.',
    'El signo de retraso en rotación externa casi confirma la rotura cuando es positivo. Negativo, no la descarta.',
    'Una rotación externa pasiva conservada aleja la capsulitis adhesiva.',
    'Neer y Hawkins duelen en casi cualquier problema subacromial: no distinguen una tendinopatía de una rotura.',
    'Una rotura traumática en un adulto activo se deriva pronto. Infiltrar y esperar puede hacer perder el mejor momento para repararla.',
  ];
  return { items, learn, score: items.filter((i) => i.ok).length, total: items.length };
}
