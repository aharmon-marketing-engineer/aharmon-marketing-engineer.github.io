/*
  This is the file to edit when you add a project or an article.
  Text goes between the quotation marks. Every line inside { } ends with a comma.

  SHOW_DRAFT_NOTES
    true   shows dashed boxes where text is still missing, for previews
    false  hides them, and hides anything with no real content yet.
           It also hides any project marked  hold: true
*/
const SHOW_DRAFT_NOTES = false;

const STATUSES = ["Live & Working", "Work in Progress", "Proof of Concept", "Beautifully Unfinished", "Signed Off"];

/*
  Leave an answer as "" when you don't have it yet.
  art can be "monitor", "relay", or "window".
  live is an optional list of what is running today, and bench is what comes next.
  play is an optional page to open in the player, such as a game.
  shots is an optional list of screenshots, used in place of the art.
  hold: true keeps a project off the page until you remove that line. Anyone can
  still read this file in a public repository, so move the entry and its images
  out before publishing if they need to stay private.
*/
const PROJECTS = [
  {
    title: "IT Manager Simulator",
    status: "Work in Progress",
    art: "monitor",
    shots: [
      { file: "images/it-manager-cto-floor.webp", label: "The CTO's floor", alt: "Pixel-art office with a server room, security desks, a corner office, and a break room, under dials for complexity, cost, and risk." },
      { file: "images/it-manager-supply-closet.webp", label: "The supply closet", alt: "Pixel-art supply closet with one IT manager at a folding table, surrounded by boxes and a hand-lettered sign." },
      { file: "images/it-manager-work-board.webp", label: "The work board", alt: "Work screen showing ticket queues for infrastructure, security, support, and apps and data, with a project in progress below." },
    ],
    summary: "A browser strategy game that takes you from supply closet to CTO, one overcommitted month at a time.",
    idea: "Let people play the job.",
    problem: "Pure curiosity about what a marketer who only dabbles in code can truly do with today's AI tools.",
    created: "A playable prototype in a single HTML file, with four offices, 34 technologies, and a CEO who grades on their own curve.",
    made: "It started as a conversation with Copilot, then grew a rulebook and an Excel \"game engine.\" Google AI Studio helped with the concept art and interface design, Copilot turned that into a working game, and trial and error did the rest.",
    how: "Each turn is a month. Your team earns Work Points, and you split them between tickets, projects, and research. Keep Complexity, Cost, and Risk green, or start explaining yourself.",
    credit: "The branding in the game appears with permission.",
    learned: "How versatile Copilot, Claude, and Google AI Studio really are, and how easy it can be to be a citizen developer in 2026, if you're armed with creativity and the patience to prompt-craft your way to victory.",
    play: "it-manager.html",
    playText: "Play the game",
    link: "",
    linkText: "",
    needs: "",
  },
  {
    title: "Agentic marketing ecosystem",
    status: "Live & Working",
    art: "relay",
    summary: "Teams of AI agents that research, plan, and draft alongside real marketers, with a human signing off between every stage.",
    idea: "Hand the busywork to machines and leave the judgment calls to people.",
    problem: "A keynote slide showed an org chart full of AI agents. It looked great. I wanted to know how it would actually work in real life.",
    created: "A set of specialist agents in Microsoft Copilot Studio, one shared library they all trust, and a hub agent (we call it MOM) that runs the show.",
    how: "The hub calls the right specialist at the right moment and passes along what the last one learned. Nothing moves to the next stage until a person approves it.",
    learned: "Building an agent is the easy part. The hard part is deciding who hands off what, which sources to trust, and where a person steps in.",
    live: [
      ["Asset intake", "A librarian agent reads each new marketing file, tags it, and shelves it where people can find it."],
      ["Asset finder", "A concierge in Teams points colleagues to approved assets and upcoming events."],
      ["Sales answers", "Four sales support agents answer solution questions from approved material."],
      ["Market intelligence", "A specialist turns approved research sources into one consistent brief."],
      ["Campaign planning", "The hub takes a campaign request through strategy and content planning, one approval at a time."],
      ["Drafting", "A drafting agent turns the approved plan into a first draft for a person to review."],
      ["Brand review and revisions", "An assistant checks each draft against brand guidelines, and the fixes go in before the official review."],
      ["Monthly content audit", "On the first Monday of the month, the hub checks the library for gaps and reports back."],
    ],
    bench: "In progress: web content and search review (SEO, AEO, and GEO). Still on the bench: partner promotions and performance reporting.",
    link: "agentic-marketing.html",
    linkText: "Walk through a launch",
    needs: "",
  },
  {
    title: "The Encryptids",
    status: "Beautifully Unfinished",
    shots: [
      { file: "images/encryptids-cast.webp", label: "The cast", alt: "Ten Encryptid portraits in a grid, from Shadow Hack to Speedster." },
      { file: "images/encryptids-cards-shadow-hack-data-juggler.webp", label: "The cards", alt: "Two orange trading cards: Shadow Hack, a hooded figure with a glowing blade, and Data Juggler, a performer juggling charts." },
      { file: "images/encryptids-card-back.webp", label: "The card back", alt: "Orange card back with a tilted yellow oval reading Encryptids." },
    ],
    summary: "Twelve everyday IT problems, reimagined as trading card monsters.",
    idea: "Turn the problems that keep IT up at night into characters people want to meet.",
    problem: "Cold emails are easy to ignore. A trading card aimed at Millennials who grew up on them is not.",
    created: "Twelve characters with backstories, equipment, techniques, and weaknesses, plus a card design and a companion booklet. One prototype card was printed. The idea later became a series of LinkedIn image carousels.",
    made: "ChatGPT helped list the problems and sketch the personalities, DALL-E drew the portraits, and the cards came together in Adobe Illustrator.",
    how: "Each monster belongs to a class and falls to the matching Solution card. There's no game to play. The cards were made to start conversations.",
    learned: "How to prompt for artwork sets that need consistent results across a wide range of images. Also, sometimes the world is not ready to take whimsical ideas to production, and some ideas are better left to gather dust in the archives.",
    link: "encryptids.html",
    linkText: "Meet the monsters",
    needs: "",
  },
  {
    title: "Ping: A Firewalls.com Podcast",
    status: "Signed Off",
    shots: [
      { file: "images/ping-cover.webp", label: "The cover", alt: "The Ping cover art: five signal bars climbing from green to dark red above the word PING." },
    ],
    summary: "Fifty-eight episodes about network security, one of which stars Ebenezer Scrooge.",
    idea: "Make network security something people can follow without a networking degree.",
    problem: "The small business owners who most need to understand the subject have the least time for its vocabulary.",
    created: "A biweekly podcast, co-hosted with Kevin Baxter from August 2019 to November 2021. It ran 58 episodes, about 41 hours.",
    made: "We recorded in the Firewalls.com studio, then over Zoom during the pandemic. I booked guests, wrote scripts, edited, and promoted.",
    how: "A featured topic, usually an expert interview, followed by security headlines. Early episodes added an Engineer's Minute, later ones a Ransomware Reckoning.",
    learned: "The rigor of a scheduled, scripted production, and how to carry improv's \"Yes, and...\" into interviews with experts who know more than I do.",
    link: "ping.html",
    linkText: "Tune in",
    needs: "",
  },
  {
    title: "This workshop",
    status: "Work in Progress",
    art: "window",
    summary: "The site you're standing in, which will probably never be finished.",
    idea: "Build a portfolio that behaves like a workshop.",
    problem: "Most portfolios tell you what someone did. Few of them show you how it works.",
    created: "A small site with a lamp that reveals the wiring.",
    how: "Pull the lamp cord. The paint comes off and the notes come out.",
    learned: "",
    link: "#workshop",
    linkText: "Go find the lamp",
    needs: "",
  },
];

