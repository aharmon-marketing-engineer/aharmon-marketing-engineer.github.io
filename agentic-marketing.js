"use strict";
/*
  The walkthrough on agentic-marketing.html.
  Words come first (steps, call, sources, drafts), then the drawing and clicking.
  Everything about Frostwick is made up. Text goes between backticks or quotes.
*/

const ARTICLE = {
  start: "https://www.linkedin.com/pulse/how-would-actually-work-real-life-andrew-harmon-otbac/",
  courier: "https://www.linkedin.com/pulse/dont-end-up-courier-handoffs-agent-work-too-andrew-harmon-rtt5c/",
  library: "https://www.linkedin.com/pulse/before-agents-could-think-had-find-things-library-under-andrew-harmon-hixbc/",
  people: "https://www.linkedin.com/pulse/managing-agents-works-lot-like-people-machine-speed-face-harmon-gdw8c/",
  chart: "https://www.linkedin.com/pulse/error-message-redrew-our-org-chart-andrew-harmon-sv95c/",
  pen: "https://www.linkedin.com/pulse/red-pen-got-promotion-expert-input-human-shaped-output-andrew-harmon-yysec/",
};

/* ---------- Words ---------- */

const STEPS = ["The request", "The kickoff call", "Source material", "Creative brief", "MOM's stages", "Revisions", "Web content", "The package"];

/* who: which of the crew light up. why: the note on the right.
   story: something that happened with the real system. building: true marks a step we're still building. */
const SCREENS = [
  { id: "request", step: 0, who: ["you"], why: ["Every launch starts half-described. Naming what's missing takes five minutes here and five weeks later."] },
  { id: "call", step: 1, who: ["you"], why: ["Agents are good at finding and arranging what's already written down. The best material usually isn't, so a person goes and gets it."] },
  { id: "sources", step: 2, who: ["you"], why: ["An agent can learn from an expert's call without repeating it to a client. The label is what makes that possible.", ARTICLE.library, "Read about the library"] },
  { id: "brief", step: 3, who: ["you"], why: ["Agents take instructions at face value. A vague brief comes back as vague work, very quickly.", ARTICLE.people, "Read about managing agents"] },
  { id: "strategy", step: 4, stage: "Strategy", who: ["you", "mom"], why: ["The specialists never call each other. Every handoff goes through MOM, so when something goes wrong, there's one place to look.", ARTICLE.chart, "Read why it's one hub"] },
  { id: "plan", step: 4, stage: "Content plan", who: ["you", "mom"], why: ["Checking the library first keeps us from making the same one-pager twice with two different headlines."] },
  { id: "draft", step: 4, stage: "Drafting", who: ["you", "mom"], why: ["MOM carries the approved messaging from stage to stage. Nobody copies and pastes between chat windows.", ARTICLE.courier, "Read about handoffs"],
    story: "Our early drafts let too much of the expert interviews through. They read like somebody talking off the cuff on a recorded call, because that's where the words came from. The knowledge belongs in the copy. The chatter doesn't." },
  { id: "review", step: 4, stage: "Self-review", who: ["you", "mom"], why: ["The system checks its own work before it asks for anyone's time. It's a first filter, and it knows it.", ARTICLE.pen, "Read about the red pen"] },
  { id: "revise", step: 5, who: ["you", "mom"], why: ["Revisions stop after two rounds. If a line still isn't right by then, the problem is probably the direction, and direction is a person's job."] },
  { id: "web", step: 6, building: true, who: ["you", "mom"], why: ["A web page has readers a one-pager doesn't: search engines, answer boxes, and AI assistants. It gets its own plan and its own reviewer."] },
  { id: "package", step: 7, who: ["you", "mom"], why: ["MOM plans, routes, and gathers. It never approves or publishes. Somebody with a name does that."],
    story: "Finished isn't the same as launched. We had our sales support agents ready to go live in SharePoint and Teams when a security policy blocked the deployment. The policy was doing its job. We worked with our IT admins to sort out the permissions." },
];

const CREW = [["you", "You"], ["mom", "MOM"], ["research", "Market research"], ["product", "Product marketing"], ["content", "Content planning"], ["drafter", "Drafting"], ["brand", "Brand review"], ["web", "Web and search"]];
const NAME = Object.fromEntries(CREW);

const CALL = [
  { q: "What actually goes wrong?", a: "Freezers hardly ever drop dead. They get tired first. The compressor runs a little longer every night, and nobody's standing there at 2 a.m. to hear it.", field: "The problem", note: "Trouble starts small, and it starts while the store is closed." },
  { q: "Who loses sleep over it?", a: "The owner. One store, maybe three. That's who drives in on a Sunday morning wearing slippers.", field: "Audience", note: "Owners of one to three independent grocery stores." },
  { q: "How is this different from an alarm?", a: "An alarm tells you it's already warm. By then you're shopping for a dumpster. We catch the drift, and then a human being picks up the phone.", field: "What's different", note: "It watches for change over time, and a technician makes the call." },
  { q: "Where have you seen it work?", a: "We had a pilot store with a door gasket going bad. Tiny part. The guy had a case of frozen peas holding the door shut.", field: "Real use case", note: "A worn door gasket, spotted early at a pilot store." },
  { q: "What do people push back on?", a: "\"I've already got a thermometer.\" Sure you do. And who's reading it at 2 a.m.?", field: "Objection", note: "They own a thermometer already. Nobody's reading it overnight." },
  { q: "Do we have any numbers?", a: "I'd bet it cuts spoilage in half. Don't quote me on that.", field: "Proof", note: "A hunch about spoilage. No data yet, so it can't be a claim." },
];

