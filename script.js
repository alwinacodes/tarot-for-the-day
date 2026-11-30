// ---------- Card data: name, keywords, theme, meaning, advice, artwork ----------
const star = (x, y, r, c = "g") => {
  let p = "";
  for (let i = 0; i < 16; i++) {
    const d = i % 2 ? r * 0.4 : r, a = (i * Math.PI) / 8;
    p += `${x + d * Math.sin(a)},${y - d * Math.cos(a)} `;
  }
  return `<polygon class="${c}" points="${p}"/>`;
};
const ring = (n, r, draw) =>
  Array.from({ length: n }, (_, i) => `<g transform="rotate(${(360 / n) * i})">${draw(r)}</g>`).join("");
const path = (d, c = "") => `<path class="${c}" d="${d}"/>`;
const circle = (x, y, r, c = "") => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;

const cards = [
  ["The Fool", "beginnings · trust · freedom", "a brave new start",
   "A new path is opening and you do not need to see all of it to begin. The Fool carries little baggage and much curiosity. Inexperience is not a weakness here; it lets you try what others talk themselves out of.",
   "Take one small first step today, and look where you are putting your feet.",
   path("M-60 55 L-10 55 L15 90") + path("M-5 -60 L-25 5 L-45 50 M-20 -5 L10 20 L15 52 M-12 -40 L-45 -15 M-12 -40 L35 -55") + circle(0, -75, 13, "m") + circle(48, -63, 14, "g") + star(-52, -72, 14)],
  ["The Magician", "skill · focus · action", "using the tools you already have",
   "You have more resources than you are giving yourself credit for. Knowledge, time and willpower are all on the table. The Magician turns an idea into something real by concentrating on it.",
   "Pick one goal and give it your full attention before adding another.",
   path("M-45 -45 C-75 -80 -15 -95 0 -65 C15 -35 75 -50 45 -85 C25 -105 5 -80 0 -65") + path("M0 -40 L0 55") + star(0, -42, 16) + path("M-70 55 H70 M-55 55 V90 M55 55 V90") + circle(-40, 38, 13, "g") + path("M25 25 H55 L48 52 H32 Z", "m")],
  ["The High Priestess", "intuition · mystery · stillness", "listening to your inner voice",
   "Something is not yet fully visible. The High Priestess asks you to be quiet long enough to notice what you already sense. Patterns, dreams and gut feelings carry information that logic has not caught up with.",
   "Wait before answering. Write down your first instinct and check it against the facts.",
   path("M-65 -85 V80 M65 -85 V80 M-78 -85 H-52 M52 -85 H78 M-78 80 H-52 M52 80 H78") + path("M18 -55 A48 48 0 1 0 18 35 A36 38 0 1 1 18 -55 Z", "g") + circle(12, -10, 8, "m") + star(0, 68, 15)],
  ["The Empress", "abundance · care · creativity", "growth that comes from care",
   "This is a fertile time for ideas, relationships and projects. The Empress reminds you that things grow when they are fed with patience and affection, including you. Comfort and beauty are not a waste of time.",
   "Nurture one thing you want to see bloom, and rest without guilt.",
   ring(8, 40, r => path(`M0 -12 C-22 -28 -18 -${r + 22} 0 -${r + 18} C18 -${r + 22} 22 -28 0 -12`, "m")) + circle(0, 0, 17, "g") + path("M0 62 V98 M0 85 Q-30 80 -38 62 M0 85 Q30 80 38 62")],
  ["The Emperor", "structure · authority · discipline", "building order and taking charge",
   "Clear rules and a solid plan will serve you now. The Emperor stands for the steady hand that protects what has been built. Leadership means being dependable more than being loud.",
   "Set a schedule or a boundary, then keep to it.",
   path("M-65 30 L-65 -45 L-32 -10 L0 -70 L32 -10 L65 -45 L65 30 Z", "m") + path("M-65 48 H65 M-65 66 H65") + circle(0, -78, 8, "g") + circle(-65, -54, 8, "g") + circle(65, -54, 8, "g") + star(0, 8, 17) + path("M-45 85 H45")],
  ["The Hierophant", "tradition · learning · guidance", "learning from those who came before",
   "Established knowledge has something to offer you. A teacher, a mentor, a community or a well-tested method can save you years of guessing. Respecting a tradition does not stop you from questioning it.",
   "Ask someone more experienced one specific question.",
   path("M0 -90 V90 M-22 -62 H22 M-38 -32 H38 M-52 0 H52") + circle(0, -90, 8, "g") + path("M-55 40 a17 17 0 1 0 1 0 M-43 68 L-20 90 M55 40 a17 17 0 1 0 1 0 M43 68 L20 90")],
  ["The Lovers", "connection · choice · values", "a choice made from the heart",
   "A bond or a decision is asking for honesty. The Lovers is about more than romance: it is about choosing what matches who you are. Real connection grows when both sides can speak openly.",
   "Name what you value most, and let it settle the choice.",
   path("M-18 35 C-85 -10 -70 -70 -38 -70 C-24 -70 -18 -56 -18 -48 C-18 -56 -12 -70 2 -70 C34 -70 49 -10 -18 35 Z", "m") + path("M24 70 C-30 33 -18 -12 7 -12 C18 -12 24 -1 24 6 C24 -1 30 -12 41 -12 C66 -12 78 33 24 70 Z", "g") + star(48, -68, 18)],
  ["The Chariot", "willpower · momentum · victory", "moving forward with determination",
   "Progress comes from steering opposing pulls in one direction. The Chariot rewards focus and self-control. You may not feel completely ready, yet movement itself will build confidence.",
   "Decide where you are heading and remove one distraction.",
   path("M-55 -20 H55 L42 40 H-42 Z", "m") + path("M-40 -20 V-65 L0 -85 L40 -65 V-20") + star(0, -48, 17) + circle(-38, 62, 23) + circle(38, 62, 23) + circle(-38, 62, 5, "g") + circle(38, 62, 5, "g") + path("M-70 10 H-90 M70 10 H90")],
  ["Strength", "courage · patience · compassion", "quiet courage over force",
   "Your power right now is gentle. Strength tames fear and temper through patience, not by crushing them. Being kind to yourself while you keep going is a form of bravery.",
   "Respond calmly where you would usually react.",
   ring(16, 38, r => path(`M-9 -${r} L0 -${r + 30} L9 -${r}`, "g")) + circle(0, 0, 39, "m") + circle(-14, -8, 4, "g") + circle(14, -8, 4, "g") + path("M-8 8 H8 L0 17 Z M0 17 Q-10 30 -19 20 M0 17 Q10 30 19 20")],
  ["The Hermit", "solitude · reflection · wisdom", "stepping back to find clarity",
   "Time alone can show you what noise has hidden. The Hermit carries a small light that shows only the next few steps, and that is enough. Withdrawing for a while is different from giving up.",
   "Give yourself an hour with no phone and one honest question.",
   path("M-30 -35 H30 L40 40 H-40 Z M-20 -35 L0 -62 L20 -35 M-40 40 L-28 58 H28 L40 40") + circle(0, -74, 11) + star(0, 3, 28) + path("M0 -105 V-96 M-65 0 H-85 M65 0 H85 M-58 -50 L-72 -62 M58 -50 L72 -62 M0 70 V95")],
  ["Wheel of Fortune", "cycles · change · timing", "a turn in the cycle",
   "Circumstances are shifting. Some of this is outside your control, and both good and hard phases pass. What you can choose is how ready you are when the opening arrives.",
   "Adapt quickly, and notice which patterns keep repeating.",
   circle(0, 0, 72) + circle(0, 0, 52) + ring(8, 72, r => path(`M0 -14 V-${r}`) + circle(0, -r - 10, 6, "g")) + circle(0, 0, 14, "m") + circle(0, 0, 5, "g")],
  ["Justice", "fairness · truth · consequence", "honesty and fair results",
   "Actions are meeting their results. Justice asks you to weigh the evidence without bending it toward what you hoped. A fair decision may not be the most comfortable one.",
   "Check the facts on both sides, then own your part.",
   path("M0 -80 V75 M-35 85 H35 M-68 -50 H68 M-68 -50 L-90 5 M-68 -50 L-46 5 M68 -50 L46 5 M68 -50 L90 5") + path("M-94 5 Q-68 42 -42 5 Z", "m") + path("M42 5 Q68 42 94 5 Z", "m") + circle(0, -88, 9, "g") + circle(0, -50, 7, "g")],
  ["The Hanged Man", "pause · surrender · new view", "seeing things from another angle",
   "A delay may be useful. The Hanged Man gives up the usual way of looking and discovers something fresh. Pushing harder is unlikely to help as much as loosening your grip.",
   "Pause the stuck task and describe it from someone else's point of view.",
   path("M-65 -85 H65 M0 -85 V-35 M0 -35 L28 -5 L0 10 M0 -35 V35 M0 10 L-35 -18 M0 35 L-30 10 M0 35 L30 10") + circle(0, 55, 17, "m") + circle(0, 55, 29) + star(52, 55, 11) + star(-52, 55, 11)],
  ["Death", "endings · release · transformation", "an ending that makes room",
   "This card speaks of change, not literal death. A habit, role or chapter has run its course. Letting it close clears space for something that fits who you are becoming.",
   "Let go of one thing you have outgrown.",
   path("M0 -35 C-35 -90 -95 -65 -75 -20 C-65 5 -30 5 0 -10 C30 5 65 5 75 -20 C95 -65 35 -90 0 -35 Z", "m") + path("M0 0 C-60 5 -65 70 -35 70 C-15 70 -5 40 0 15 C5 40 15 70 35 70 C65 70 60 5 0 0 Z", "g") + path("M0 -40 V45 M0 -40 L-16 -68 M0 -40 L16 -68")],
  ["Temperance", "balance · moderation · healing", "blending things in the right measure",
   "Steady, balanced effort will take you further than a burst followed by exhaustion. Temperance mixes opposites until they work together. Healing is gradual and it is happening.",
   "Split your energy deliberately between work, rest and people.",
   path("M-70 -70 H-25 L-35 -25 H-60 Z", "m") + path("M25 30 H70 L60 75 H35 Z", "m") + path("M-30 -60 C40 -65 5 0 48 30 M-40 -50 C15 -40 -15 15 35 33") + star(40, -62, 20) + path("M-75 62 q15 -14 30 0 t30 0 M-75 82 q15 -14 30 0 t30 0")],
  ["The Devil", "attachment · temptation · habit", "facing what keeps you tied",
   "Something has more hold on you than you would like. It may be a habit, a fear or a comparison you keep making. The chains in this card are loose, and noticing them is how freedom starts.",
   "Admit the pattern and change one trigger around it.",
   circle(-35, 35, 30) + circle(35, 35, 30) + circle(0, 35, 18) + path("M-45 -20 C-85 -40 -75 -85 -45 -90 C-60 -65 -40 -50 -20 -45 M45 -20 C85 -40 75 -85 45 -90 C60 -65 40 -50 20 -45") + path("M0 -55 L18 -25 L0 -5 L-18 -25 Z", "m")],
  ["The Tower", "upheaval · truth · rebuilding", "a sudden shake-up",
   "An unstable structure may give way, whether it is a plan or an assumption. The Tower is jarring, but it removes what could not hold. What remains is a more honest foundation.",
   "Deal with what is true now before rebuilding.",
   path("M-35 85 L-27 -35 H27 L35 85 Z", "m") + path("M-37 -35 V-60 H-20 V-48 H-8 V-60 H8 V-48 H20 V-60 H37 V-35 Z") + path("M75 -98 L28 -50 L52 -48 L12 -5 L68 -62 L45 -64 Z", "g") + path("M-8 85 V60 a8 8 0 0 1 16 0 V85") + star(-62, -20, 12) + star(60, 30, 10)],
  ["The Star", "hope · renewal · inspiration", "renewed hope and calm direction",
   "After difficulty comes a gentler stretch. The Star restores faith that effort is worth it. Your direction becomes clearer when you stop hiding what you wish for.",
   "Say your hope out loud and do one thing that serves it.",
   star(0, -20, 55) + circle(0, -20, 12, "m") + [[-65, -80], [65, -80], [-75, -15], [75, -15], [-55, 38], [55, 38], [0, -92]].map(([x, y]) => star(x, y, 11)).join("") + path("M-75 68 q19 -16 38 0 t38 0 t38 0 t36 0 M-55 90 q19 -16 38 0 t38 0 t34 0")],
  ["The Moon", "uncertainty · dreams · illusion", "walking carefully through uncertainty",
   "Things may not be as they seem. The Moon stirs worries and imagination, which can fill gaps with stories. Move slowly until there is more light.",
   "Separate what you know from what you fear.",
   path("M28 -88 A55 55 0 1 0 28 12 A44 46 0 1 1 28 -88 Z", "g") + star(48, -50, 13) + path("M-75 90 V40 H-52 V90 M52 90 V40 H75 V90 M-75 40 L-63 22 L-52 40 M52 40 L63 22 L75 40") + path("M0 30 C-30 50 30 68 0 92") + circle(-35, 15, 3, "g") + circle(35, 15, 3, "g")],
  ["The Sun", "joy · success · clarity", "warmth, success and openness",
   "Energy and confidence are high. The Sun brings things into plain view and rewards sincerity. Enjoy what is going well without waiting for it to go wrong.",
   "Share good news and give your best work some visibility.",
   ring(12, 45, r => path(`M-10 -${r + 3} L0 -${r + 45} L10 -${r + 3} Z`, "g")) + ring(12, 56, r => `<g transform="rotate(15)">${path(`M0 -${r} V-${r + 20}`)}</g>`) + circle(0, 0, 42, "m") + path("M-22 -8 q8 -10 16 0 M6 -8 q8 -10 16 0 M-18 14 Q0 32 18 14")],
  ["Judgement", "awakening · reflection · calling", "an honest review and a wake-up call",
   "You are being asked to look back clearly and decide who you want to be next. Past choices can teach without defining you. A calling you have postponed may be getting louder.",
   "Forgive one old mistake and answer what keeps calling you.",
   path("M-65 -70 L10 -30 L-2 -8 Z", "m") + path("M10 -30 L35 -18 M-2 -8 L35 -18 L58 -2") + circle(66, 4, 11, "g") + path("M-30 -78 q30 -5 42 18 M-8 -95 q45 -2 58 36") + path("M-55 85 V50 M0 85 V35 M55 85 V50 M-70 30 L-55 48 L-40 30 M-17 15 L0 33 L17 15 M40 30 L55 48 L70 30")],
  ["The World", "completion · wholeness · reward", "completing a full circle",
   "A cycle is reaching its natural finish. The World celebrates what you have learned and how far you have travelled. One ending here also opens a wider horizon.",
   "Acknowledge your progress before starting the next thing.",
   `<ellipse cx="0" cy="0" rx="65" ry="90"/><ellipse cx="0" cy="0" rx="52" ry="76"/>` + circle(0, 0, 32, "m") + `<ellipse cx="0" cy="0" rx="14" ry="32"/>` + path("M-32 0 H32 M-27 -18 H27 M-27 18 H27") + star(0, -90, 13) + star(0, 90, 13) + star(-65, 0, 13) + star(65, 0, 13)]
].map(([name, keywords, theme, meaning, advice, art], i) => ({ name, keywords, theme, meaning, advice, art, i }));

