/* =========================================================
   TCSS 490 — Project Portfolio
   script.js
   ========================================================= */

/* ── Data ──────────────────────────────────────────────────────
   Edit PROJECTS to update the site. Fields:
     artifact   number   artifact number (1–5)
     name       string   project title
     type       string   "solo" | "group" | "mega"
     team       number   team size (0 = unknown)
     tags       array    tech stack labels ["HTML", "CSS", ...]
     featured   bool     true → spans full width on home / artifacts
     status     string   "complete" | "progress" | "tbd"
                         complete → finished; progress → being worked on, full page with an In progress chip;
                         tbd → renders as a dim placeholder
     desc       string   one- or two-sentence summary (shown on card)
     reflection string   a few sentences on how it went (shown on detail page)
     link       string   URL to the live artifact (empty = hidden)
     overview   string   longer description for the detail page
     resources  array    [{ label, url }] — GitHub, docs, etc.
     video      object   optional { src, caption } — embedded on the detail page
─────────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    artifact: 1,
    name: "Project Portfolio",
    type: "solo",
    team: 1,
    tags: ["HTML", "CSS", "JavaScript"],
    featured: true,
    status: "complete",
    desc: "A portfolio site cataloging five TCSS 490 artifacts over Autumn 2026, with a page about the author and a working terminal you can use to browse it.",
    reflection: "The biggest challenge was understanding what it was I wanted to do after every prompt and iteration. What I would do differently is probably start off the chat by showing Claude the course page for the artifact and going from there, rather than trying to build a portfolio to match. Interestingly enough, the portfolio differs from my expectation, where instead of multiple .html files, there's only one. The CSS and JS dictate what shows up on the page at any given time.",
    link: "https://eagle-scout.github.io/TCSS-490-Black-2/",
    overview: "Built as Artifact 1. A static single-page application using hash-based client-side routing — no build step required. Includes a home page, an About page, a filterable artifact grid, and per-artifact detail pages, all within one HTML file and generated from one PROJECTS array. It also has an interactive terminal: a simulated shell whose filesystem is built from that same array, so ls, cd and cat move around the site and every folder matches a page. On desktop you type commands (help lists them all); on phones the input is hidden and a Commands menu runs navigation commands instead, so no keyboard is needed. The devlog is linked in the resources below.",
    resources: [
      { label: "Devlog (LOG.md)", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/logs/LOG.md" }
    ]
  },
  {
    artifact: 2,
    name: "AdFree — Ad Blocker",
    type: "solo",
    team: 1,
    tags: ["Swift", "SwiftUI", "WebKit", "JavaScript"],
    featured: false,
    status: "complete",
    desc: "A native macOS app that opens YouTube and Twitch with ad blocking built in, and only those sites, so I can avoid ads even when they change their code.",
    reflection: "My intention with the class was that Claude would do a majority of the work, while I would push things to github, do version control, and be a project manager. The difficult part with this artifact was that Claude pushed to github multiple times. I had not explicitly stated for it to not do so, however it was a nightmare trying to revert changes and commits that I did not want or approve of. Eventually figured it out, and now I have pull requests turned on.",
    link: "https://github.com/Eagle-Scout/TCSS-490-Black-2/tree/artifact-3/AdFree",
    overview: "Built as Artifact 2. A sandboxed macOS app: a SwiftUI window around a WKWebView, so it is the real YouTube and Twitch with my own Google sign-in. Blocking has three layers: network rules that block ad hosts and hide ad slots, a YouTube script that strips ad data from player responses, and a Twitch script that filters ad segments out of the video playlist. Only an editable list of allowed sites will open, with a home page that mirrors that list, an in-app editor for the blocking scripts, an ads-skipped counter, and an Ads showing? panel that walks through fixes when something breaks. The usage guide covers installing, using and modifying it.",
    video: {
      src: "media/adfree-demo.mp4",
      caption: "A 40-second illustration of AdFree: the home page, a blocked link, adding a site, blocking an ad, and the fix panel. Placeholder sites; generated, not a screen recording."
    },
    resources: [
      { label: "Usage guide", url: "#adfree-manual" },
      { label: "Devlog (LOG2.md)", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/logs/LOG2.md" }
    ]
  },
  {
    artifact: 3,
    name: "AdFree Continued — AI Inside",
    type: "solo",
    team: 1,
    tags: ["Swift", "SwiftUI", "Node.js", "MCP", "Claude Code"],
    featured: false,
    status: "complete",
    desc: "AdFree again, with Claude Code inside the workflow: an MCP server lets it read the app's report and change block rules and scripts when a site breaks, with every change checked by code and undoable.",
    reflection: "The original idea behind this was that a user could whitelist a website, then use an in-app model to generate blocklists for that site. After discovering that API keys are not covered with this plan, I swapped to an MCP server with CLaude Code integration. The app would detect if the MCP was connected, check the connection, reset the connection, and open up a CLI with claude code to work with the user. It's a bit odd, having claude in my CLI, but it helped fix multiple issues I had with the app, such as where claude code ran inside the parent directory instead of the current working directory. Didn't want the CLI to see more than it needed to. After that, it was resolving an issue my YouTube blockers had with my native (YT-DLP) player, which prevented YT-DLP from loading. It now loads. Its at this point in the quarter I am starting to appreciate the work Claude is doing, because it is running a whole lot of commands in the terminal, writing a whole bunch of code in swift, JS, JSON, CSS, HTML, and more. Stuff that would take me months to learn and then do, it does in minutes. I cannot express how much this has impacted me.",
    link: "https://github.com/Eagle-Scout/TCSS-490-Black-2/tree/artifact-3/AdFree",
    overview: "Built as Artifact 3, on top of AdFree. The first plan was a chat window in the app using the user's own API key, which I built and then dropped because API calls bill per use and the course access covers Claude Code, not the API. The kept version is an MCP server (plain Node, no packages) that Claude Code runs, so the model is Claude Code and there is no key and no cost. It has 10 tools: read the diagnostic report and a page snapshot, list sites, read and write the blocking scripts and rules, set per-site block rules, toggle layers, and revert. The model diagnoses and writes the fix; code validates every input, restricts what can change, applies it and logs it. The sandboxed app and the server talk through a file mailbox in ~/.adfree, not a network port, so the app needs only one narrow folder exception. Settings has a Claude Code tab that checks whether AdFree is already connected, shows the right add or reset command, and opens Terminal in the AdFree folder to run it or to start a working session. Every change shows a banner and can be undone. The log covers the plans, the trade-offs and what is still unverified.",
    resources: [
      { label: "Devlog (LOG3.md)", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/logs/LOG3.md" },
      { label: "Dailymotion session log", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/logs/DAILYMOTION_ADBLOCK_LOG.md" },
      { label: "MCP server README", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/AdFree/mcp/README.md" }
    ]
  },
  {
    artifact: 4,
    name: "GitHub Pull Request",
    type: "group",
    team: 0,
    tags: ["Python"],
    featured: false,
    status: "complete",
    desc: "A fix for pandas issue #71819: when a merge or join key is missing, DataFrame.merge and DataFrame.join now say which DataFrame is missing it and list the columns it does have, instead of raising a bare KeyError.",
    reflection: "This project felt pretty trivial; find a repo with an issue, take ownership, create a plan, fix it, log everything, and pr with the issue. The difficult part, because of how trivial it was, was oddly enough, setting up the repo. I now know more about forking and pull requests than i used to, along with reviewing issues and following repo rules and guidelines. TLDR: it went good, it was easy, it was simple, and it was uneventful.",
    link: "",
    overview: "Built as Artifact 4: a contribution to pandas, the Python data analysis library, for issue pandas-dev/pandas#71819. When DataFrame.merge or DataFrame.join was given a key that didn't exist, pandas raised a bare KeyError that named the key but not which DataFrame was missing it. I claimed the issue with /take, forked and synced the repo, and worked on a feature branch. The fix is in pandas/core/reshape/merge.py: a small helper wraps the five key lookups in _get_merge_keys, catches only KeyError, and raises it again with a message that says whether the left DataFrame, the right DataFrame or both are missing the key, and lists the available columns and index levels. It is still a KeyError, so code that already catches it keeps working, and the shared helper in generic.py is untouched, so error messages elsewhere in pandas don't change. One existing test in test_join.py was updated, nine new tests in test_merge.py cover on, left_on, right_on and index-based merges, and a release note was added to the 3.2.0 whatsnew. The full reshape and join suite passed (3062 passed, 0 failed), as did every pre-commit hook. Claude Code wrote the code and tests under pandas' AI contribution policy, and the session log below records each step.",
    resources: [
      { label: "pandas #71819 session log", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/artifact-3/logs/PANDAS_71819_SESSION_LOG.md" }
    ]
  },
  {
    artifact: 5,
    name: "Moonshot — One Safety Policy, Every OS and Agent",
    type: "solo",
    team: 1,
    tags: ["Bash", "JSON", "Claude Code", "macOS Seatbelt"],
    featured: false,
    status: "progress",
    desc: "One safety policy, written once and enforced on every OS and every AI coding agent. claude-config, my hardened setup for Claude Code on macOS, grows into a portable policy layer with a desktop app to edit and install it.",
    reflection: "This moonshot is basically an AI security tool for the everyday user, to allow people to set restrictions on their tools without having to get technical. The difficult part of this project is to get the working MacOS version ported to Windows, Linux, and any other OS systems, along with AIs other than Claude CLI and Desktop. Individual projects can have different rules between projects, and all projects have certain rules hard coded, like no internet access, and no write access to certain files.",
    link: "",
    overview: "Claude-config is a hardened security setup for one pairing: Claude Code on macOS. The moonshot is to turn it into a portable policy layer. You write your rules once, and they are compiled into whatever enforcement each OS and AI agent actually offers. A desktop app lets you edit the policy, see what each agent tried to do, and review and install changes without hand-editing JSON and shell. The pieces: (1) A neutral policy format. The Allow / Ask / Deny tiers of SCOPE.md and the scope.json keys (git, network, one command, protected files) become a schema that names no specific tool or OS. (2) Adapters per OS. The macOS-specific parts are Seatbelt, root-owned /Library paths, APFS case handling and /usr/bin/jq; each gets a Linux and Windows equivalent covering the sandbox, tamper-proof install location and path rules. (3) Adapters per AI agent. Each agent gets a translation of the policy into its own hooks, permission settings and instruction files. Where an agent has no blocking hook, the adapter falls back to the OS sandbox and says so. (4) A shared conformance suite. test-hooks.sh grows into one set of sample tool calls that every OS and agent pairing must pass, producing an honest coverage matrix of what is enforced, only requested, or not covered. (5) A frontend app with a policy editor, a per-project scope view, a log viewer over .claude/logs/, and a diff-then-install flow. Current release: 1.0.0-beta.4 (Dec 7), installed with 789 hook tests passing. The alpha (Oct 26 to Nov 1) built the macOS base: a root-owned install with managed settings so other settings can't turn the hooks off, a tamper check on every hook run, the sandbox turned on, per-project scope.json and SCOPE.md, bash-guard and path-guard, a Haiku reviewer that rates each call Allow, Ask or Deny, daily logs, and a test suite that install.sh must pass. Beta.1 (Nov 22) closes a Unicode gap: macOS folds Unicode case, so a look-alike character could slip a blocked command or protected path past the name rules, so both guards now refuse any non-ASCII character in Bash commands and file-tool paths. Beta.2 (Nov 29) changes only the working rules in claude-config's CLAUDE.md: work loops through float, plan and build, one milestone at a time; approved plans live in MILESTONES.md; and Claude questions a change before making it and checks what would prove it wrong before saying something works. Beta.3 (Nov 30) closes ten gaps from a red-team review of the hook code: paths with .. are checked first, so /tmp/../etc/passwd no longer gets through; zsh glob qualifiers that run code are refused; curl only reaches localhost, so tricks like http://localhost:80@evil.com fail; git can no longer be pointed at a config file Claude can write; more file writers, symlink reads that lead outside the project, and secret file types (.p12, .pfx, .ppk, credentials.json, SSH keys) are caught; Bash calls over 4000 characters are refused so padding can't turn a Deny into an Ask; and the hooks fail closed if their own files are symlinks. It adds 136 tests, and every fix errs on the strict side. Beta.4 (Dec 7) tightens the config and settings: sandboxed commands can no longer read shell history, Claude's own data or browser data; the .git/ deny is narrowed to the parts that run code, so git can commit under the sandbox while Claude's own tools stay out of .git/; every MCP tool now goes to the reviewer, where before MCP tools met no guard at all; the project template denies the MCP tools that act outside every guard (the terminal, the browsers, computer use, scheduled tasks and starting sessions) and turns bypass mode off; the hooks start in a way the environment can't hijack; the tamper check now also catches a changed hooks block in the user's settings; and opening Claude in a folder without hooks warns you if a parent folder has them. It adds 55 tests. Still open: MCP tools not on the deny list rely on the reviewer, which slipped once in testing. Next is batch E, proving the sandbox. The beta number now goes up when a change is big enough to be its own version, and 1.0.0 ships with the frontend.",
    resources: [
      { label: "GitHub repo: claude-config (currently private)", url: "https://github.com/Eagle-Scout/claude-config" },
      { label: "claude-config changelog (Alpha to 1.0.0-beta.4)", url: "https://github.com/Eagle-Scout/TCSS-490-Black-2/blob/moonshot/logs/CONFIG_CHANGELOG.md" }
    ]
  }
];

const TL = { all: "all", solo: "solo", group: "group", mega: "mega group" };

/* ── Helpers ──────────────────────────────────────────────── */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pad = n => String(n).padStart(2, "0");
const $   = id => document.getElementById(id);
const isPlaceholder = s => !s || s.startsWith("[");