const LABELS = {
  Approved: "Signed off for the public. Agents can build claims on it.",
  Expert: "Straight from someone who knows. It adds depth, but it never appears word for word.",
  Research: "From outside. It shapes the strategy, but it can't prove what we do.",
};
const SOURCES = [
  ["Kickoff call transcript", "Recorded this week", "Expert", "The field service lead was talking to us, not to customers."],
  ["Current product sheet", "On the website today", "Approved", "It's already public, and somebody already signed it."],
  ["Webinar transcript: Why Walk-Ins Fail in July", "From last summer", "Expert", "It was said out loud, with live questions. Great for depth, risky to quote."],
  ["Independent grocer survey", "From a trade association", "Research", "It tells us about the market. It says nothing about Frostwick."],
  ["Technician training deck", "62 slides", "Expert", "It's precise, useful, and written for people who own the special wrench."],
  ["Service guarantee wording", "Cleared by legal", "Approved", "Legal cleared it, so agents use it exactly as written."],
];

const CTA = {
  check: { name: "Book a freezer check", why: "A technician visits and looks over the equipment. Easy to say yes to." },
  trial: { name: "Try it for 30 nights", why: "A stronger offer, but sales has to agree to it. MOM will flag it." },
};
const ANGLE = {
  early: { name: "It calls before the thaw", line: "Freezers give warnings. Night Shift is awake to hear them.", why: "Leads with catching trouble early. An ordinary alarm can't say this." },
  rest: { name: "Somebody's up, so you can sleep", line: "You already work days. Leave the nights to us.", why: "Leads with relief for an owner who is also the night staff." },
};

/* The one-pager. bad: the visitor should flag it. */
const DRAFT = [
  { t: "Independent grocers put in long days. Their freezers put in longer ones." , ok: "Nothing wrong here. It's true, and it sounds like a person." },
  { t: "An alarm tells you it's already warm, and by then you're shopping for a dumpster.", bad: "Word for word from the call", say: "Caught it. That's the field service lead talking, nearly word for word. The idea is fair game, but the quote isn't.", fix: "Most alarms speak up once a freezer is already warm. Night Shift speaks up sooner." },
  { t: "Night Shift learns how each freezer behaves and notices when one starts working harder than it should.", ok: "This one's fine. It takes what the expert knows and puts it in plain words." },
  { t: "It cuts spoilage in half.", bad: "No proof", say: "Caught it. The only source is a hunch that came with \"don't quote me.\"", fix: "It gives you a head start." },
  { t: "Your night crew won't notice the problem until morning.", later: true, ok: "Interesting. No rule against it, and yet you stopped. Hold that thought until revisions." },
  { t: "Our best-in-class solution leverages cutting-edge monitoring to deliver peace of mind.", bad: "Off voice", say: "Caught it. Nobody has ever said this sentence out loud.", fix: "When something drifts, a Frostwick technician calls you and talks it through." },
];
const BETTER = "A good night crew has shelves to stock. Night Shift has one job.";

const NOTES = [
  { t: "Make it pop.", out: "Your night crew WON'T notice the problem until morning!", say: "The agent did exactly what you asked. It has no idea what you meant." },
  { t: "Shorter, please.", out: "Your night crew won't notice.", say: "It's shorter, and somehow ruder. The note fixed the length and missed the problem." },
  { t: "This blames the reader's staff. Respect the crew, and put the attention on what Night Shift does.", out: BETTER, good: true, say: "That note names the problem and points somewhere better. An agent can use it. So can a person." },
];

const ASSETS = {
  onepager: { name: "Trade show one-pager", call: "Create", why: "Sales asked for it by name.", locked: true },
  email: { name: "Customer email", call: "Create", why: "Current customers already trust the technicians." },
  post: { name: "LinkedIn post", call: "Create", why: "A light way to say we'll be at the show." },
  guide: { name: "Sales call guide", call: "Create", why: "Helps sales answer the thermometer question." },
  sheet: { name: "Product sheet", call: "Refresh", why: "It exists, but it was written before Night Shift." },
  story: { name: "Pilot store story", call: "Blocked", why: "The store hasn't agreed to be named." },
};

const LENS = {
  seo: { name: "SEO", full: "Search engine optimization", why: "Uses the words a grocer would type, and links to a related page." },
  aeo: { name: "AEO", full: "Answer engine optimization", why: "Asks a real question and answers it in two sentences, ready to lift." },
  geo: { name: "GEO", full: "Generative engine optimization", why: "Says plainly who makes what, and for whom, so an AI assistant can get it right." },
};