/*
  Marketing pieces. Each one gets a full-width card.
  pages is two or three pictures of the piece, front one first.
  landscape: true is for pieces with sideways pages.
  file is an optional PDF that opens in the browser.
*/
const MARKETING = [
  {
    title: "Enterprise Cost Reduction Playbook",
    kind: "Longform guide for CFOs, 34 pages",
    pages: ["images/playbook-cover.webp", "images/playbook-game-film.webp", "images/playbook-cfo-brief.webp"],
    alt: "Three pages of the playbook, with the dark green cover in front. Chalk arrows and dollar signs are drawn on it like a football play.",
    summary: "Fourteen plays for finding the waste in an IT budget, drawn up like a game plan and built to come apart into 19 smaller handoffs.",
    role: "Planning, research, drafting, editing, layout, and design, all by hand in Word, InDesign, and Adobe Acrobat.",
    link: "playbook.html",
    linkText: "See how it's put together",
    file: "playbook/enterprise-cost-reduction-playbook.pdf",
    fileText: "Read the PDF (5.6 MB)",
  },
  {
    title: "Smarter Campus Networks",
    kind: "Product guide for higher ed IT, 10 pages",
    pages: ["images/campus-cover.webp", "images/campus-outcomes.webp", "images/campus-scenarios.webp"],
    alt: "Three pages of the guide, with the cover in front: a bold orange and charcoal headline above students crossing a campus at dusk.",
    summary: "A guide to Juniper Mist AI for the people who keep campus Wi-Fi running. It covers what the product does, what it won't do, and how to test it before you commit.",
    role: "Subject matter expert interviews, all of the writing, and the design in InDesign.",
    link: "campus-guide.html",
    linkText: "See how it's put together",
    file: "campus-guide/smarter-campus-networks-guide.pdf",
    fileText: "Read the PDF (1.1 MB)",
  },
  {
    title: "The Peace of Mind QSR Kitchen",
    kind: "Infographic for quick service restaurants, 2 pages",
    pages: ["images/qsr-front.webp", "images/qsr-back.webp"],
    landscape: true,
    alt: "Both sides of the infographic, with the front on top: an orange title banner above a cutaway restaurant ringed by eleven callouts.",
    summary: "The technology behind a fast food lunch rush, drawn as a restaurant you can look inside. Eleven callouts show what each system does and where it does it.",
    role: "Research, planning, writing, and design, end to end in Illustrator.",
    link: "qsr-kitchen.html",
    linkText: "Look around the restaurant",
    file: "qsr-kitchen/peace-of-mind-qsr-kitchen.pdf",
    fileText: "Open the PDF (2 MB)",
  },
  {
    title: "The Video Project Watcher",
    kind: "Scheduled AI workflow, built with Claude",
    pages: ["images/watcher-clip.webp", "images/watcher-paper-edit.webp"],
    landscape: true,
    alt: "Drawing of a finished video clip, with a technician speaking in front of grocery freezers. The plan for the edit sits behind it.",
    summary: "Every weekday morning it checks a folder for new interview footage. It proposes the clips, waits for a yes, and hands back finished drafts with captions.",
    role: "The goal, the workflow, the house rules, the transcripts, and the final say on every clip list. Claude wrote the code and does the editing.",
    link: "video-watcher.html",
    linkText: "Follow a project through",
  },
];