/* ── Drawer ───────────────────────────────────────────────── */
const hamburger = $("hamburger");
const overlay   = $("overlay");
const drawer    = $("drawer");

const openDrawer  = () => {
  hamburger.classList.add("open");
  hamburger.setAttribute("aria-expanded", "true");
  overlay.classList.add("open");
  drawer.classList.add("open");
};
const closeDrawer = () => {
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
  overlay.classList.remove("open");
  drawer.classList.remove("open");
};

hamburger.onclick         = () => drawer.classList.contains("open") ? closeDrawer() : openDrawer();
overlay.onclick           = closeDrawer;
$("drawer-close").onclick = closeDrawer;

/* ── Router ───────────────────────────────────────────────── */
const pages = document.querySelectorAll(".page");

function navigate(raw) {
  const hash = raw || "#home";
  closeDrawer();

  let pid = "page-home";
  if (hash === "#about") {
    pid = "page-about";
    renderAboutGrid();
  } else if (hash === "#artifacts") {
    pid = "page-artifacts";
    renderArtGrid();
  } else if (hash === "#adfree-manual") {
    pid = "page-manual";
  } else if (/^#artifact-\d+$/.test(hash)) {
    const n = parseInt(hash.replace("#artifact-", ""), 10);
    renderDetail(n);
    pid = "page-detail";
  }

  pages.forEach(p => p.classList.toggle("active", p.id === pid));

  // The manual has no menu entry of its own; highlight its parent artifact instead.
  const navHash = hash === "#adfree-manual" ? "#artifact-02" : hash;
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.classList.toggle(
      "active",
      "#" + a.dataset.nav === navHash || (navHash === "#home" && a.dataset.nav === "home")
    )
  );

  window.scrollTo({ top: 0, behavior: "instant" });

  const m    = /^#artifact-(\d+)$/.exec(hash);
  const proj = m ? PROJECTS.find(x => x.artifact === parseInt(m[1])) : null;
  document.title =
    proj                  ? `Artifact ${pad(proj.artifact)} — TCSS 490` :
    hash === "#about"     ? "About — TCSS 490"                          :
    hash === "#artifacts" ? "Artifacts — TCSS 490"                      :
    hash === "#adfree-manual" ? "AdFree Manual — TCSS 490"              :
                            "TCSS 490 — Project Portfolio";
}