/* What MOM and the specialists say. from, to, message. */
const LOG = {
  strategy: [
    ["mom", "research", "What are independent grocers dealing with this year? Keep it to what matters for overnight equipment."],
    ["research", "mom", "Owners cover their own nights, repair bills worry them, and they trust what other owners recommend. Sources attached. Labeled Research."],
    ["mom", "product", "Here's the approved brief and a summary of the research. I need audience, positioning, and messages."],
    ["product", "mom", "Done. I have two angles for a person to choose between, and one claim I can't prove."],
  ],
  plan: [
    ["mom", "content", "The strategy is approved. What should we make for the trade show, and what do we already have?"],
    ["content", "mom", "I checked the library first. One piece needs a refresh, four are new, and one is blocked."],
  ],
  draft: [
    ["mom", "drafter", "Three pieces, one at a time. Use the approved messages as written."],
    ["drafter", "mom", "Drafts are ready. I kept the expert material in the background, or tried to."],
  ],
  review: [
    ["mom", "brand", "Here's the full copy. Check it against the voice guide, the claims, and the source labels."],
    ["brand", "mom", "Three fixes needed. Everything else passes."],
    ["mom", "drafter", "Three numbered fixes. Change only these."],
    ["drafter", "mom", "Fixed."],
  ],
  web: [
    ["mom", "web", "The strategy is approved. Plan and draft a landing page that matches the one-pager."],
    ["web", "mom", "Page drafted. The search specialist has three sets of suggestions."],
  ],
  package: [
    ["content", "mom", "Production plan, attached."],
    ["drafter", "mom", "Final copy, attached."],
    ["web", "mom", "Web page, attached."],
    ["mom", "you", "It's all in one folder. A few things need your decision."],
  ],
};

/* ---------- State ---------- */
const fresh = () => ({ at: 0, max: 0, asked: [], labels: {}, cta: "check", angle: "", picks: ["onepager", "email", "post"], caught: [], fine: [], sent: [], byHand: false, lens: [], ran: {}, eager: false, signed: false, calls: {} });
let s = fresh();
let timers = [];
const $ = (id) => document.getElementById(id);
const here = () => SCREENS[s.at];
const soon = (step) => SCREENS.some((x) => x.step === step && x.building);
const angle = () => ANGLE[s.angle || "early"];
const cta = () => CTA[s.cta].name;
const fixedLine = () => s.sent.includes(2) || s.byHand;
const tag = (name, text) => `<span class="tag ${name}">${text || name}</span>`;

/* ---------- Papers in the folder ---------- */
const status = (...lines) => `<div class="status-block"><p><b>Review required: yes</b></p>${lines.map((l) => `<p>${l}</p>`).join("")}</div>`;
const chosen = () => s.picks.map((k) => ASSETS[k].name);

function onePager() {
  const reviewed = done("review");
  const lines = DRAFT.map((d) => (d.later && fixedLine() ? BETTER : reviewed && d.fix ? d.fix : d.t));
  return `<div class="copy"><h3>${angle().name}</h3>${lines.map((l) => `<p>${l}</p>`).join("")}<p class="do">${cta()}. Find us at the trade show.</p></div>`;
}
const COPY = {
  onepager: onePager,
  email: () => `<div class="copy"><h3>Subject: ${angle().name}</h3><p>You know our technicians as the people who show up when a freezer quits. We'd like to start calling before that.</p><p>Night Shift watches your freezers overnight. When one starts working harder than it should, a technician you already know picks up the phone.</p><p class="do">${cta()}</p></div>`,
  post: () => `<div class="copy"><h3>LinkedIn post</h3><p>${angle().line}</p><p>We're bringing Night Shift, our new overnight freezer monitoring service, to the regional trade show. If you own a grocery store and have ever spent a Sunday with a repair technician, come say hello.</p><p class="do">${cta()}</p></div>`,
  guide: () => `<div class="copy"><h3>Sales call guide</h3><p><b>When they say, "I already have a thermometer,"</b> agree. Then ask who checks it after closing.</p><p><b>When they ask what makes it different,</b> explain that Night Shift looks for change over time, and that a technician makes the call.</p><p><b>When they ask for results,</b> tell the truth. The pilot is young, and we'll share numbers when we have them.</p><p class="do">Next step: ${cta().toLowerCase()}.</p></div>`,
  sheet: () => `<div class="copy"><h3>Product sheet, refreshed</h3><p>Frostwick installs, services, and now watches over commercial freezers.</p><p><b>New: Night Shift.</b> Overnight monitoring for independent grocers, with a technician on the other end of the line.</p><p class="do">${cta()}</p></div>`,
};

function webPage(marked) {
  const on = (k) => s.lens.includes(k);
  const mark = (k, text, node = "p") => `<${node}${marked ? ' class="new"' : ""}>${text}</${node}>`;
  return `<div class="browser"><div class="bar"><i></i><i></i><i></i>${on("seo") ? `<span${marked ? ' class="new"' : ""}>Overnight Freezer Monitoring for Grocers | Frostwick</span>` : "<span>Night Shift | Frostwick</span>"}</div>
  <div class="page-body"><h3>${angle().name}</h3>
  ${on("geo") ? mark("geo", "Night Shift is an overnight freezer monitoring service from Frostwick Refrigeration, built for independent grocers with one to three stores.") : "<p>Meet the newest member of your night crew.</p>"}
  <p>${angle().line}</p>
  ${on("aeo") ? mark("aeo", "How does overnight freezer monitoring work?", "h4") + mark("aeo", "Sensors track how each freezer behaves through the night. When the pattern starts to drift, a technician calls the store owner and talks through what to do next.") : ""}
  ${on("seo") ? mark("seo", "<u>See the Night Shift product sheet</u>") : ""}
  <span class="cta">${cta()}</span></div></div>`;
}