/* The first entry gets the big treatment. An entry with no title is a draft slot.
   hold: true keeps an entry off the page unless SHOW_DRAFT_NOTES is true. */
const WRITING = [
  {
    title: "Building an agentic marketing ecosystem",
    kind: "LinkedIn series",
    blurb: "The wins, the walls, and the error messages that redrew the org chart.",
    link: "https://www.linkedin.com/pulse/how-would-actually-work-real-life-andrew-harmon-otbac/",
    linkText: "Start the series",
  },
  {
    title: "Man In The Middle Attacks: How to Keep Your Online Footsteps Hidden",
    kind: "From the archive, Oct 9, 2017",
    blurb: "No longer do criminals need to crawl through the ventilation system to smuggle a bug onto your mainframe.",
    link: "https://www.linkedin.com/pulse/man-middle-attacks-how-keep-your-online-footsteps-hidden-harmon",
    linkText: "Read it on LinkedIn",
  },
  {
    title: "What's behind the cybercrime wave?",
    kind: "From the archive, Aug 29, 2017",
    blurb: "The gold rush started and a marketplace has rushed in to sell pickaxes and shovels and minecarts that will let the everyman become the hackerman.",
    link: "https://www.linkedin.com/pulse/whats-behind-cybercrime-wave-andrew-harmon",
    linkText: "Read it on LinkedIn",
  },
  {
    title: "Securing Your Next Team Huddle: Bite-sized safety squeezed into team training",
    kind: "From the archive, Aug 25, 2017",
    blurb: "Employees should feel like the guards, not the prisoners.",
    link: "https://www.linkedin.com/pulse/securing-your-next-team-huddle-bite-sized-safety-squeezed-harmon",
    linkText: "Read it on LinkedIn",
  },
];