window.addEventListener("hashchange", () => navigate(location.hash));

/* ── Card template ────────────────────────────────────────── */
function cardHTML(p, showFeat) {
  const feat = showFeat && p.featured ? " feat" : "";
  const nav  = `#artifact-${pad(p.artifact)}`;

  const ia = p.status !== "tbd"
    ? `tabindex="0" role="link"
       aria-label="View Artifact ${pad(p.artifact)}: ${esc(p.name)}"
       onclick="navigate('${nav}')"
       onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();navigate('${nav}')}"`
    : "";

  const label = p.status === "tbd" ? "—" : p.status === "progress" ? `${TL[p.type]} · in progress` : TL[p.type];

  return `<article class="card${feat}${p.status === "tbd" ? " tbd" : ""}${p.status === "progress" ? " progress" : ""}" data-t="${p.type}" ${ia}>
    <div class="card-meta">
      <span>Artifact ${pad(p.artifact)}</span>
      <span class="ctype">${label}</span>
    </div>
    <h3 class="card-name">${esc(p.name)}</h3>
    <p class="card-desc${isPlaceholder(p.desc) ? " ph" : ""}">${esc(p.desc)}</p>
    ${p.tags.length
      ? `<div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`
      : ""}
    ${p.status !== "tbd" && p.link
      ? `<a class="view-btn" href="${esc(p.link)}" target="_blank" rel="noopener"
           onclick="event.stopPropagation()">View artifact ↗</a>`
      : ""}
  </article>`;
}