const PAPERS = [
  { id: "request", name: "Launch request", by: "From sales", body: () => `<p class="from">Head of sales, Frostwick Refrigeration</p><p class="letter">${REQUEST}</p>` },
  { id: "call", name: "Kickoff notes", by: "From you", body: () => `<dl>${CALL.map((c, i) => `<dt>${c.field}</dt><dd>${c.note}${s.asked.includes(i) ? "" : " (Followed up by email.)"}</dd>`).join("")}</dl>` },
  { id: "sources", name: "Labeled sources", by: "From you", body: () => `<dl>${SOURCES.map((x) => `<dt>${tag(x[2])}</dt><dd><b>${x[0]}</b><br>${x[3]}</dd>`).join("")}</dl>` },
  { id: "brief", name: "Creative brief", by: "From you", body: () => briefList() },
  { id: "strategy", name: "Strategy summary", by: "Market research and product marketing", body: () => strategyBody() },
  { id: "plan", name: "Production plan", by: "Content planning", body: () => `<dl>${Object.entries(ASSETS).map(([k, a]) => `<dt>${tag(a.call)}</dt><dd><b>${a.name}</b>${s.picks.includes(k) ? "" : a.call === "Blocked" ? "" : ", held for later"}<br>${a.why}</dd>`).join("")}<dt>${tag("Create")}</dt><dd><b>Landing page</b><br>Handled by web and search, on its own track.</dd></dl>` },
  { id: "draft", name: "Campaign copy", by: "Drafting", body: () => s.picks.map((k) => COPY[k]()).join("") },
  { id: "review", name: "Brand review", by: "Brand review", body: () => fixes() },
  { id: "web", name: "Landing page", by: "Web and search", body: () => webPage(false) },
];
/* A stage counts as done once the visitor has moved past it. */
const done = (id) => s.max > SCREENS.findIndex((x) => x.id === id) || (id === "review" && s.ran.review);

const REQUEST = "We're launching a new service called Night Shift. It watches a grocer's freezers overnight and gets a technician on the phone before anything thaws. Independent grocers first. The regional trade show is eight weeks out. Can marketing have something by then?";

function briefList() {
  return `<dl>${CALL.map((c, i) => `<dt>${c.field}</dt><dd>${c.note}${s.asked.includes(i) ? "" : " <small>(You skipped this one on the call, so marketing followed up by email.)</small>"}</dd>`).join("")}<dt>Deadline</dt><dd>The regional trade show, eight weeks out.</dd><dt>Next step</dt><dd><b>${cta()}</b></dd></dl>`;
}
function strategyBody() {
  return `<dl><dt>Audience</dt><dd>Owners of one to three independent grocery stores, who are often their own night staff.</dd>
  <dt>Positioning</dt><dd>Night Shift is the overnight watch for grocers who can't be in the store around the clock.</dd>
  <dt>Messages</dt><dd>It notices change early. A technician calls you. It works while you don't.</dd>
  <dt>Needs proof</dt><dd>"Cuts spoilage in half." No approved source, so it stays out.</dd>
  ${s.angle ? `<dt>Approved angle</dt><dd><b>${angle().name}</b></dd>` : ""}</dl>
  ${status(s.angle ? "Angle: chosen by a person." : "Decision for a person: choose the angle.", s.cta === "trial" ? "Decision for a person: get sales to confirm the 30-night trial." : "Next stage: content plan.")}`;
}
function fixes() {
  return DRAFT.filter((d) => d.bad).map((d) => `<div class="fix">${tag("Flagged", d.bad)}<del>${d.t}</del><ins>${d.fix}</ins></div>`).join("") + status("Voice, claims, and source labels checked.", "This is a readiness check. A person still approves the copy.");
}

/* ---------- Scenes ---------- */
const btn = (act, text, cls = "next", extra = "") => `<button type="button" class="${cls}" data-act="${act}" ${extra}>${text}</button>`;
const moves = (next, extra = "") => `<div class="moves">${next}${extra}${s.at ? btn("back", "Back", "back") : ""}</div>`;
const head = (title, ...text) => `${here().stage ? stages() : ""}<h2 tabindex="-1">${title}</h2>${here().building ? `<p class="building">${tag("Progress", "In progress")} We're still building this step. Here's how it's meant to work.</p>` : ""}${text.map((t) => `<p>${t}</p>`).join("")}`;
const pick = (act, v, on, name, text, extra = "", off = false) => `<button type="button" class="pick" data-act="${act}" data-v="${v}" aria-pressed="${on}" ${off ? "disabled" : ""}><b>${name}</b>${text}${extra}</button>`;

function stages() {
  return `<ul class="stages" aria-label="MOM's stages">${SCREENS.map((x, i) => (x.stage ? `<li><button type="button" data-act="go" data-v="${i}" ${i === s.at ? 'aria-current="step"' : ""}>${x.stage}</button></li>` : "")).join("")}</ul>`;
}
function log(id) {
  const n = s.ran[id] === true ? LOG[id].length : s.ran[id] || 0;
  if (!n) return "";
  return `<ol class="log">${LOG[id].slice(0, n).map(([a, b, t]) => `<li class="${a === "mom" ? "out" : "in"}"><b>${NAME[a]} to ${b === "you" ? "you" : NAME[b]}</b>${t}</li>`).join("")}</ol>`;
}
/* A stage MOM runs: a button first, then the log, then the result. */
function run(id, label, result, next) {
  if (s.ran[id] === true) return (s.signed && id === "package" ? "" : log(id)) + result + next;
  return moves(btn("run", label));
}

