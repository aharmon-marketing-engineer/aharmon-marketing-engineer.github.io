const $ = (id) => document.getElementById(id);

/* Small helper: make an element, set its class and text. */
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(url, text) {
  const a = el("a", "go", text);
  a.href = url;
  return a;
}

function draftNote(text) {
  const p = el("p", "draft");
  p.append(el("b", "", "Draft note. Andrew to supply: "), text);
  return p;
}

/* ---------- The lamp: pull the cord to see the blueprint ---------- */
$("lamp").addEventListener("click", () => {
  const on = document.body.classList.toggle("how");
  $("lamp").setAttribute("aria-pressed", on);
  for (const d of document.querySelectorAll(".project details")) d.open = on;
});

/* ---------- Project pictures ---------- */
const BOT = `<path d="M58 86V70" stroke="#15131c" stroke-width="4"/><circle cx="58" cy="66" r="6" fill="#ff5c1a"/><rect x="28" y="86" width="60" height="46" rx="12" fill="#fff"/><path d="M40 86h8v46h-8a12 12 0 0 1-12-12V98a12 12 0 0 1 12-12z" fill="#c4c8e6"/><circle cx="50" cy="108" r="6" fill="#15131c"/><circle cx="70" cy="108" r="6" fill="#15131c"/><rect x="34" y="138" width="48" height="52" rx="8" fill="#2438f0"/>`;
const CHECK = `<circle cx="125" cy="162" r="24" fill="#ff5c1a"/><path d="m114 162 8 9 15-18" stroke="#15131c" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const ART = {
  monitor: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#ff5c1a"/><path d="M0 206h400v54H0z" fill="#d63f00"/>
    <path d="M164 186h72l14 34H150z" fill="#0f0d15"/><rect x="86" y="26" width="228" height="166" rx="18" fill="#e9edf4"/><path d="M104 26h20v166h-20a18 18 0 0 1-18-18V44a18 18 0 0 1 18-18z" fill="#c9c9d6"/>
    <rect x="112" y="46" width="182" height="116" rx="10" fill="#15131c"/><rect x="126" y="60" width="96" height="16" rx="4" fill="#ff5c1a"/><rect x="126" y="84" width="150" height="10" rx="4" fill="#57536a"/><rect x="126" y="102" width="120" height="10" rx="4" fill="#57536a"/><rect x="126" y="126" width="62" height="22" rx="5" fill="#2438f0"/><rect x="196" y="126" width="62" height="22" rx="5" fill="#ff5c1a"/>
    <circle cx="290" cy="177" r="5" fill="#2438f0"/><path d="M326 208v-34h34v34a8 8 0 0 1-8 8h-18a8 8 0 0 1-8-8z" fill="#2438f0"/><path d="M360 182h8a8 8 0 0 1 0 18h-8" stroke="#2438f0" stroke-width="6" fill="none"/></svg>`,
  relay: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#e9edf4"/><path d="M0 196h400v64H0z" fill="#cdd5e1"/><path d="M40 196h320" stroke="#2438f0" stroke-width="8"/>
    ${[0, 134, 268].map((x) => `<g transform="translate(${x})">${BOT}</g>`).join("")}
    ${[0, 134].map((x) => `<g transform="translate(${x})">${CHECK}</g>`).join("")}
    <g fill="#15131c" font-size="17" font-weight="700" text-anchor="middle"><text x="58" y="228">Research</text><text x="192" y="228">Plan</text><text x="326" y="228">Draft</text></g></svg>`,
  window: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#e9edf4"/><path d="M0 200h400v60H0z" fill="#cdd5e1"/><rect x="60" y="30" width="280" height="190" rx="12" fill="#15131c"/><path d="M68 60h264v152H68z" fill="#2438f0"/><circle cx="78" cy="46" r="5" fill="#ff5c1a"/><circle cx="94" cy="46" r="5" fill="#ff5c1a"/><circle cx="110" cy="46" r="5" fill="#fff"/><path d="M200 60v26" stroke="#15131c" stroke-width="4"/><path d="M186 86h28l26 34h-80z" fill="#ff5c1a"/><path d="M160 120h80l44 92H116z" fill="#5c6cff"/><path d="M68 196h264v16H68z" fill="#ff5c1a"/><rect x="172" y="164" width="56" height="32" rx="5" fill="#fff"/></svg>`,
};

/* ---------- Screenshots ---------- */
function gallery(shots) {
  const box = el("div", "shots");
  const picture = el("img");
  picture.width = 1600;
  picture.height = 900;
  const tabs = el("div", "thumbs");
  const show = (shot, button) => {
    picture.src = shot.file;
    picture.alt = shot.alt;
    for (const b of tabs.children) b.setAttribute("aria-pressed", b === button);
  };
  for (const shot of shots) {
    const b = el("button", "", shot.label);
    b.type = "button";
    b.addEventListener("click", () => show(shot, b));
    tabs.append(b);
  }
  show(shots[0], tabs.firstChild);
  box.append(picture);
  if (shots.length > 1) box.append(tabs);
  else box.classList.add("single");
  return box;
}

/* ---------- The player: opens a game on top of the page ---------- */
function openPlayer(p) {
  const player = $("player");
  $("player-title").textContent = p.title;
  $("player-tab").href = p.play;
  $("player-frame").title = p.title;
  $("player-frame").src = p.play;
  player.showModal();
}
$("player-close").addEventListener("click", () => $("player").close());
/* Emptying the frame stops the game and its music. */
$("player").addEventListener("close", () => $("player-frame").removeAttribute("src"));