/* ── Home page ────────────────────────────────────────────── */
const complete = PROJECTS.filter(p => p.status === "complete").length;

$("stats").innerHTML = [
  ["5",             "artifacts"],
  [`${complete}/5`, "complete"],
  ["TCSS 490",      "course"]
].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

$("home-grid").innerHTML = PROJECTS.map(p => cardHTML(p, true)).join("");

/* ── About page ───────────────────────────────────────────── */
function renderAboutGrid() {
  $("about-grid").innerHTML = PROJECTS.map(p => cardHTML(p, false)).join("");
}

/* ── Artifacts page ───────────────────────────────────────── */
let cur    = "all";
const fbox = $("filters");

Object.keys(TL).forEach(k => {
  const b = document.createElement("button");
  b.textContent = TL[k];
  b.setAttribute("aria-pressed", k === "all");
  b.onclick = () => {
    cur = k;
    [...fbox.children].forEach(c => c.setAttribute("aria-pressed", c === b));
    renderArtGrid();
  };
  fbox.appendChild(b);
});

function renderArtGrid() {
  const list = PROJECTS.filter(p => cur === "all" || p.type === cur);
  $("artifacts-grid").innerHTML = list.length
    ? list.map(p => cardHTML(p, cur === "all")).join("")
    : '<p class="empty">// no artifacts in this category yet</p>';
}