const SCENE = {
  request: () => head("Somebody has something new to sell", "It usually arrives as a message, and it's usually missing the good part.") +
    `<div class="panel"><p class="from">Head of sales, Frostwick Refrigeration</p><p class="letter">${REQUEST}</p></div>
    <div class="two"><div class="panel"><h3>What we know</h3><ul class="plain"><li>What it is</li><li>Who it's for</li><li>When it's due</li></ul></div>
    <div class="panel"><h3>What we don't</h3><ul class="plain"><li>Why a grocer would choose it</li><li>What we can prove</li><li>What we want them to do next</li></ul></div></div>
    ${s.eager ? `<p class="reply">You could. You'd get a perfectly pleasant page about freezers that would fit any refrigeration company in the country. The missing half is in somebody's head, so let's go ask.</p>` : ""}
    ${moves(btn("next", "Book the kickoff call"), s.eager ? "" : btn("eager", "Just start writing", "other"))}`,

  call: () => head("Ask the person who's been inside the freezer", "The field service lead has 40 minutes and strong opinions. We record the call, because the best lines never make it into anyone's notes. Pick your questions.") +
    `<div class="call"><div class="asks">${CALL.map((c, i) => (s.asked.includes(i) ? `<div><p>${c.q}</p><blockquote>${c.a}</blockquote></div>` : `<button type="button" data-act="ask" data-v="${i}">${c.q}</button>`)).join("")}</div>
    <div class="panel notes"><h3>What marketing writes down</h3>${s.asked.length ? `<dl>${CALL.map((c, i) => (s.asked.includes(i) ? `<dt>${c.field}</dt><dd>${c.note}</dd>` : "")).join("")}</dl>` : "<p>Nothing yet. Ask something.</p>"}</div></div>
    ${moves(btn("next", s.asked.length ? "Wrap up the call" : "Skip the questions"))}`,

  sources: () => {
    const all = SOURCES.every((x, i) => s.labels[i] === x[2]);
    return head("Check the shelves, then label everything", "This isn't the first time an expert has explained freezers. Old webinars, training sessions, and technical decks add depth, so they join the call in our approved knowledge collections. Each one gets a label that tells the agents how far they can trust it. Try labeling these.") +
      `<div class="legend">${Object.entries(LABELS).map(([k, t]) => `<p>${tag(k)}<br>${t}</p>`).join("")}</div>
      <ul class="sources panel">${SOURCES.map((x, i) => `<li><span><b>${x[0]}</b><small>${x[1]}</small></span><span class="set" role="group" aria-label="Label for ${x[0]}">${Object.keys(LABELS).map((k) => `<button type="button" data-act="label" data-v="${i}:${k}" aria-pressed="${s.labels[i] === k}">${k}</button>`).join("")}</span>${s.labels[i] ? `<p>${s.labels[i] === x[2] ? "Yes. " : `Not quite. This one's ${x[2]}. `}${x[3]}</p>` : ""}</li>`).join("")}</ul>
      ${all ? `<p class="reply">Every source is labeled. The agents can now learn from the expert without quoting the expert.</p>` : ""}
      ${moves(btn("next", "Write the brief"), all ? "" : btn("labelall", "Label them for me", "other"))}`;
  },

  brief: () => head("Write the brief", "Everything so far becomes one page. MOM can plan a launch, but deciding what it's for is still your job.") +
    `<div class="sheet"><h3>Creative brief: Night Shift</h3>${briefList()}</div>
    <div><p class="askline">What should a grocer do next?</p><div class="choices">${Object.entries(CTA).map(([k, c]) => pick("cta", k, s.cta === k, c.name, c.why)).join("")}</div></div>
    ${moves(btn("next", "Hand it to MOM"))}`,

  strategy: () => head("MOM calls the strategists", "MOM is our Marketing Operations Manager, the hub agent. It doesn't write the strategy. It knows who to ask, in what order, and what to hand them.") +
    run("strategy", "Start the strategy stage",
      `<div class="sheet"><h3>Strategy summary</h3>${strategyBody()}</div>
      <div><p class="askline">Your call: which angle leads?</p><div class="choices">${Object.entries(ANGLE).map(([k, a]) => pick("angle", k, s.angle === k, a.name, a.why, k === "early" ? `<br>${tag("Approved", "Recommended by product marketing")}` : "")).join("")}</div></div>`,
      moves(btn("next", s.angle ? "Approve the strategy" : "Choose an angle first", "next", s.angle ? "" : "disabled"))),

  plan: () => {
    const left = 3 - s.picks.length;
    return head("Decide what to make", "The content strategist checks the library before anyone creates anything. Sometimes the piece you need already exists and wants a fresh coat of paint.") +
      run("plan", "Start the content plan",
        `<div><p class="askline">There's room for three pieces before the trade show. ${left > 0 ? `Pick ${left} more.` : "Swap any you like."}</p>
        <div class="choices">${Object.entries(ASSETS).map(([k, a]) => pick("asset", k, s.picks.includes(k), a.name, a.why, `<br>${tag(a.call)}`, a.locked || a.call === "Blocked")).join("")}</div></div>
        <p>The landing page isn't on this list because web content runs on its own track. You'll see it in a minute.</p>`,
        moves(btn("next", left > 0 ? `Pick ${left} more` : "Approve the plan", "next", left > 0 ? "disabled" : "")));
  },

  draft: () => {
    const n = s.caught.length;
    return head("Read the first draft", "The drafting agent writes each piece from the approved messages.") +
      run("draft", "Start drafting",
        `<p class="lead"><b>We planted three mistakes in this one-pager.</b> One has no proof, one is lifted from the expert call, and one doesn't sound like a person. Click the lines you'd flag.</p>
        <div class="sheet hunt"><h3>${angle().name}</h3>${DRAFT.map((d, i) => {
          const c = s.caught.includes(i), f = s.fine.includes(i);
          return `<button type="button" data-act="flag" data-v="${i}" class="${c ? "caught" : f ? "fine" : ""}">${d.t}</button>${c || f ? `<p class="said">${c ? d.say : d.ok}</p>` : ""}`;
        }).join("")}</div>
        <p><b>${n} of 3 found.</b> ${n === 3 ? "You have the eye for this." : "Brand review will catch whatever you leave."}</p>
        ${s.picks.length > 1 ? `<p>Also drafted: ${chosen().slice(1).join(" and ")}. You can open them from the launch folder after this stage.</p>` : ""}`,
        moves(btn("next", "Send it to review")));
  },

  review: () => head("The system checks itself first", "Before a person spends time on a draft, the brand reviewer goes through it for voice, claims, and anything borrowed from an expert.") +
    run("review", "Start the review",
      `<div class="sheet"><h3>Three fixes</h3>${fixes()}</div>
      <p>${s.caught.length === 3 ? "You and the reviewer found the same three." : s.caught.length ? `You'd found ${s.caught.length} of these already.` : "That's what the first filter is for."} But every one of them broke a rule. The next problem doesn't.</p>`,
      moves(btn("next", "Read it as a person"))),

  revise: () => {
    const last = s.sent[s.sent.length - 1], good = s.sent.includes(2), spent = s.sent.length >= 2 && !good;
    const line = s.byHand ? BETTER : s.sent.length ? NOTES[last].out : DRAFT[4].t;
    return head("The draft is clean. It still isn't right.", "One line made it through every check. Nothing in the rulebook objects to it, but a grocer who hired that night crew might.") +
      `<div class="sheet"><p class="from">${s.byHand ? "Your edit" : s.sent.length ? `After round ${s.sent.length}` : "From the one-pager"}</p><p class="letter">${line}</p></div>
      ${s.sent.length ? `<p class="reply">${s.byHand ? "Two rounds are up, so MOM stopped and gave the line back to a person. You wrote it yourself. That's allowed, and sometimes it's faster." : NOTES[last].say}</p>` : ""}
      ${good || s.byHand ? "" : spent ? "" : `<div><p class="askline">${s.sent.length ? "Round 2 is the last one. Send a better note." : "Send the drafting agent a note"}</p><div class="choices">${NOTES.map((n, i) => (s.sent.includes(i) ? "" : `<button type="button" class="pick" data-act="note" data-v="${i}">${n.t}</button>`)).join("")}</div></div>`}
      ${moves(good || s.byHand ? btn("next", "Approve the copy") : spent ? btn("byhand", "Fix the line yourself") : btn("next", "Send a note first", "next", "disabled"))}`;
  },

  web: () => head("The web page gets its own crew", "A one-pager gets handed to somebody. A web page has to be found first, so a specialist in search reviews the draft before you do.") +
    run("web", "Start the web page",
      `<div><p class="askline">Apply the specialist's suggestions and watch the page change</p><div class="choices">${Object.entries(LENS).map(([k, l]) => pick("lens", k, s.lens.includes(k), `${l.name}`, `<b style="font-size:16px">${l.full}</b>${l.why}`)).join("")}</div></div>${webPage(true)}`,
      moves(btn("next", s.lens.length ? "Approve the page" : "Approve it as drafted"))),

  package: () => {
    const open = [s.cta === "trial" && "Get sales to confirm the 30-night trial.", "Ask the pilot store for permission to tell its story.", "Collect real spoilage numbers before anyone claims any.", !s.lens.length && "The page went out without search suggestions. Revisit them."].filter(Boolean);
    const calls = ["cta", "strategy", "plan", "revise", "web"].filter((k) => s.calls[k]).map((k) => ({ cta: "chose what we ask grocers to do", strategy: "picked the angle", plan: "approved the plan", revise: "sent the draft back until it was right", web: "approved the web page" })[k]);
    const list = calls.length > 2 ? `${calls.slice(0, -1).join(", ")}, and ${calls[calls.length - 1]}` : calls.join(" and ");
    return head(s.signed ? "That's one launch" : "Everything comes home in one folder", s.signed ? "" : "MOM collects what every agent made and hands you a single go-to-market package. Open anything.").replace("<p></p>", "") +
      run("package", "Collect the package",
        `${s.signed ? `<p class="stamp">Signed off</p><p>${list ? `You ${list}. ` : ""}MOM approved nothing, which is how we built it.</p>` : ""}
        <ul class="papers">${PAPERS.map((p) => `<li><button type="button" data-act="open" data-v="${p.id}"><b>${p.name}</b><small>${p.by}</small></button></li>`).join("")}</ul>
        <div class="panel"><h3>Still needs a person</h3><ul class="plain">${open.map((t) => `<li>${t}</li>`).join("")}</ul></div>`,
        s.signed ? `<div class="moves"><a class="go" href="${ARTICLE.start}">Read how we built the real one</a>${btn("again", "Start over", "other")}</div>` : moves(btn("sign", "Sign off on the launch")));
  },
};

