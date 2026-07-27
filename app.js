(() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  const { useState, useEffect } = React;
  function IconBase({ children, size = 18, style }) {
    return /* @__PURE__ */ React.createElement(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        style
      },
      children
    );
  }
  const Zap = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("polygon", { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" }));
  const Flame = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("path", { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" }));
  const Route = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("circle", { cx: "6", cy: "19", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }), /* @__PURE__ */ React.createElement("circle", { cx: "18", cy: "5", r: "3" }));
  const Wind = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("path", { d: "M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" }), /* @__PURE__ */ React.createElement("path", { d: "M9.6 4.6A2 2 0 1 1 11 8H2" }), /* @__PURE__ */ React.createElement("path", { d: "M12.6 19.4A2 2 0 1 0 14 16H2" }));
  const Flag = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" }), /* @__PURE__ */ React.createElement("line", { x1: "4", y1: "22", x2: "4", y2: "15" }));
  const Check = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("polyline", { points: "20 6 9 17 4 12" }));
  const Info = (p) => /* @__PURE__ */ React.createElement(IconBase, __spreadValues({}, p), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "16", x2: "12", y2: "12" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "8", x2: "12.01", y2: "8" }));
  const storage = {
    async get(key) {
      const v = localStorage.getItem(key);
      if (v === null) return null;
      return { value: v };
    },
    async set(key, value) {
      localStorage.setItem(key, value);
      return { value };
    }
  };
  const PHASES = {
    base: { label: "Base", color: "#4C5B6E" },
    build: { label: "Constru\xE7\xE3o", color: "#B8790E" },
    peak: { label: "Pico", color: "#D6402C" },
    taper: { label: "Afina\xE7\xE3o", color: "#1E8E5A" }
  };
  const ICONS = {
    Velocidade: Zap,
    Tempo: Flame,
    Longo: Route,
    F\u00E1cil: Wind,
    "Shake-out": Wind,
    Prova: Flag
  };
  const WEEKS = [
    {
      phase: "base",
      range: "28 Jul \u2013 3 Ago",
      focus: "Adapta\xE7\xE3o inicial: introduzir as 3 sess\xF5es-chave.",
      sessions: [
        { type: "Velocidade", pace: "4:15-4:20 /km", dist: "\u22486 km", steps: ["15 min aquecimento f\xE1cil (5:50-6:15/km, progressivo)", "6 x 400m a 4:15-4:20/km (recupera\xE7\xE3o 200m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento f\xE1cil (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "5:00-5:05 /km", dist: "\u22486 km", steps: ["15 min aquecimento f\xE1cil (5:50-6:15/km, progressivo)", "15 min cont\xEDnuos a 5:00-5:05/km", "10 min desaquecimento f\xE1cil (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:50-6:10 /km", dist: "8 km", steps: ["8 km em ritmo confort\xE1vel, 5:50-6:10/km", "Termina a sentir que davas mais 2-3 km"] }
      ]
    },
    {
      phase: "base",
      range: "4 \u2013 10 Ago",
      focus: "Aumentar ligeiramente o volume das s\xE9ries.",
      sessions: [
        { type: "Velocidade", pace: "4:15 /km", dist: "\u22487 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "8 x 400m a 4:15/km (recupera\xE7\xE3o 200m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:58-5:03 /km", dist: "\u22487 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "20 min cont\xEDnuos a 4:58-5:03/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:50-6:05 /km", dist: "9 km", steps: ["9 km em ritmo confort\xE1vel, 5:50-6:05/km"] }
      ]
    },
    {
      phase: "base",
      range: "11 \u2013 17 Ago",
      focus: "S\xE9ries mais longas; primeiro contacto com ritmo forte no longo.",
      sessions: [
        { type: "Velocidade", pace: "4:18-4:22 /km", dist: "\u22487,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "5 x 600m a 4:18-4:22/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:55-5:00 /km", dist: "\u22488 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "25 min cont\xEDnuos a 4:55-5:00/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:45-6:00 /km", dist: "10 km", steps: ["8 km f\xE1ceis a 5:45-6:00/km", "2 km finais a ritmo moderado, \u22485:20/km"] }
      ]
    },
    {
      phase: "base",
      range: "18 \u2013 24 Ago",
      focus: "Semana de assimila\xE7\xE3o \u2014 reduz ligeiramente o esfor\xE7o.",
      sessions: [
        { type: "Velocidade", pace: "4:25 /km", dist: "\u22486 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "6 x 400m a 4:25/km (recupera\xE7\xE3o 200m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "5:00 /km", dist: "\u22486,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "20 min cont\xEDnuos a 5:00/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:55-6:15 /km", dist: "8 km", steps: ["8 km f\xE1ceis, sem pressa \u2014 foco em recuperar"] }
      ]
    },
    {
      phase: "build",
      range: "25 \u2013 31 Ago",
      focus: "In\xEDcio da constru\xE7\xE3o \u2014 s\xE9ries mais longas.",
      sessions: [
        { type: "Velocidade", pace: "4:30 /km", dist: "\u22488 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "5 x 1000m a 4:30/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:52-4:58 /km", dist: "\u22488,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "25 min cont\xEDnuos a 4:52-4:58/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "objetivo nos \xFAltimos 3 km", dist: "12 km", steps: ["9 km f\xE1ceis a 5:40-5:55/km", "3 km finais a ritmo de objetivo, 5:05-5:10/km"] }
      ]
    },
    {
      phase: "build",
      range: "1 \u2013 7 Set",
      focus: "Semana de maior volume no treino longo.",
      sessions: [
        { type: "Velocidade", pace: "4:25 /km", dist: "\u22489 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "6 x 800m a 4:25/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:50-4:55 /km", dist: "\u22489,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "30 min cont\xEDnuos a 4:50-4:55/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:40-5:55 /km", dist: "14 km", steps: ["14 km em ritmo confort\xE1vel, 5:40-5:55/km"] }
      ]
    },
    {
      phase: "build",
      range: "8 \u2013 14 Set",
      focus: "Pico da fase de constru\xE7\xE3o.",
      sessions: [
        { type: "Velocidade", pace: "4:35 /km", dist: "\u22489 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "4 x 1200m a 4:35/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:48-4:53 /km", dist: "\u224810 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "30-35 min cont\xEDnuos a 4:48-4:53/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "objetivo nos \xFAltimos 5 km", dist: "15 km", steps: ["10 km f\xE1ceis a 5:40-5:55/km", "5 km finais a ritmo de objetivo, 5:05-5:10/km"] }
      ]
    },
    {
      phase: "build",
      range: "15 \u2013 21 Set",
      focus: "Semana de recupera\xE7\xE3o antes do pico final.",
      sessions: [
        { type: "Velocidade", pace: "4:30 /km", dist: "\u22487,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "5 x 800m a 4:30/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:55-5:00 /km", dist: "\u22486,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "20 min cont\xEDnuos a 4:55-5:00/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "5:50-6:05 /km", dist: "12 km", steps: ["12 km em ritmo f\xE1cil \u2014 pernas leves para a fase final"] }
      ]
    },
    {
      phase: "peak",
      range: "22 \u2013 28 Set",
      focus: "In\xEDcio do pico \u2014 a exig\xEAncia mais alta do plano.",
      sessions: [
        { type: "Velocidade", pace: "4:30 /km", dist: "\u224810,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "6 x 1000m a 4:30/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:48-4:52 /km", dist: "\u224811 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "35-40 min cont\xEDnuos a 4:48-4:52/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "objetivo nos \xFAltimos 7 km", dist: "17 km", steps: ["10 km f\xE1ceis a 5:40-5:55/km", "7 km finais a ritmo de objetivo, 5:05-5:10/km"] }
      ]
    },
    {
      phase: "peak",
      range: "29 Set \u2013 5 Out",
      focus: "Semana mais exigente \u2014 a tua 'prova geral'.",
      sessions: [
        { type: "Velocidade", pace: "4:35 /km", dist: "\u224810 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "5 x 1200m a 4:35/km (recupera\xE7\xE3o 400m a trote, \u22486:30-7:00/km ou mais lento)", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:48-4:52 /km", dist: "\u224811,5 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "40 min cont\xEDnuos a 4:48-4:52/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "progressivo, final a ritmo objetivo", dist: "18 km", steps: ["12 km f\xE1ceis a 5:40-5:55/km", "6 km finais a ritmo de objetivo, 5:05-5:10/km"] }
      ]
    },
    {
      phase: "taper",
      range: "6 \u2013 12 Out",
      focus: "In\xEDcio da afina\xE7\xE3o \u2014 reduzir volume, manter intensidade.",
      sessions: [
        { type: "Velocidade", pace: "4:15-4:20 /km", dist: "\u22485 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "5 x 400m a 4:15-4:20/km + 4 x 100m progressivos", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Tempo", pace: "4:55-5:00 /km", dist: "\u22486 km", steps: ["15 min aquecimento (5:50-6:15/km, progressivo)", "20 min cont\xEDnuos a 4:55-5:00/km", "10 min desaquecimento (5:50-6:15/km ou mais lento)"] },
        { type: "Longo", pace: "objetivo nos \xFAltimos 3 km", dist: "11 km", steps: ["8 km f\xE1ceis a 5:45-6:00/km", "3 km finais a ritmo de objetivo, 5:05-5:10/km"] }
      ]
    },
    {
      phase: "taper",
      range: "13 \u2013 18 Out",
      focus: "Semana da prova \u2014 descansar e chegar fresco.",
      sessions: [
        { type: "F\xE1cil", pace: "6:00 /km", dist: "6 km", steps: ["6 km bem f\xE1ceis, 6:00/km", "4 x 100m progressivos no final, sem for\xE7ar"] },
        { type: "Shake-out", pace: "strides a ritmo objetivo", dist: "4 km", steps: ["4 km muito f\xE1ceis", "3 x 100m a ritmo de objetivo (5:05-5:10/km) para acordar as pernas"] },
        { type: "Prova", isRace: true, pace: "5:05-5:10 /km", dist: "21,1 km", steps: ["Partida \xE0s 9h30 na Avenida do Brasil", "Arranca controlado nos primeiros 3 km \u2014 n\xE3o saias a matar", "Mant\xE9m 5:05-5:10/km no grosso da prova", "Se sentires bem, liberta nos \xFAltimos 3-4 km", "Meta junto ao CITEVE \u2014 boa prova! \u{1F3C1}"] }
      ]
    }
  ];
  const PACE_GUIDE = [
    { label: "F\xE1cil / Recupera\xE7\xE3o", value: "5:50-6:15 /km", desc: "Ritmo confort\xE1vel, capaz de manter conversa." },
    { label: "Longo", value: "5:40-6:00 /km", desc: "Ligeiramente mais r\xE1pido que o f\xE1cil, sustentado." },
    { label: "Ritmo de objetivo", value: "5:05-5:10 /km", desc: "O ritmo a manter nos 21,1 km no dia da prova." },
    { label: "Tempo / Limiar", value: "4:45-5:05 /km", desc: '"Confortavelmente dif\xEDcil", sustent\xE1vel 20-40 min.' },
    { label: "Intervalos", value: "4:15-4:45 /km", desc: "Esfor\xE7o forte, repeti\xE7\xF5es curtas com recupera\xE7\xE3o." }
  ];
  const PLAN_START = new Date(2026, 6, 28);
  const RACE_DATE = new Date(2026, 9, 18, 9, 30);
  function getCurrentWeekIndex() {
    const diffDays = Math.floor((/* @__PURE__ */ new Date() - PLAN_START) / 864e5);
    const idx = Math.floor(diffDays / 7);
    return Math.min(Math.max(idx, 0), WEEKS.length - 1);
  }
  function getDaysToRace() {
    const diff = Math.ceil((RACE_DATE - /* @__PURE__ */ new Date()) / 864e5);
    return diff > 0 ? diff : 0;
  }
  function TrainingPlan() {
    const [selected, setSelected] = useState(getCurrentWeekIndex());
    const [completed, setCompleted] = useState({});
    const [showPaces, setShowPaces] = useState(false);
    useEffect(() => {
      (async () => {
        try {
          const res = await storage.get("progress");
          if (res && res.value) setCompleted(JSON.parse(res.value));
        } catch (e) {
        }
      })();
    }, []);
    const toggle = (key) => {
      setCompleted((prev) => {
        const next = __spreadProps(__spreadValues({}, prev), { [key]: !prev[key] });
        storage.set("progress", JSON.stringify(next)).catch((e) => console.error("Erro ao guardar progresso", e));
        return next;
      });
    };
    const week = WEEKS[selected];
    const phase = PHASES[week.phase];
    const totalSessions = WEEKS.reduce((acc, w) => acc + w.sessions.length, 0);
    const doneCount = Object.values(completed).filter(Boolean).length;
    const daysToRace = getDaysToRace();
    return /* @__PURE__ */ React.createElement("div", { className: "tp-root", style: { minHeight: "100vh", background: "#EEF2F1", color: "#12161C", fontFamily: "'Work Sans', sans-serif", paddingBottom: 24 } }, /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto px-4 pt-8" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between mb-1" }, /* @__PURE__ */ React.createElement("span", { className: "tp-mono", style: { fontSize: 11, color: "#5B6470" } }, "PLANO DE TREINO \xB7 12 SEMANAS"), /* @__PURE__ */ React.createElement("span", { className: "tp-mono", style: { fontSize: 11, color: "#5B6470" } }, doneCount, "/", totalSessions, " sess\xF5es")), /* @__PURE__ */ React.createElement("h1", { className: "tp-display font-semibold leading-tight mb-1", style: { fontSize: 30 } }, "Meia Maratona de Famalic\xE3o"), /* @__PURE__ */ React.createElement("p", { className: "text-sm mb-4", style: { color: "#5B6470" } }, "18 de outubro de 2026 \xB7 Vila Nova de Famalic\xE3o \xB7 percurso plano e r\xE1pido"), /* @__PURE__ */ React.createElement("div", { className: "grid grid-cols-2 gap-3 mb-2" }, /* @__PURE__ */ React.createElement("div", { className: "rounded-xl p-4", style: { background: "#FFFFFF", border: "1px solid #D8DEDD" } }, /* @__PURE__ */ React.createElement("div", { className: "tp-mono font-semibold leading-none", style: { fontSize: 34, color: "#D6402C" } }, daysToRace), /* @__PURE__ */ React.createElement("div", { className: "text-xs mt-1", style: { color: "#5B6470" } }, "dias at\xE9 \xE0 partida")), /* @__PURE__ */ React.createElement("div", { className: "rounded-xl p-4", style: { background: "#FFFFFF", border: "1px solid #D8DEDD" } }, /* @__PURE__ */ React.createElement("div", { className: "tp-mono font-semibold leading-none", style: { fontSize: 34 } }, "<1:50"), /* @__PURE__ */ React.createElement("div", { className: "text-xs mt-1", style: { color: "#5B6470" } }, "objetivo \xB7 5:05-5:10/km"))), /* @__PURE__ */ React.createElement("div", { className: "h-1.5 rounded-full overflow-hidden mb-2", style: { background: "#D8DEDD" } }, /* @__PURE__ */ React.createElement("div", { className: "h-full", style: { width: `${doneCount / totalSessions * 100}%`, background: "#1E8E5A", transition: "width 300ms" } })), /* @__PURE__ */ React.createElement("div", { className: "flex gap-4 tp-mono mb-6", style: { fontSize: 11, color: "#5B6470" } }, /* @__PURE__ */ React.createElement("span", null, "PR 5K: ", /* @__PURE__ */ React.createElement("b", { style: { color: "#12161C" } }, "23:07")), /* @__PURE__ */ React.createElement("span", null, "PR 10K: ", /* @__PURE__ */ React.createElement("b", { style: { color: "#12161C" } }, "49:31")))), /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto px-4 mb-3" }, /* @__PURE__ */ React.createElement("div", { className: "tp-lane flex gap-1.5 overflow-x-auto pb-2" }, WEEKS.map((w, i) => {
      const ph = PHASES[w.phase];
      const isSel = i === selected;
      const weekDone = w.sessions.every((_, si) => completed[`w${i}-s${si}`]);
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: i,
          onClick: () => setSelected(i),
          className: "shrink-0 rounded-md flex flex-col items-center justify-center tp-mono",
          style: {
            width: 42,
            height: 50,
            background: isSel ? ph.color : weekDone ? ph.color + "26" : "#FFFFFF",
            border: `1.5px solid ${isSel ? ph.color : "#D8DEDD"}`,
            color: isSel ? "#fff" : "#12161C",
            transition: "all 150ms"
          }
        },
        /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10, opacity: 0.85 } }, "S", i + 1),
        weekDone && /* @__PURE__ */ React.createElement(Check, { size: 12, style: { marginTop: 2 } })
      );
    }))), /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto px-4 pb-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2 mb-1" }, /* @__PURE__ */ React.createElement("span", { className: "tp-display font-semibold px-2 py-0.5 rounded", style: { fontSize: 11, background: phase.color, color: "#fff" } }, phase.label), /* @__PURE__ */ React.createElement("span", { className: "tp-mono", style: { fontSize: 12, color: "#5B6470" } }, week.range)), /* @__PURE__ */ React.createElement("p", { className: "text-sm", style: { color: "#5B6470" } }, week.focus)), /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto px-4 pb-4 flex flex-col gap-3 mt-3" }, week.sessions.map((s, si) => {
      const key = `w${selected}-s${si}`;
      const isDone = !!completed[key];
      const Icon = ICONS[s.type] || Zap;
      return /* @__PURE__ */ React.createElement(
        "div",
        {
          key: si,
          className: "rounded-xl p-4",
          style: {
            background: s.isRace ? "#FFF7EC" : "#FFFFFF",
            border: `1px solid ${s.isRace ? phase.color : "#D8DEDD"}`
          }
        },
        /* @__PURE__ */ React.createElement("div", { className: "flex items-start justify-between gap-3 mb-2" }, /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(Icon, { size: 18, style: { color: phase.color } }), /* @__PURE__ */ React.createElement("span", { className: "tp-display font-semibold", style: { fontSize: 16 } }, s.type)), /* @__PURE__ */ React.createElement(
          "button",
          {
            onClick: () => toggle(key),
            className: "rounded-full flex items-center justify-center shrink-0",
            style: {
              width: 28,
              height: 28,
              background: isDone ? "#1E8E5A" : "transparent",
              border: `1.5px solid ${isDone ? "#1E8E5A" : "#D8DEDD"}`
            }
          },
          isDone && /* @__PURE__ */ React.createElement(Check, { size: 16, color: "#fff" })
        )),
        /* @__PURE__ */ React.createElement("div", { className: "flex gap-3 mb-2 tp-mono", style: { fontSize: 13 } }, /* @__PURE__ */ React.createElement("span", null, s.dist), /* @__PURE__ */ React.createElement("span", { style: { color: phase.color } }, s.pace)),
        /* @__PURE__ */ React.createElement("ul", { className: "text-sm flex flex-col gap-1", style: { color: "#5B6470" } }, s.steps.map((step, sti) => /* @__PURE__ */ React.createElement("li", { key: sti }, "\xB7 ", step)))
      );
    })), /* @__PURE__ */ React.createElement("div", { className: "max-w-2xl mx-auto px-4" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        onClick: () => setShowPaces((v) => !v),
        className: "flex items-center gap-2 text-sm font-medium mb-2"
      },
      /* @__PURE__ */ React.createElement(Info, { size: 16 }),
      " ",
      showPaces ? "Ocultar" : "Ver",
      " tabela de ritmos"
    ), showPaces && /* @__PURE__ */ React.createElement("div", { className: "rounded-xl p-4 flex flex-col gap-3 mb-3", style: { background: "#FFFFFF", border: "1px solid #D8DEDD" } }, PACE_GUIDE.map((p, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "flex justify-between items-start gap-3" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "text-sm font-medium" }, p.label), /* @__PURE__ */ React.createElement("div", { className: "text-xs", style: { color: "#5B6470" } }, p.desc)), /* @__PURE__ */ React.createElement("div", { className: "tp-mono shrink-0", style: { fontSize: 13 } }, p.value)))), /* @__PURE__ */ React.createElement("p", { className: "text-xs", style: { color: "#5B6470" } }, "Faz as 3 sess\xF5es nos dias que te derem mais jeito \u2014 manh\xE3, hora de almo\xE7o ou fim de tarde. Deixa pelo menos 1 dia entre a sess\xE3o de velocidade e a de tempo, e guarda o longo para quando tiveres mais tempo dispon\xEDvel. O progresso fica guardado automaticamente neste dispositivo.")));
  }
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(/* @__PURE__ */ React.createElement(TrainingPlan, null));
})();