/* ---------- Projects ---------- */
const VISIBLE = PROJECTS.filter((p) => SHOW_DRAFT_NOTES || !p.hold);

const QUESTIONS = [
  ["idea", "The idea"],
  ["problem", "What prompted it"],
  ["created", "What I made"],
  ["made", "How I built it"],
  ["how", "How it works"],
  ["learned", "What I learned"],
];

function projectCard(p) {
  const card = el("article", "project");
  let art;
  if (p.shots) {
    art = gallery(p.shots);
  } else {
    art = el("div", "art");
    art.innerHTML = ART[p.art] || ART.window;
  }
  const body = el("div", "body");
  body.append(el("p", "status s" + STATUSES.indexOf(p.status), p.status), el("h3", "", p.title), el("p", "", p.summary));

  const answers = el("dl");
  for (const [key, label] of QUESTIONS) {
    if (p[key]) answers.append(el("dt", "", label), el("dd", "", p[key]));
  }
  if (answers.children.length) {
    const details = el("details");
    details.open = document.body.classList.contains("how");
    details.append(el("summary", "", "How it works, and why"), answers);
    body.append(details);
  }
  if (p.play) {
    const play = el("button", "play", p.playText);
    play.type = "button";
    play.addEventListener("click", () => openPlayer(p));
    body.append(play);
  }
  if (p.link) body.append(link(p.link, p.linkText));
  if (p.credit) body.append(el("p", "credit", p.credit));
  if (SHOW_DRAFT_NOTES && p.needs) body.append(draftNote(p.needs));
  card.append(art, body);
  if (p.live) {
    const live = el("div", "live");
    const list = el("ul");
    for (const [name, text] of p.live) {
      const item = el("li");
      item.append(el("b", "", name), text);
      list.append(item);
    }
    live.append(el("h4", "", "Running today"), list);
    if (p.bench) live.append(el("p", "", p.bench));
    card.append(live);
  }
  return card;
}

function showProjects(status) {
  const list = VISIBLE.filter((p) => !status || p.status === status);
  /* Wide cards fill a row. A narrow card left without a neighbor becomes wide too. */
  const cards = list.map(projectCard);
  const isWide = (p, i) => i === 0 || Boolean(p.wide || p.shots);
  list.forEach((p, i) => cards[i].classList.toggle("wide", isWide(p, i)));
  const narrow = cards.filter((c) => !c.classList.contains("wide"));
  if (narrow.length % 2) narrow[narrow.length - 1].classList.add("wide");
  $("projects").replaceChildren(...(cards.length ? cards : [el("p", "empty", EMPTY_SHELF[status])]));
  $("count").textContent = list.length + (list.length === 1 ? " project shown" : " projects shown");
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.status === status);
}

for (const status of ["", ...STATUSES]) {
  const total = VISIBLE.filter((p) => !status || p.status === status).length;
  const b = el("button", "", (status || "Everything") + " ");
  b.type = "button";
  b.dataset.status = status;
  b.append(el("span", "", String(total)));
  b.addEventListener("click", () => showProjects(status));
  $("filters").append(b);
}
showProjects("");

/* ---------- Marketing work ---------- */
for (const m of MARKETING) {
  const card = el("article", "project wide asset");
  const fan = el("div", m.landscape ? "fan landscape" : "fan");
  m.pages.forEach((file, i) => {
    const page = el("img");
    page.src = file;
    page.width = m.landscape ? 1400 : 1000;
    page.height = m.landscape ? 990 : 1294;
    page.loading = "lazy";
    page.alt = i === 0 ? m.alt : "";
    fan.append(page);
  });
  const body = el("div", "body");
  body.append(el("p", "kind", m.kind), el("h3", "", m.title), el("p", "", m.summary));
  const role = el("p");
  role.append(el("b", "", "What I did: "), m.role);
  body.append(role, link(m.link, m.linkText));
  if (m.file) body.append(link(m.file, m.fileText));
  card.append(fan, body);
  $("marketing-work").append(card);
}

/* ---------- Writing ---------- */
{
  const [lead, ...rest] = WRITING;
  const feature = el("article", "feature");
  const text = el("div");
  text.append(el("p", "kind", lead.kind), el("h3", "", lead.title), link(lead.link, lead.linkText));
  feature.append(el("blockquote", "", lead.blurb), text);
  $("writing").append(feature);

  const series = el("ol", "series");
  SERIES.forEach((part) => {
    if (!part.link && !SHOW_DRAFT_NOTES) return;
    const item = el("li");
    const heading = el("h3");
    heading.append(part.link ? link(part.link, part.title) : part.title);
    const text = el("div");
    text.append(heading, el("p", "", part.line));
    if (!part.link) text.append(el("p", "unlinked", "Draft note. LinkedIn link needed."));
    item.append(el("span", "part", part.date), text);
    series.append(item);
  });
  if (series.children.length) $("writing").append(series);

  const pages = el("div", "pages");
  for (const w of rest) {
    if (w.hold && !SHOW_DRAFT_NOTES) continue;
    if (w.title) {
      const page = el("article", "page");
      page.append(el("p", "kind", w.kind), el("h3", "", w.title), el("p", "", w.blurb), link(w.link, w.linkText || "Read it"));
      pages.append(page);
    } else if (SHOW_DRAFT_NOTES) {
      const page = el("div", "page slot");
      page.append(draftNote(w.needs));
      pages.append(page);
    }
  }
  if (pages.children.length) $("writing").append(pages);
}

/* ---------- About ---------- */
BACKGROUND.forEach((text, i) => $("background").append(el("p", i === 0 ? "big" : "", text)));