/* ---------- Drawing the crew ---------- */
const TOOL = {
  mom: `<rect x="66" y="78" width="30" height="38" rx="4" fill="#fff"/><rect x="74" y="73" width="14" height="9" rx="3" fill="#15131c"/><path d="M72 91h18M72 99h18M72 107h11" stroke="#8d9ab0" stroke-width="3.5"/>`,
  research: `<path d="m82 100 12 14" stroke="#15131c" stroke-width="7" stroke-linecap="round"/><circle cx="76" cy="90" r="13" fill="#c9e4ff" stroke="#15131c" stroke-width="5"/>`,
  product: `<path d="M64 92h10l20-13v40L74 106H64z" fill="#ff5c1a"/><path d="M64 92h10v14H64z" fill="#d63f00"/>`,
  content: `<rect x="62" y="80" width="34" height="32" rx="4" fill="#fff"/><path d="M62 84a4 4 0 0 1 4-4h26a4 4 0 0 1 4 4v6H62z" fill="#ff5c1a"/><path d="M68 97h6M78 97h6M88 97h4M68 105h6M78 105h6" stroke="#15131c" stroke-width="4.5"/>`,
  drafter: `<path d="m64 112 4-13 24-24 9 9-24 24z" fill="#ffd84d"/><path d="m64 112 4-13 9 9z" fill="#15131c"/><path d="m86 81 6-6 9 9-6 6z" fill="#ff5c1a"/>`,
  brand: `<circle cx="80" cy="96" r="17" fill="#ff5c1a"/><path d="m72 96 6 7 11-13" stroke="#15131c" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  web: `<rect x="60" y="80" width="40" height="32" rx="5" fill="#fff"/><path d="M60 85a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v5H60z" fill="#15131c"/><path d="M66 98h28M66 105h18" stroke="#8fa0ff" stroke-width="4"/>`,
};
function figure(id) {
  if (id === "you") return `<svg viewBox="0 0 110 124" aria-hidden="true"><path d="M20 124v-12a24 24 0 0 1 24-24h22a24 24 0 0 1 24 24v12z" fill="#ff5c1a"/><path d="M20 124v-12a24 24 0 0 1 24-24h6c-10 8-14 20-14 36z" fill="#d63f00"/><path d="M46 78h18v14a9 9 0 0 1-18 0z" fill="#e0a287"/><circle cx="55" cy="58" r="26" fill="#f2bfa6"/><path d="M29 60c-4-26 10-38 28-38 16 0 28 12 24 36-6-4-9-10-10-16-10 6-28 6-36 4-2 4-4 9-6 14z" fill="#15131c"/><circle cx="46" cy="61" r="3" fill="#15131c"/><circle cx="65" cy="61" r="3" fill="#15131c"/><path d="M48 71q7 6 14 0" stroke="#15131c" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  const mom = id === "mom", a = mom ? "#ff5c1a" : "#2438f0", b = mom ? "#d63f00" : "#1626b8";
  return `<svg viewBox="0 0 110 124" aria-hidden="true"><path d="M50 26V12" stroke="#15131c" stroke-width="4"/><circle cx="50" cy="8" r="7" fill="${mom ? "#ffd84d" : "#ff5c1a"}"/><path d="M20 124v-14a20 20 0 0 1 20-20h20a20 20 0 0 1 20 20v14z" fill="${a}"/><path d="M20 124v-14a20 20 0 0 1 20-20h4c-7 8-10 18-10 34z" fill="${b}"/><rect x="6" y="44" width="10" height="22" rx="5" fill="#15131c"/><rect x="84" y="44" width="10" height="22" rx="5" fill="#15131c"/><rect x="12" y="24" width="76" height="62" rx="19" fill="#fff"/><path d="M31 24h12c-9 8-12 18-12 31s3 23 12 31H31a19 19 0 0 1-19-19V43a19 19 0 0 1 19-19z" fill="#c4c8e6"/><rect x="22" y="38" width="58" height="32" rx="13" fill="#15131c"/><circle cx="40" cy="52" r="5.5" fill="#8fa0ff"/><circle cx="62" cy="52" r="5.5" fill="#8fa0ff"/><path d="M45 61q6 4 12 0" stroke="#8fa0ff" stroke-width="3" fill="none" stroke-linecap="round"/>${TOOL[id]}</svg>`;
}
$("crew").innerHTML = CREW.map(([id, name]) => `<div data-id="${id}">${figure(id)}<span>${name}</span></div>`).join("");