/* ── Detail page ──────────────────────────────────────────── */
function renderDetail(num) {
  const p = PROJECTS.find(x => x.artifact === num);
  if (!p) {
    $("detail-content").innerHTML = '<p style="color:var(--muted)">Artifact not found.</p>';
    return;
  }

  if (p.status === "tbd") {
    $("detail-content").innerHTML = `
      <span class="art-badge">Artifact ${pad(p.artifact)}</span>
      <h1 class="art-name">${esc(p.name)}</h1>
      <div class="art-chips"><span class="chip">TBD</span></div>
      <div class="tbd-well">
        ${!isPlaceholder(p.desc)
          ? `<p class="idea">${esc(p.desc)}</p><p class="coming">// in progress</p>`
          : `<p class="coming">// artifact details coming soon</p>`}
      </div>`;
    return;
  }

  $("detail-content").innerHTML = `
    <span class="art-badge">Artifact ${pad(p.artifact)}</span>
    <h1 class="art-name">${esc(p.name)}</h1>
    <div class="art-chips">
      ${p.status === "progress"
        ? '<span class="chip progress">In progress</span>'
        : '<span class="chip done">Complete</span>'}
      <span class="chip">${TL[p.type]}</span>
      ${p.team > 0 ? `<span class="chip">${p.team} ${p.team === 1 ? "person" : "people"}</span>` : ""}
      ${p.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}
      ${p.link ? `<a class="chip ext" href="${esc(p.link)}" target="_blank" rel="noopener">View Artifact ↗</a>` : ""}
    </div>
    <div class="detail-grid">
      <div class="dblock reflect" style="grid-column:1/-1">
        <h4>Reflection</h4>
        <p class="${isPlaceholder(p.reflection) ? "ph" : ""}">${esc(p.reflection || "// reflection to be added")}</p>
      </div>
      <div class="dblock" style="grid-column:1/-1">
        <h4>Overview</h4>
        <p>${esc(p.overview || p.desc)}</p>
      </div>
      ${p.video ? `
      <div class="dblock demo" style="grid-column:1/-1">
        <h4>Demo</h4>
        <video controls playsinline preload="metadata" src="${esc(p.video.src)}"></video>
        ${p.video.caption ? `<p class="caption">${esc(p.video.caption)}</p>` : ""}
      </div>` : ""}
      <div class="dblock">
        <h4>Tech Stack</h4>
        ${p.tags.length
          ? `<div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>`
          : '<p class="ph">// to be documented</p>'}
      </div>
      <div class="dblock">
        <h4>Resources</h4>
        ${p.resources && p.resources.length
          ? p.resources.map(r => `<a href="${esc(r.url)}"${/^https?:/.test(r.url) ? ' target="_blank" rel="noopener"' : ""}>${esc(r.label)}</a>`).join("<br>")
          : '<p class="ph">// GitHub, docs, and other links go here</p>'}
      </div>
    </div>`;
}

/* ── Init ─────────────────────────────────────────────────── */
// A bare URL gets "#home" so Home looks the same whether you arrive or navigate to it.
// replaceState swaps the URL in place: no hashchange event and no extra back-button entry.
if (!location.hash) history.replaceState(null, "", "#home");
navigate(location.hash);
