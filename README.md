# Andrew Harmon's Digital Workshop

A creative workshop for AI experiments, digital projects, writing, and ideas that probably started with "what if?"

**Visit:** https://aharmon-marketing-engineer.github.io

## What's in the box

| File | What it does | How often you'll touch it |
| --- | --- | --- |
| `content.js` | Projects, marketing work, articles, books, and background | Often |
| `index.html` | The page and its fixed copy | Sometimes |
| `styles.css` | Colors, type, and layout | Rarely |
| `script.js` | The lamp, the cards, the bookshelf, and the game window | Rarely |
| `menu.js` | The hamburger menu on phones | Rarely |
| `it-manager.html` | The IT Manager game, in one file | Only for a new version of the game |
| `it-manager-licenses.txt` | Credits for the open-source code in the game | Rarely |
| `marketing-engineer.html` | What a Marketing Engineer is, with credit to Profound's guide | Sometimes |
| `encryptids.html` | The Encryptids story, on its own page | Sometimes |
| `ping.html` | The Ping podcast story | Sometimes |
| `agentic-marketing.html`, `.css`, `.js` | The clickable agentic marketing walkthrough. Its words are at the top of the `.js` file | Sometimes |
| `playbook.html` | The cost reduction playbook story, and its downloads | Sometimes |
| `playbook/` | The playbook PDF and its 19 smaller pieces | Only for a new edition |
| `campus-guide.html` | The campus networking guide story | Sometimes |
| `campus-guide/` | The campus networking guide PDF | Only for a new edition |
| `qsr-kitchen.html` | The restaurant infographic story | Sometimes |
| `qsr-kitchen/` | The restaurant infographic PDF | Only for a new edition |
| `video-watcher.html` | The Video Project Watcher story | Sometimes |
| `poetry.html` | The poetry page | When you add a poem |
| `images/` | Project screenshots | When you add a project |
| `fonts/` | Three open-source typefaces | Never, ideally |

## Add a project or an article

1. Open `content.js` on GitHub and click the pencil icon.
2. Copy an existing entry, paste it below, and change the words between the quotation marks.
3. Click **Commit changes**. GitHub republishes the site, usually within a few minutes.

If the projects vanish after an edit, look for a missing comma or quotation mark first.

## Hide something you're still working on

`SHOW_DRAFT_NOTES` at the top of `content.js` stays `false` on the public site. While it does, any project or article marked `hold: true` stays off the page. To hold a poem back, add the word `data-draft` to its opening `<article>` tag in `poetry.html`.

This repository is public, so anyone can still read a held entry in the files. Leave out anything that needs to stay private.