function light(ids) {
  const order = CREW.map((c) => c[0]);
  const far = Math.max(...ids.map((i) => order.indexOf(i)));
  for (const node of $("crew").children) {
    const at = order.indexOf(node.dataset.id);
    node.classList.toggle("on", ids.includes(node.dataset.id));
    node.classList.toggle("wired", at > (ids.includes("you") ? 0 : 1) && at <= far && ids.length > 1);
  }
}

/* ---------- Showing things ---------- */
function draw() {
  const now = here();
  const active = document.activeElement?.dataset?.act ? [document.activeElement.dataset.act, document.activeElement.dataset.v] : null;
  $("rail").innerHTML = STEPS.map((name, i) => `<li class="${i === now.step ? "now" : i <= SCREENS[s.max].step ? "done" : ""}"><button type="button" data-act="step" data-v="${i}" aria-label="Step ${i + 1}: ${name}${soon(i) ? ", in progress" : ""}" ${i === now.step ? 'aria-current="step"' : ""}><i>${i + 1}</i>${name}${soon(i) ? "<small>In progress</small>" : ""}</button></li>`).join("");
  railNow.textContent = `Step ${now.step + 1} of 8: ${STEPS[now.step]}${now.building ? " (in progress)" : ""}`;
  $("scene").innerHTML = typeof s.ran[now.id] === "number" ? (now.stage ? stages() : "") + log(now.id) : SCENE[now.id]();
  $("folder").parentNode.hidden = now.id === "package" && s.ran.package === true;
  const ready = PAPERS.filter((p) => done(p.id));
  $("folder").innerHTML = ready.length ? ready.map((p) => `<li><button type="button" data-act="open" data-v="${p.id}">${p.name}</button></li>`).join("") : "<li>Empty. Give it a minute.</li>";
  $("why").innerHTML = `<h3>Why we built it this way</h3><p>${now.why[0]}</p>${now.why[1] ? `<a class="go" href="${now.why[1]}">${now.why[2]}</a>` : ""}${now.story ? `<div class="story-note"><h3>This one really happened</h3><p>${now.story}</p></div>` : ""}`;
  const step = LOG[now.id] && typeof s.ran[now.id] === "number" ? LOG[now.id][s.ran[now.id] - 1] : null;
  light(step ? [step[0], step[1]] : now.who);
  if (active) {
    const same = [...document.querySelectorAll(`[data-act="${active[0]}"]`)].find((n) => n.dataset.v === active[1]);
    (same || $("scene").querySelector("h2"))?.focus({ preventScroll: true });
  }
}
const railNow = document.createElement("p");
railNow.className = "rail-now";
$("rail").after(railNow);

