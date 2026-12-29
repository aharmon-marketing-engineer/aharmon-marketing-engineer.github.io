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
  for (const card of document.querySelectorAll(".project")) setCard(card, on);
});

/* ---------- Project pictures ---------- */
const BOT = `<path d="M58 86V70" stroke="#15131c" stroke-width="4"/><circle cx="58" cy="66" r="6" fill="#ff5c1a"/><rect x="28" y="86" width="60" height="46" rx="12" fill="#fff"/><path d="M40 86h8v46h-8a12 12 0 0 1-12-12V98a12 12 0 0 1 12-12z" fill="#c4c8e6"/><circle cx="50" cy="108" r="6" fill="#15131c"/><circle cx="70" cy="108" r="6" fill="#15131c"/><rect x="34" y="138" width="48" height="52" rx="8" fill="#2438f0"/>`;
const CHECK = `<circle cx="125" cy="162" r="24" fill="#ff5c1a"/><path d="m114 162 8 9 15-18" stroke="#15131c" stroke-width="6" fill="none" stroke-linecap="round"/>`;
const ART = {
  monitor: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#ff5c1a"/><path d="M0 206h400v54H0z" fill="#d63f00"/>
    <path d="M164 186h72l14 34H150z" fill="#0f0d15"/><rect x="86" y="26" width="228" height="166" rx="18" fill="#e9edf4"/><path d="M104 26h20v166h-20a18 18 0 0 1-18-18V44a18 18 0 0 1 18-18z" fill="#c9c9d6"/>
    <rect x="112" y="46" width="182" height="116" rx="10" fill="#15131c"/><rect x="126" y="60" width="96" height="16" rx="4" fill="#ff5c1a"/><rect x="126" y="84" width="150" height="10" rx="4" fill="#57536a"/><rect x="126" y="102" width="120" height="10" rx="4" fill="#57536a"/><rect x="126" y="126" width="62" height="22" rx="5" fill="#2438f0"/><rect x="196" y="126" width="62" height="22" rx="5" fill="#ff5c1a"/>
    <circle cx="290" cy="177" r="5" fill="#2438f0"/><path d="M326 208v-34h34v34a8 8 0 0 1-8 8h-18a8 8 0 0 1-8-8z" fill="#2438f0"/><path d="M360 182h8a8 8 0 0 1 0 18h-8" stroke="#2438f0" stroke-width="6" fill="none"/></svg>`,
  relay: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#e9edf4"/><path d="M-500 196h1400v900H-500z" fill="#cdd5e1"/><path d="M40 196h320" stroke="#2438f0" stroke-width="8"/>
    ${[0, 134, 268].map((x) => `<g transform="translate(${x})">${BOT}</g>`).join("")}
    ${[0, 134].map((x) => `<g transform="translate(${x})">${CHECK}</g>`).join("")}
    <g fill="#15131c" font-size="17" font-weight="700" text-anchor="middle"><text x="58" y="228">Research</text><text x="192" y="228">Plan</text><text x="326" y="228">Draft</text></g></svg>`,
  window: `<svg viewBox="0 0 400 260" aria-hidden="true"><rect width="400" height="260" fill="#e9edf4"/><path d="M-500 200h1400v900H-500z" fill="#cdd5e1"/><rect x="60" y="30" width="280" height="190" rx="12" fill="#15131c"/><path d="M68 60h264v152H68z" fill="#2438f0"/><circle cx="78" cy="46" r="5" fill="#ff5c1a"/><circle cx="94" cy="46" r="5" fill="#ff5c1a"/><circle cx="110" cy="46" r="5" fill="#fff"/><path d="M200 60v26" stroke="#15131c" stroke-width="4"/><path d="M186 86h28l26 34h-80z" fill="#ff5c1a"/><path d="M160 120h80l44 92H116z" fill="#5c6cff"/><path d="M68 196h264v16H68z" fill="#ff5c1a"/><rect x="172" y="164" width="56" height="32" rx="5" fill="#fff"/></svg>`,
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

/* A card starts small. Its Details button opens it across the full row. */
function setCard(card, open) {
  card.classList.toggle("wide", open);
  const more = card.querySelector(".more");
  more.setAttribute("aria-expanded", open);
  more.firstChild.textContent = open ? "Close" : "Details";
}
function addCard(shelf, card, body, title, main, extra) {
  const more = el("button", "more", "Details");
  more.type = "button";
  more.append(el("span", "sr", " for " + title));
  more.addEventListener("click", () => {
    setCard(card, !card.classList.contains("wide"));
    card.scrollIntoView({ block: "nearest" });
  });
  const actions = el("div", "actions");
  actions.append(...main, more);
  const rest = el("div", "extra");
  rest.append(...extra);
  body.append(actions);
  body.after(rest);
  setCard(card, false);
  $(shelf).append(card);
}

for (const p of VISIBLE) {
  const card = el("article", "project");
  let art;
  if (p.shots) {
    art = gallery(p.shots);
  } else {
    art = el("div", "art");
    art.innerHTML = ART[p.art] || ART.window;
  }
  const body = el("div", "body");
  body.append(el("p", "status s" + STATUSES.indexOf(p.status), p.status), el("h3", "", p.title), el("p", "gist", p.summary));
  card.append(art, body);

  const main = [];
  if (p.play) {
    const play = link(p.play, p.playText);
    play.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return; /* let it open in a new tab */
      event.preventDefault();
      openPlayer(p);
    });
    main.push(play);
  }
  if (p.link) main.push(link(p.link, p.linkText));

  const answers = el("dl");
  for (const [key, label] of QUESTIONS) {
    if (!p[key]) continue;
    const pair = el("div", "qa");
    pair.append(el("dt", "", label), el("dd", "", p[key]));
    answers.append(pair);
  }
  const extra = [answers];
  if (p.credit) extra.push(el("p", "credit", p.credit));
  if (SHOW_DRAFT_NOTES && p.needs) extra.push(draftNote(p.needs));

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
  addCard("projects", card, body, p.title, main, extra);
}