/*
  The published articles in the LinkedIn series, oldest first.
  Without a link, an article shows only while SHOW_DRAFT_NOTES is true.
*/
const SERIES = [
  {
    date: "Dec 11, 2026",
    title: "But How Would It Actually Work in Real Life? An Agentic Marketing Journey",
    line: "Yeah, sure. Looks great on a slide. But how would it actually work in real life?",
    link: "https://www.linkedin.com/pulse/how-would-actually-work-real-life-andrew-harmon-otbac/",
  },
  {
    date: "Dec 14, 2026",
    title: "Don't End Up the Courier: Handoffs Are Agent Work, Too",
    line: "The agents get faster. You don't. You just get busier!",
    link: "https://www.linkedin.com/pulse/dont-end-up-courier-handoffs-agent-work-too-andrew-harmon-rtt5c/",
  },
  {
    date: "Dec 15, 2026",
    title: "Before the Agents Could Think, They Had to Find Things: The Library Under Everything",
    line: "Yes, the most future-proof piece of our AI architecture is an Excel table. I've made peace with this.",
    link: "https://www.linkedin.com/pulse/before-agents-could-think-had-find-things-library-under-andrew-harmon-hixbc/",
  },
  {
    date: "Dec 16, 2026",
    title: "Managing Agents Works a Lot Like Managing People, at Machine Speed and Face Value",
    line: "Agents don't do osmosis. They do exactly what the job description says, and nothing it forgot to say.",
    link: "https://www.linkedin.com/pulse/managing-agents-works-lot-like-people-machine-speed-face-harmon-gdw8c/",
  },
  {
    date: "Dec 17, 2026",
    title: "The Error Message That Redrew Our Org Chart",
    line: "The tallest structure is rarely the strongest one. The strongest is the one with the fewest places to fall.",
    link: "https://www.linkedin.com/pulse/error-message-redrew-our-org-chart-andrew-harmon-sv95c/",
  },
  {
    date: "Dec 18, 2026",
    title: "The Milestone I Almost Missed",
    line: "When AI-augmented work actually works, it doesn't feel like a revolution. It feels like a Wednesday.",
    link: "https://www.linkedin.com/pulse/milestone-i-almost-missed-andrew-harmon-84jkc/",
  },
  {
    date: "Dec 28, 2026",
    title: "The Red Pen Got a Promotion: Expert Input, Human-Shaped Output",
    line: "Rules catch words. Editors catch meaning.",
    link: "https://www.linkedin.com/pulse/red-pen-got-promotion-expert-input-human-shaped-output-andrew-harmon-yysec/",
  },
];