function go(i) {
  timers.forEach(clearTimeout);
  timers = [];
  /* A stage that was interrupted counts as finished. */
  for (const k in s.ran) if (s.ran[k]) s.ran[k] = true;
  s.at = i;
  s.max = Math.max(s.max, i);
  /* Jumping past the strategy means taking product marketing's recommendation. */
  if (i > 4 && !s.angle) s.angle = "early";
  if (i > 5) while (s.picks.length < 3) s.picks.push(["email", "post", "guide"].find((k) => !s.picks.includes(k)));
  draw();
  $("console").scrollIntoView({ block: "start" });
  $("scene").querySelector("h2").focus({ preventScroll: true });
}

function start(id) {
  const lines = LOG[id];
  const finish = () => { s.ran[id] = true; draw(); $("scene").querySelector("h2").focus({ preventScroll: true }); $("say").textContent = "The stage is finished. The result is below the messages."; };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
  $("crew").scrollIntoView({ block: "start" });
  lines.forEach((l, i) => timers.push(setTimeout(() => { s.ran[id] = i + 1; draw(); $("say").textContent = `${NAME[l[0]]} to ${NAME[l[1]]}: ${l[2]}`; }, i * 1300)));
  timers.push(setTimeout(finish, lines.length * 1300));
}

const toggle = (list, v) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
const ACT = {
  next: () => { s.calls[here().id === "brief" ? "cta" : here().id] = true; go(s.at + 1); },
  back: () => go(s.at - 1),
  go: (v) => go(+v),
  step: (v) => go(SCREENS.findIndex((x) => x.step === +v)),
  eager: () => { s.eager = true; draw(); },
  ask: (v) => { s.asked.push(+v); draw(); },
  label: (v) => { const [i, k] = v.split(":"); s.labels[i] = k; draw(); },
  labelall: () => { SOURCES.forEach((x, i) => (s.labels[i] = x[2])); draw(); },
  cta: (v) => { s.cta = v; draw(); },
  angle: (v) => { s.angle = v; draw(); },
  asset: (v) => { if (s.picks.includes(v) || s.picks.length < 3) s.picks = toggle(s.picks, v); else s.picks = [s.picks[0], s.picks[2], v]; draw(); },
  flag: (v) => { const d = DRAFT[v]; const list = d.bad ? "caught" : "fine"; if (!s[list].includes(+v)) s[list].push(+v); draw(); },
  note: (v) => { s.sent.push(+v); draw(); },
  byhand: () => { s.byHand = true; draw(); },
  lens: (v) => { s.lens = toggle(s.lens, v); draw(); },
  run: () => start(here().id),
  sign: () => { s.signed = true; draw(); $("console").scrollIntoView({ block: "start" }); $("scene").querySelector("h2").focus({ preventScroll: true }); },
  again: () => { s = fresh(); go(0); },
  open: (v) => { const p = PAPERS.find((x) => x.id === v); $("paper-title").textContent = p.name; $("paper-body").innerHTML = p.body(); $("paper").showModal(); $("paper").scrollTop = 0; },
};
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (b) ACT[b.dataset.act](b.dataset.v);
});
$("paper-close").addEventListener("click", () => $("paper").close());
$("paper").addEventListener("click", (e) => { if (e.target === $("paper")) $("paper").close(); });
draw();