/* ---------- Marketing work ---------- */
for (const m of MARKETING) {
  const card = el("article", "project asset");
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
  body.append(el("p", "kind", m.kind), el("h3", "", m.title), el("p", "gist", m.summary));
  card.append(fan, body);
  const role = el("p");
  role.append(el("b", "", "What I did: "), m.role);
  addCard("marketing-work", card, body, m.title, [link(m.link, m.linkText)], m.file ? [role, link(m.file, m.fileText)] : [role]);
}

/* ---------- Writing ---------- */
{
  /* The blue panel quotes whichever article is highlighted in the list. */
  const [lead, ...archive] = WRITING;
  const quote = el("blockquote", "", lead.blurb);
  const kind = el("p", "kind", lead.kind);
  const name = el("h3", "", lead.title);
  const start = link(lead.link, lead.linkText);
  const about = el("div");
  about.append(kind, name, start);
  const feature = el("article", "feature");
  feature.append(quote, about);
  const show = (line, when, title) => {
    quote.textContent = line;
    kind.textContent = when;
    name.textContent = title;
    start.style.visibility = title === lead.title ? "" : "hidden";
  };

  const lists = el("div", "lists");
  const reset = () => show(lead.blurb, lead.kind, lead.title);
  lists.addEventListener("pointerleave", reset);
  lists.addEventListener("focusout", reset);
  const addList = (heading, articles) => {
    const list = el("ol", "series");
    for (const a of articles) {
      if (!a.link && !SHOW_DRAFT_NOTES) continue;
      const item = el("li");
      const title = el("h4");
      title.append(a.link ? link(a.link, a.title) : a.title + " (link needed)");
      /* Touch screens can't hover, so they get a button that shows the line. */
      const more = el("button", "peek");
      more.type = "button";
      more.setAttribute("aria-label", "Show a line from " + a.title);
      more.setAttribute("aria-expanded", "false");
      more.addEventListener("click", () => more.setAttribute("aria-expanded", item.classList.toggle("open")));
      item.append(title, el("span", "part", a.date), more, el("p", "", a.line));
      const highlight = () => show(a.line, a.date, a.title);
      item.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") highlight(); });
      title.addEventListener("focusin", highlight);
      list.append(item);
    }
    lists.append(el("h3", "kind", heading), list);
  };
  addList("The series, in order", SERIES);
  addList("From the archive", archive
    .filter((w) => SHOW_DRAFT_NOTES || (w.title && !w.hold))
    .map((w) => ({ date: w.kind.replace("From the archive, ", ""), title: w.title, line: w.blurb, link: w.link })));
  $("writing").append(feature, lists);
}

/* ---------- The bookshelf ---------- */
{
  /* A book's card opens on hover, on tap, and when the keyboard reaches it. */
  let open = null;
  const show = (item) => {
    if (open && open !== item) open.classList.remove("open");
    if (open) open.firstChild.setAttribute("aria-expanded", "false");
    open = item;
    if (!item) return;
    item.classList.add("open");
    item.firstChild.setAttribute("aria-expanded", "true");
  };
  const hide = () => { if (open) open.classList.remove("open"); show(null); };

  BOOKS.forEach((book, i) => {
    const item = el("li");
    const spine = el("button", "spine");
    spine.type = "button";
    spine.setAttribute("aria-label", book.title);
    spine.setAttribute("aria-controls", "book-" + i);
    spine.setAttribute("aria-expanded", "false");
    spine.style.setProperty("--w", book.size[0]);
    spine.style.setProperty("--h", book.size[1]);
    spine.append(el("b", "", book.spine[0]), el("span", "", book.spine[1]));
    const card = el("div", "book-card");
    card.id = "book-" + i;
    const by = el("p", "kind", book.author);
    card.append(el("h4", "", book.title), by, el("p", "", book.date), el("p", "", book.about));
    item.append(spine, card);

    let wasOpen = false;
    spine.addEventListener("pointerdown", () => { wasOpen = open === item; });
    spine.addEventListener("click", (event) => {
      const mouse = event.pointerType === "mouse";
      if (!mouse && event.detail && wasOpen) hide(); else show(item);
    });
    item.addEventListener("pointerenter", (event) => { if (event.pointerType === "mouse") show(item); });
    item.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") hide(); });
    spine.addEventListener("focus", () => { if (spine.matches(":focus-visible")) show(item); });
    spine.addEventListener("blur", () => { if (open === item) hide(); });
    $("shelf").append(item);
  });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") hide(); });
  document.addEventListener("pointerdown", (event) => { if (!event.target.closest("#shelf")) hide(); });
}

/* ---------- About ---------- */
BACKGROUND.forEach((text, i) => $("background").append(el("p", i === 0 ? "big" : "", text)));