/*
  The bookshelf in How my brain works. spine is the short version printed on the
  book, and size is how thick and how tall it looks, in pixels.
*/
const BOOKS = [
  { title: "Influence: The Psychology of Persuasion", author: "Robert B. Cialdini", date: "First published in 1984",
    about: "A social psychologist explains the principles that lead people to say yes, and how to spot them at work.",
    spine: ["Influence", "Cialdini"], size: [72, 280] },
  { title: "Extreme Ownership: How U.S. Navy SEALs Lead and Win", author: "Jocko Willink and Leif Babin", date: "October 2015",
    about: "Two former SEAL officers turn combat lessons from Ramadi, Iraq, into leadership principles for teams and businesses.",
    spine: ["Extreme Ownership", "Willink"], size: [76, 304] },
  { title: "User Story Mapping: Discover the Whole Story, Build the Right Product", author: "Jeff Patton", date: "September 2014",
    about: "A guide to planning software by laying out the user's whole journey, so a team shares one picture before it builds the parts.",
    spine: ["User Story Mapping", "Patton"], size: [64, 290] },
  { title: "Unreasonable Hospitality: The Remarkable Power of Giving People More Than They Expect", author: "Will Guidara", date: "October 2022",
    about: "The former co-owner of Eleven Madison Park tells how generous, personal service helped make it the best restaurant in the world.",
    spine: ["Unreasonable Hospitality", "Guidara"], size: [72, 312] },
  { title: "The Chicago Manual of Style, 16th Edition", author: "University of Chicago Press", date: "August 2010",
    about: "The standard reference for American book publishing, with rules for grammar, punctuation, citations, and preparing a manuscript.",
    spine: ["Chicago Manual of Style", "16th Ed."], size: [104, 322] },
  { title: "Persuasive Technology: Using Computers to Change What We Think and Do", author: "BJ Fogg", date: "December 2002",
    about: "A Stanford researcher's study of how computers, websites, and software can change attitudes and behavior, ethics included.",
    spine: ["Persuasive Technology", "Fogg"], size: [68, 300] },
  { title: "Tiny Habits: The Small Changes That Change Everything", author: "BJ Fogg", date: "December 2019",
    about: "A method for building habits by starting very small, tying each one to an existing routine, and celebrating right away.",
    spine: ["Tiny Habits", "Fogg"], size: [70, 276] },
  { title: "Masters of the Battlefield: Great Commanders From the Classical Age to the Napoleonic Era", author: "Paul K. Davis", date: "May 2013",
    about: "A military historian profiles fifteen commanders, from ancient Greece to Napoleon, and the tactics behind their victories.",
    spine: ["Masters of the Battlefield", "Davis"], size: [92, 316] },
  { title: "King, Warrior, Magician, Lover: Rediscovering the Archetypes of the Mature Masculine", author: "Robert Moore and Douglas Gillette", date: "1990",
    about: "A Jungian look at four archetypes of mature masculinity, and the immature shadow version of each.",
    spine: ["King, Warrior, Magician, Lover", "Moore"], size: [60, 284] },
  { title: "Taiko: An Epic Novel of War and Glory in Feudal Japan", author: "Eiji Yoshikawa, translated by William Scott Wilson", date: "English translation, September 1992",
    about: "A historical novel about Toyotomi Hideyoshi, who rises from humble beginnings to rule a Japan worn out by civil war.",
    spine: ["Taiko", "Yoshikawa"], size: [100, 298] },
];

/* The About text, one paragraph per line. The first is set large. */
const BACKGROUND = [
  "I'm a marketing leader with a weakness for elaborate projects.",
  "I've spent 11 years in marketing, much of it introducing people to complicated technology. I've been the one-man army, and I've led teams of employees, contractors, and agency partners. The puzzle is usually the same: take something dense and technical, and give people a reason to care.",
  "Then there's the workshop. I've built a crew of AI agents with actual job descriptions, a strategy game about surviving IT management, and a cast of trading card monsters who embody everything wrong with your network. Most of it started with a perfectly reasonable idea. Then I got hold of it.",
];