const numerals = ["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];

// ---------- Draw the card ----------
function cardSVG(card) {
  const corner = `<path class="line" d="M22 62 Q24 24 62 22 M30 54 Q34 34 54 30"/>${circle(36, 36, 7, "g")}${circle(36, 36, 3, "a")}`;
  const dots = Array.from({ length: 13 }, (_, k) => circle(78 + k * 12, 18, 2.5, "g") + circle(78 + k * 12, 482, 2.5, "g")).join("") +
    Array.from({ length: 29 }, (_, k) => circle(18, 82 + k * 12, 2.5, "g") + circle(282, 82 + k * 12, 2.5, "g")).join("");
  const sprinkles = [[62,135],[238,135],[55,205],[245,205],[60,350],[240,350],[95,100],[205,100]].map(([x, y]) => star(x, y, 5)).join("");

  return `<svg class="tarot" viewBox="0 0 300 500" role="img" aria-label="${card.name}">
    <rect class="bg" width="300" height="500" rx="18"/>
    <rect class="line" x="8" y="8" width="284" height="484" rx="13"/>
    <rect class="line" x="28" y="28" width="244" height="444" rx="6"/>
    ${dots}
    <path class="sky" d="M42 405 V160 C42 105 100 105 150 62 C200 105 258 105 258 160 V405 Z"/>
    <path class="line" d="M42 405 V160 C42 105 100 105 150 62 C200 105 258 105 258 160 V405 Z"/>
    <path class="line" d="M50 397 V163 C50 115 105 112 150 74 C195 112 250 115 250 163 V397 Z"/>
    <g transform="translate(150 245)" opacity=".22">${ring(36, 0, () => `<path class="s" d="M-3 -20 L0 -140 L3 -20 Z" transform="scale(.75)"/>`)}</g>
    <g transform="translate(150 245)"><circle class="line" r="108" stroke-dasharray="2 7"/></g>
    ${sprinkles}
    <g class="emblem" transform="translate(150 250) scale(.95)">${card.art}</g>
    <path class="m" d="M52 395 Q75 355 100 385 Q125 355 150 385 Q175 355 200 385 Q225 355 248 395 Z" opacity=".75"/>
    ${[75, 125, 175, 225].map(x => circle(x, 384, 5, "g")).join("")}
    ${corner}
    <g transform="translate(300 0) scale(-1 1)">${corner}</g>
    <g transform="translate(0 500) scale(1 -1)">${corner}</g>
    <g transform="translate(300 500) scale(-1 -1)">${corner}</g>
    <circle class="paper" cx="150" cy="52" r="23"/><circle class="line" cx="150" cy="52" r="27"/>
    <text class="label" x="150" y="58" font-size="${numerals[card.i].length > 3 ? 13 : 17}">${numerals[card.i]}</text>
    <path class="paper" d="M36 420 H264 L250 440 L264 460 H36 L50 440 Z"/>
    <path class="line" d="M36 420 H264 L250 440 L264 460 H36 L50 440 Z"/>
    <text class="label" x="150" y="446" font-size="${card.name.length > 13 ? 15 : 19}">${card.name}</text>
  </svg>`;
}

// ---------- Readings ----------
const positions = {
  1: ["Your card for this moment"],
  2: ["The situation", "The advice"],
  3: ["The past", "The present", "The future"]
};

function weave(hand) {
  const [a, b, c] = hand;
  if (hand.length === 2) return [
    `Your situation is about <b>${a.theme}</b> (${a.name}). The way through it is <b>${b.theme}</b> (${b.name}).`,
    `Read together, ${a.name} shows what is happening and ${b.name} shows how to meet it. ${b.advice}`,
    `Ask yourself: how could ${b.theme} change the way you handle ${a.theme}?`
  ];
  return [
    `Your story begins with <b>${a.theme}</b>. ${a.name} suggests this shaped how you arrived here.`,
    `Right now the focus is <b>${b.theme}</b>. ${b.name} asks you to work with what the past taught you.`,
    `The road ahead points to <b>${c.theme}</b>. ${c.name} is a possible direction, and your choices today affect it.`,
    `<b>Putting it together:</b> ${b.advice} This is your bridge from ${a.name} to ${c.name}.`
  ];
}

function draw(count) {
  const deck = [...cards];
  const hand = Array.from({ length: count }, () => deck.splice(Math.floor(Math.random() * deck.length), 1)[0]);

  document.getElementById("spread").innerHTML = hand.map((card, k) => `
    <article class="reading-card" style="animation-delay:${k * 0.25}s">
      ${cardSVG(card)}
      <div class="text panel">
        <div class="position">${positions[count][k]}</div>
        <h3>${card.name}</h3>
        <p class="keywords">${card.keywords}</p>
        <p>${card.meaning}</p>
        <p><b>Guidance:</b> ${card.advice}</p>
      </div>
    </article>`).join("");

  const reading = document.getElementById("reading");
  reading.hidden = count === 1;
  if (count > 1) document.getElementById("story").innerHTML = weave(hand).map(t => `<p>${t}</p>`).join("");
}

// ---------- Date, time, quote and manifestation ----------
const quotes = [
  "Small steps still move you forward.", "You can begin again at any hour.", "Curiosity opens doors that worry keeps shut.",
  "Progress is quiet before it is visible.", "Be patient with the version of you that is still learning.", "Courage often looks like trying once more.",
  "What you practise, you become.", "A calm mind notices more.", "Done today beats perfect someday.", "Your pace is still a pace.",
  "Ask the question; the answer is worth it.", "Rest is part of the work.", "Make room for what you want to grow.",
  "Mistakes are directions in disguise.", "Kindness costs little and travels far.", "Start where your hands already are.",
  "Clarity comes from doing, not only thinking.", "You are allowed to change your mind.", "One focused hour can change a day.",
  "Light one lamp before judging the dark.", "Compare yourself with yesterday's you.", "Hard things shrink when you break them apart.",
  "Choose the next right thing.", "Wonder is a good place to start.", "Consistency is a form of self-respect.",
  "Not every storm is a setback.", "Speak gently to yourself.", "The seed does not rush the flower.",
  "Effort leaves traces, even on slow days.", "Keep the promise you made to yourself.", "Today is enough to begin with."
];

const manifestations = [
  "I am growing into the person I want to be.", "I welcome opportunities that match my values.", "I learn new things with patience and joy.",
  "I give my goals steady attention.", "I am worthy of rest and of success.", "I speak with confidence and listen with care.",
  "I attract kind and honest people.", "I handle challenges one step at a time.", "My creativity flows when I make space for it.",
  "I finish what matters to me.", "I trust myself to figure things out.", "I make choices that my future self will thank me for.",
  "I am open to good surprises.", "I release what I cannot control.", "My effort is building something real.",
  "I bring calm into the room with me.", "I celebrate small wins.", "I am brave enough to be a beginner.",
  "I protect my time and energy.", "I notice abundance in ordinary moments.", "I ask for help when I need it.",
  "I am focused, capable and prepared.", "I let joy count as productive.", "I treat myself as I would treat a friend.",
  "I am ready to share my work.", "I choose progress over perfection.", "I stay curious when things get difficult.",
  "My mind is clear and my heart is steady.", "I create the habits that support my dreams."
];

let shownDay = "";
function tick() {
  const now = new Date();
  document.getElementById("date").textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  document.getElementById("time").textContent = now.toLocaleTimeString("en-US");

  // Same quote all day, a different one after midnight
  const today = now.toDateString();
  if (today !== shownDay) {
    shownDay = today;
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    document.getElementById("quote").textContent = quotes[day % quotes.length];
    document.getElementById("manifest").textContent = manifestations[day % manifestations.length];
  }
}

// ---------- Carpet background and themes ----------
function paintCarpet() {
  const css = getComputedStyle(document.documentElement);
  const [field, deep, mid, soft, gold, accent, cream] =
    ["field", "deep", "mid", "soft", "gold", "accent", "cream"].map(n => css.getPropertyValue("--" + n).trim());

  const petals = (n, d, fill) => Array.from({ length: n }, (_, i) =>
    `<path d="${d}" fill="${fill}" stroke="${gold}" stroke-width="1" transform="rotate(${(360 / n) * i})"/>`).join("");
  const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const beads = (n, r, size, fill) => Array.from({ length: n }, (_, i) => {
    const a = (i * 2 * Math.PI) / n;
    return dot((r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1), size, fill);
  }).join("");

  const medallion = petals(16, "M-9 -50 Q0 -82 9 -50 Z", accent) + dot(0, 0, 55, deep) + beads(32, 50, 2.2, gold) +
    petals(8, "M0 -8 C-24 -22 -12 -44 0 -46 C12 -44 24 -22 0 -8 Z", mid) +
    petals(8, "M0 -12 C-7 -22 -4 -32 0 -35 C4 -32 7 -22 0 -12 Z", soft) + dot(0, 0, 12, gold) + dot(0, 0, 6, accent) + beads(8, 9, 1.5, cream);
  const flower = petals(8, "M0 -4 C-9 -12 -6 -23 0 -26 C6 -23 9 -12 0 -4 Z", soft) + dot(0, 0, 7, accent) + dot(0, 0, 3, gold);
  const paisley = `<path d="M0 18 C-18 14 -16 -10 2 -14 C14 -17 18 -26 12 -32 C30 -22 24 18 0 18 Z" fill="${accent}" stroke="${gold}" stroke-width="1.5"/>${dot(2, 3, 5, soft)}${dot(2, 3, 2, deep)}`;
  const at = (x, y, shape, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn})">${shape}</g>`;

  const tile = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240">
    <rect width="240" height="240" fill="${field}"/>
    <path d="M120 0 L240 120 L120 240 L0 120 Z" fill="none" stroke="${gold}" stroke-width="3"/>
    <path d="M120 12 L228 120 L120 228 L12 120 Z" fill="none" stroke="${soft}" stroke-width="2" stroke-dasharray="2 5"/>
    ${at(120, 120, medallion)}
    ${[[0, 0], [240, 0], [0, 240], [240, 240]].map(([x, y]) => at(x, y, medallion)).join("")}
    ${[[120, 0], [240, 120], [120, 240], [0, 120]].map(([x, y]) => at(x, y, flower)).join("")}
    ${at(60, 60, paisley, -45)}${at(180, 60, paisley, 45)}${at(180, 180, paisley, 135)}${at(60, 180, paisley, 225)}
  </svg>`;

  document.body.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(tile)}")`;
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  document.querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b.dataset.set === name));
  paintCarpet();
  try { localStorage.setItem("theme", name); } catch (e) {}
}

document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.set)));
document.querySelectorAll("[data-count]").forEach(b => b.addEventListener("click", () => draw(Number(b.dataset.count))));

let saved = "lavender";
try { saved = localStorage.getItem("theme") || saved; } catch (e) {}
setTheme(saved);
tick();
setInterval(tick, 1000);
