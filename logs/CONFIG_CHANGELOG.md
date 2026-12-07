# Changelog

The version number is in `VERSION`. It reads `MAJOR.MINOR.PATCH`, with `-beta.N` until the frontend ships:
- The beta number goes up when a change is significant enough to be its own version, by your call (changed
  Nov 29; before that, each finished step of the plan added one): `1.0.0-beta.3`, `-beta.4`, ...
- `1.0.0` when the frontend (Parts 2 and 3 of the plan) ships.

A change to hooks or settings is active only once installed: run `./test-hooks.sh`, then `sudo ./install.sh`.
Changes to `CLAUDE.md` and the docs need no install.

## 1.0.0-beta.4 (2026-12-07)

Batch D: config and settings. REMAINING.md Order 4 items 3, 4, 5, 9, 11, 17 and 20, the narrowed `.git/` deny,
and Order 3 steps 2 and 3 (this repo's settings merge and SCOPE.md update). Installed and checked Dec 6 and 7:
`./test-hooks.sh` 789 passed, 0 failed, tamper check run, no notes; the hooks diff shows only `claude-path`; the
managed-settings diff is empty.

**Changed: managed settings**
- **Commands can't read more of your home folder** (item 4). The sandbox's `denyRead` adds shell history
  (`~/.zsh_history`, `~/.bash_history`, `~/.zsh_sessions`, Python, Node, psql, MySQL and SQLite history),
  Claude's own data (`~/.claude.json`, `~/.claude/projects`, `~/Library/Application Support/Claude`) and browser
  data (Chrome, Brave, Arc, Firefox, Edge, Safari, `~/Library/Cookies`). It's still a list: the rest of your home
  folder, other repos included, stays readable to commands.
- **The `.git/` deny is narrowed** to the parts that run code or point git elsewhere: `config`,
  `config.worktree`, `commondir`, `hooks/`, `info/`, `modules/`, `worktrees/`, `objects/info/alternates`,
  `rebase-merge/`, `rebase-apply/`, `sequencer/`. git can now commit under the sandbox in a `"local"` project
  (checked in a scratch project). path-guard and bash-guard still keep Claude's own tools out of all of `.git/`.
- **Every MCP tool goes to the reviewer** (item 3): the scope-review matcher is `mcp__.*`, not
  `mcp__adfree__.*`. MCP tools had met no guard at all.

**Changed: the project template** (`templates/`, copied by `new-project.sh`)
- **Denies the MCP tools that act outside every guard** (item 3, per project, your call): `mcp__terminal`,
  `mcp__Claude_Browser`, `mcp__claude-in-chrome`, `mcp__computer-use`, `mcp__scheduled-tasks`,
  `mcp__ccd_session__start_session`, `mcp__ccd_session__hand_off_to_session`, `mcp__ccd_session_mgmt`,
  `RemoteTrigger`. Change the list in `templates/settings.json`'s `deny` array.
- **Bypass mode is off** (`disableBypassPermissionsMode`, item 11), as managed settings already had it.
- **The same `denyRead` additions and `.git/` narrowing** as managed settings.
- **`scope.json` protects commit-time and virtualenv files by default** (item 9): `.pre-commit-config.yaml`, the
  lefthook and lint-staged config files, and `.venv/bin/activate*`. Exact paths, no wildcards.

**Changed: hooks**
- **Hook start-up can't be hijacked through the environment** (item 5). Every hook starts `#!/bin/bash -p`, so
  bash ignores `BASH_ENV`, `ENV`, `SHELLOPTS` and inherited functions, and finds `lib.sh` through `${0%/*}`
  instead of running `dirname` from the inherited PATH.
- **scope-review skips the desktop app's own tools** (task list, next-step box, chapters, panes). Every other
  MCP tool is reviewed; if the app renames one, it's denied and the app breaks visibly.
- **The tamper check requires your `settings.json` hooks block to equal the managed one** (item 17), so a
  dropped matcher or event trips it. `test-hooks.sh` fails if managed settings, your `settings.json` or this
  repo's settings set `disableAllHooks`.
- **"Hooks are off here" warning** (item 20). In a folder without SCOPE.md, session-start looks in the folders
  above and, for a git worktree, the main repo. If one has a SCOPE.md, you see a message naming it and telling
  you to open Claude there. Nothing is blocked.

**Docs**
- README describes all of the above, and gives a settings merge for existing projects that combines arrays
  (the old `jq -s '.[0] * .[1]'` replaced them, dropping a project's own rules). It only adds rules.

**This repo**
- `.claude/settings.json` merged with the template: 64 deny rules, 29 `denyRead` paths, bypass off, your 2 allow
  rules kept. It applied live, without a restart.
- `.claude/SCOPE.md` brought up to the template (all stricter), "This project" kept.

**Side effects**
- In a project with the new template settings, Claude can't use your terminal, the browsers, computer use,
  scheduled tasks, or start and hand off sessions.
- Every MCP tool other than the app's own waits on a reviewer call.
- A commit from inside a git worktree or submodule still fails under the sandbox: git writes into
  `.git/worktrees/` or `.git/modules/`.
- The protected commit-time files stop Claude's file tools and bash-guard, but a script Claude runs can still
  write them (no settings deny, unlike `.husky/`).
- A tool run by Claude that reads shell history or browser data now fails.

**Tests** (`test-hooks.sh`): 55 new checks (734 to 789). One expectation changed, with your OK: managed
settings must deny the narrowed `.git/` list instead of `Edit(//**/.git/**)`.

**Snags during the install** (both fixed, both Claude's)
- The item 9 tests read `templates/`, which `install.sh` doesn't stage, so the staged run failed and
  `install.sh` installed nothing (it failed closed). The tests now skip when the file is missing.
- README's merge command first failed (jq took `a`/`b` as filters, not values). Fixed before you used it.

**Settled along the way**
- Claude Code's project folder is the folder you open, not the git root.
- The desktop app shows a SessionStart `systemMessage`.
- A settings deny applies to a running session as soon as the file changes.

**Still open**
- **Unlisted MCP tools rest on the reviewer** (deferred, your call). Asked about `mcp__visualize__read_me`, Haiku
  answered ALLOW while its reason said Deny. Tools in the template's deny list are safe; others (the docs server,
  for one) get through when the model slips.
- **The sandbox proof for the narrowed `.git/` deny** moves to batch E. Claude refused the test write itself
  from SCOPE.md, even with the reviewer off, so it never reached the sandbox.
- **Unverified:** which shell Claude Code wraps hook commands in (`/bin/sh` reads none of `BASH_ENV`/`ENV`;
  zsh would read `ZDOTDIR`).
- Next: batch E (prove the sandbox).

## 1.0.0-beta.3 (2026-11-30)

Batch C: hook code. REMAINING.md Order 4 items 2, 6, 7, 8, 10, 12, 15, 16, 18 and 19. Installed and checked
Nov 30: `./test-hooks.sh` 734 passed, 0 failed, tamper check run; hooks diff shows only `claude-path`.

**Changed: bash-guard**
- **`..` is checked first** (item 2). `cat /tmp/../etc/passwd` and `$PROJECT/../x` started like allowed paths
  and got through. All of `/tmp` stays allowed (item 13 dropped, your call).
- **A `(` glued to a word is refused** (item 6). zsh reads it as glob qualifiers, which run code:
  `README(e:'cmd':)` needs no glob character. Quoted words count (`"README"(+f)`).
- **curl in "localhost" mode** (item 7). Every URL must be `http(s)://localhost` or `127.0.0.1`, with an optional
  numeric port, then `/` or the end. `http://localhost:80@evil.com` used to pass (`localhost:80` is a user
  name). `file://` (any case) and other schemes, `--resolve`, `--connect-to`, `-x`/`--proxy`, `-K`/`--config`,
  `--unix-socket` and `CURL_HOME=` are refused.
- **Gaps from the red-team review** (item 8):
  - zsh's `$~X`, `$=X`, `$^X` count as variables (Ask).
  - git is checked where the shell finds it: `=git difftool`, `git </dev/null difftool` no longer skip the
    allowlist.
  - `HOME=` or `XDG_CONFIG_HOME=` before git, and git inside a folder that looks like a bare repo (`HEAD`,
    `objects/`, `refs/`), are refused: git would load a config file Claude can write.
  - `git branch --forc` and `git tag --forc` count as `--force`.
  - More writers (`bsdtar`, `pax`, `cpio`, `plutil`, `iconv`, `textutil`, `mkfifo`, `xattr`), and a writer after
    `=` or `(`. Extracting an archive, copying a folder (`cp -R`, `cp -a`, `ditto`) and `cp`/`mv` with a wildcard
    ask, since the names written aren't visible.
  - A read through an in-project symlink that leads outside is refused (the sandbox only denies the reads it
    lists).
  - `zmodload` and its builtins (`zf_*`, `ztcp`) are refused; `if [[ ... ]] cmd` no longer hides `cmd`.
  - A path glued to a short option (`-I../x`, `-f~/x`) is checked.
- **Secret names** (item 12): `*.p12`, `*.pfx`, `*.ppk`, `credentials.json` added to Bash's secret rules.

**Changed: other hooks**
- **path-guard / lib.sh** (item 12): `*.p12`, `*.pfx`, `*.ppk`, `credentials.json` and `id_rsa`, `id_ed25519`,
  `id_ecdsa`, `id_dsa` are secrets for Read too, so Read and Bash agree.
- **scope-review** (item 10): a Bash call over 4000 characters is refused, not asked (padding could turn a
  Deny into an Ask). Other long calls still ask.
- **Logs** (item 15): a long input keeps its first 300 and last 200 characters, spaces squeezed, backticks
  swapped; block and ask lines show the command or path; turn-end says "git status failed" instead of
  "no changes", and runs git with `safe.bareRepository=explicit`.
- **lib.sh** (item 16): refuses (fails closed) when `.claude`, `SCOPE.md`, `scope.json`, `.claude/logs` or today's
  log is a symlink.
- **new-project.sh** (item 19): refuses a target whose `.claude`, or a file in it, is a symlink.

**Docs** (items 18, 19)
- The claim that a planted `claude` could only answer ALLOW (a `scope-review.sh` comment) is replaced with the
  truth: the binary is usually user-writable and runs unsandboxed; Claude can't reach it.
- README says to diff everything `install.sh` uses (`hooks/`, `managed-settings.json`, `test-hooks.sh`).
- README describes the new behavior, and that a call refused by a settings deny may leave no log line.

**Side effects** (all on the strict side)
- A shell function definition `f() {...}` is refused (item 6).
- In a line with curl, any `-x` or `-K` short option is refused, even for another command (`ls -x`).
- `tar ... -X exclude-file` asks (the check lowercases `-X` to `-x`).
- A Bash command over 4000 characters (a long heredoc or commit message) is refused: split it.

**Tests** (`test-hooks.sh`): 136 new checks; `check()` can score a `deny`. No existing expectation changed.

**Still open**
- The Grep half of item 12 (does the managed `Read(.env)` deny stop the Grep tool?): unverified, no Grep tool
  in that session.
- Shell-snapshot aliases (item 8) and calls refused by a settings deny (item 15): not fixable in a hook.
- Pre-existing strict-side false positives seen during the build: the git checks turn `(` into spaces
  (`--format=%(refname)`); the curl rule and secret wildcards match inside a grep pattern.
- Next: batch D (config and settings: Order 4 items 3, 4, 5, 9, 11, 17, 20, the `.git/` deny, then the
  settings merge and SCOPE.md update).

## 1.0.0-beta.2 (2026-11-29)

Working rules only. No hook or setting changed, so there is nothing to install. Commit `2692db8` (Nov 28).

**Changed** (`CLAUDE.md`, this repo's working rules)
- **Stages.** Work loops float -> plan -> build -> float, one milestone at a time. Float is just talking: no plan,
  no edits except `LOG.md`. If the stage is unclear, assume float. Claude asks before moving to plan, and your
  approval starts the build. A direct request that changes something starts as float too; read-only requests
  don't wait.
- **Project files.** Approved plans live in `MILESTONES.md` and nowhere else. Finished milestones move to
  `CHANGELOG.md` once you pass the checklist. `LOG.md` holds every decision that changes the plan, design or a
  rule, mistakes included. Missing files are created.
- **Question before you act.** What Claude reads is evidence, not law. Before a change it asks "should I?" and
  "why?". Before saying something works, it checks what would prove it wrong. It says when it's unsure, and
  pushes back in float and plan. The rules in `CLAUDE.md` and `SCOPE.md` are the exception: follow them.
- **Changing code.** No unrequested polish: Claude suggests it and builds it only if you approve. Test
  expectations change only with your approval. The one-command rule now names `scope.json`'s `one_command`
  and bans background `&` in every mode.
- **After each build step.** Check the log has today's tool calls, run the project's checks, and give you a
  checklist for anything visual or deployed.
- **This project.** Spells out what the repo is, that `templates/` is text and not rules for Claude, that `old/`
  and `current/` are retired snapshots, who runs `install.sh` and `new-project.sh`, the checks to run
  (`./test-hooks.sh`, `bash -n`, `jq empty`), what is off-limits without asking, and the deploy checklist.
- **Hard limits.** The stricter of `CLAUDE.md` and `SCOPE.md` wins. Hooks block edits to any `CLAUDE.md`.
- Replaces the old rules, which came from another project (simulation constants, a GitHub Pages deploy).

**Changed** (`templates/CLAUDE.md`, for other projects)
- A float line (same idea as above), and "Good enough beats perfect, project contents and details permitting".
  The caveat keeps the rule off the security config, which stays fully strict.

**Unchanged, now written down**
- Claude can't edit any `CLAUDE.md` (managed `Edit(//**/CLAUDE.md)` deny and path-guard). It gives you the text
  and you paste it.

## 1.0.0-beta.1 (2026-11-22)

Compared with the alpha (last commit `f752fda`, Nov 1). Order 4, item 1.

**Changed**
- **bash-guard refuses any non-ASCII character in a Bash command.** macOS (APFS) folds Unicode case: a `sort`
  spelled with a long s ran `/usr/bin/sort` (confirmed Nov 1), so the same trick on `sudo`, `security` or `docker`
  skipped every name rule. Zero-width and right-to-left characters made the approval prompt and the log show a
  different command than the one that ran.
- **path-guard refuses non-ASCII characters in file-tool paths** (Read, Write, Edit, MultiEdit, NotebookEdit, Grep's
  folder, and Glob's folder and pattern). `.husky` spelled with a long s is `.husky` on disk, and a Kelvin-sign K
  makes `x.Key` read as the secret `x.key`. On Nov 1 the long-s `.husky` write got past both path-guard and the
  managed `Edit(//**/.husky/**)` deny.
- **The block message names the character** (for example `U+017F`), so you can see what was refused.

**Side effects**
- A Bash command with any non-ASCII character is refused, even inside quotes: `grep "café" notes.md`,
  `git commit -m "café"`, emoji. Use the Grep tool for searches (its search text may hold any character), or ASCII.
- Files and folders with non-ASCII names (`Résumé.md`) can't be opened with Claude's file tools in a project with
  `SCOPE.md`.
- File contents are unaffected: Write and Edit may still put any character in a file.

**Tests added** (`test-hooks.sh`)
- 7 Bash commands refused: long-s `sort` and `sudo`, a Kelvin-sign secret name, a zero-width space, a right-to-left
  override, and accented text in `grep` and in a commit message.
- 6 file-tool calls refused: long-s `.husky` and `.vscode` writes, a Kelvin-sign secret (write and read), an
  accented file name, and a long-s Glob pattern.
- 2 allowed: accented text in a file's contents and in Grep's search text.
- A plain-ASCII copy of the log-injection test. The existing one uses a non-ASCII dot, so the new check stops it
  before the newline handling it was meant to test.

**Added**
- `VERSION` and this changelog.

**Still open** (REMAINING.md, Order 4): items 2 to 20. Next is item 2 (`/tmp/..` and `$PROJECT/..` get past
bash-guard's outside check). Unguarded MCP tools and `BASH_ENV` are also high.

## Alpha (2026-10-26 to 2026-11-01, unversioned)

Compared with the original setup, kept in `current/` (not in git): two guard scripts and five hooks, wired through
your own `settings.json`, which Claude or any program running as you could change.

- **Root-owned install.** `install.sh` puts the hooks in `/Library/Application Support/ClaudeCode/hooks/`. It checks
  first (macOS 15+, root ownership up the folder chain, no symlinks, valid JSON, the full test suite on a root-owned
  copy) and changes nothing if a check fails. Old files are archived to a root-only folder with restore steps.
- **Managed settings.** `managed-settings.json` holds the rules that apply everywhere and the hooks block, with
  `allowManagedHooksOnly`, so other settings can't turn the hooks off. A copy of the hooks block goes into your
  `settings.json` for machines where an organization's policy replaces the managed file.
- **Tamper check.** Every hook run refuses if the installed hooks or settings aren't root-owned, are symlinks, or
  point at scripts outside the hooks folder.
- **Sandbox.** Turned on in managed settings with no silent fallback, and reads of credential folders denied.
- **Per-project settings.** `scope.json` (git allowlist, network, one command per call, reviewer on or off,
  protected files) and `SCOPE.md` for the reviewer. `new-project.sh` sets a project up, and the project template
  repeats the safety net for machines where an organization's policy wins.
- **bash-guard.** Reads a command the way the shell does (quotes, redirects, wrappers, substitutions). Blocks remote
  git, history rewriting, installs, system tools, network tools and background jobs. Asks before interpreters and
  script files.
- **path-guard.** Keeps file tools in the project, follows symlinks, compares names in any case, and protects
  secrets, `.git/`, and files that become code without being run (`CLAUDE.md`, `.envrc`, `.vscode/`, `.husky/`,
  Python startup files, `.npmrc`).
- **Reviewer.** Haiku rates each call Allow, Ask or Deny against `SCOPE.md`, isolated so the call's text can't
  steer it.
- **Logs.** A daily log in each project, every entry tagged with its session.
- **Tests.** `test-hooks.sh` runs the hooks against sample calls; install.sh refuses to install if any fail.
