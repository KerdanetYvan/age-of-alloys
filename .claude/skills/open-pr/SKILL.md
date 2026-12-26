---
name: open-pr
description: Push the current branch and open a pull request for this repo, linked to its ticket, after a local build and a version-consistency check. Use ONLY when the user explicitly asks to open a PR. When work is finished, say it is ready and ask; never open the PR on your own initiative.
---

# Open a pull request

**Only on explicit request from the user.** When a ticket's work is done, tell them it is ready and ask whether to open the PR.

## 1. Preconditions

1. `git branch --show-current` must not be `main`. The branch name `type/<n>-slug` gives the ticket number.
2. Everything is committed (use `commit`). Unrelated local edits must not be swept in.
3. **Always run `./gradlew build` locally first**, even for docs-only changes. It must succeed. If it fails, fix it or report it; do not open the PR.
4. If the change is visible to players, `CHANGELOG.md` has an entry under `[Non publié]`.
5. **The old Jekyll wiki stays frozen.** This must print nothing (`wiki/` and its workflow are only removed by the ticket that retires them):
   ```bash
   git diff --name-only origin/main...HEAD | grep -E '^(wiki/|\.github/workflows/pages\.yml$)'
   ```
6. **The wiki data of published versions is not rewritten.** A change in the game goes in `wiki-next/data/` with `since` set to the version in preparation (the `dev: true` entry of `changelog.json`). Look at `git diff origin/main...HEAD -- wiki-next/data` and check that no existing entry of a published version changed in content (typos aside): a changed behavior closes the old entry with `until` and adds a new one with `since`.
7. **If the PR adds or renames content** (an item, block, recipe, ore or alloy in the mod or in `wiki-next/data/`), run in `wiki-next/` (after `./gradlew runData` if recipes changed): `npm run identifiants`, then `npm run build && npm run fuite`. Both must pass.

## 2. Consistency check (can crash the game if it drifts)

Verify these values agree, and report any mismatch before opening the PR:

| Check | Where |
|---|---|
| Java version is the same everywhere (17 for Minecraft 1.20.1) | `build.gradle` (`JavaLanguageVersion`), `.github/workflows/build.yml` (`java-version`), `README.md` / `README.fr.md` compatibility table |
| Minecraft version is consistent | `minecraft_version` and `minecraft_version_range` in `gradle.properties`, README table, badges |
| Forge version matches the Minecraft version (1.20.1 -> 47.x) and falls in the ranges | `forge_version`, `forge_version_range`, `loader_version_range` in `gradle.properties` |
| Mod id is identical in Gradle and Java | `mod_id` in `gradle.properties`, `MOD_ID` constant and `@Mod(...)` in the main class |
| Base package matches the group id | `mod_group_id` in `gradle.properties` vs the Java package folders under `src/main/java` |
| Resource pack format fits the Minecraft version (15 for 1.20.1) | `pack_format` in `src/main/resources/pack.mcmeta` |
| Version number matches the release being prepared | `mod_version` in `gradle.properties` vs `CHANGELOG.md` |

Useful commands: `grep -nE "^(minecraft|forge|loader|mod_)" gradle.properties`, `grep -n "JavaLanguageVersion" build.gradle`, `grep -n "java-version" .github/workflows/build.yml`, `grep -rn "MOD_ID\|@Mod" src/main/java`.

## 3. Learning checklist (`docs/NOTIONS.md`)

Never write `[x]`. For each notion that this ticket was supposed to teach and that has not been marked yet, change its `[ ]` into `[*]` (`- [*] **Registries** ...`). `[*]` means "covered, waiting for the user to confirm"; the user replaces the star with an `x` once they have understood. The legend at the top of `docs/NOTIONS.md` already describes the three states (`[ ]`, `[*]`, `[x]`); recreate it only if it is missing. Touching `NOTIONS.md` belongs in the ticket's own branch.

## 4. Open

**First, check the title and the body for closing keywords.** The squash merge message is the PR title followed by the PR body (repository settings `PR_TITLE` and `PR_BODY`). GitHub reads `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` or `resolved` followed by a ticket number as an order to close that ticket on merge, **wherever it appears in the text**: a sentence of explanation counts. Only the line `Closes #<n>` (one per ticket) may use one. Both commands must print nothing:

```bash
KEYWORDS='\b(close[sd]?|fix(e[sd])?|resolve[sd]?)\b[: ]+(https://github\.com/[^ ]+/issues/|[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+#|#)[0-9]+'
# body: only the "Closes #<n>" lines may match
grep -n -i -E "$KEYWORDS" <body-file> | grep -v -E '^[0-9]+:Closes #[0-9]+$'
# title: nothing may match
printf '%s\n' "<title>" | grep -i -E "$KEYWORDS"
```

If a line is printed, rephrase it (another verb such as "complete" or "end", the number before the verb, or no number at all) and run the check again, **before** creating the PR. This really happened: a sentence saying that something "would close" a ticket, with its number, closed that ticket when PR #92 was merged, with six sub-issues still open. A line such as `Closes #12 and #13` is reported too: write one `Closes #<n>` line per ticket.

```bash
git push -u origin <branch>
gh pr create --base main --head <branch> --title "<type(scope): subject>" --body-file <file>
```

- **Everything in English.** Title in Conventional Commits (it becomes the commit on `main` after the squash merge).
- **Body**, following `.github/pull_request_template.md`: `## What`, `## Why`, `Closes #<n>` (one line per ticket), then the checklist with boxes ticked only when actually verified. **No "Generated with Claude Code" footer and no other attribution line** (explicit decision of the repo owner, same as for commits).
- Write the body to a file in the session scratchpad and use `--body-file`.

## 5. After opening

- Do not move the ticket to "Review" by hand: the "Pull request linked to issue" automation does it. Wait about 15 seconds and verify with `gh project item-list 6 --owner KerdanetYvan --limit 200 --format json`. Set it manually only if it did not move, and tell the user.
- Watch CI: `gh pr checks <pr> --watch`. Report the result. On failure read the log (`gh run view --log-failed`), fix on the same branch, push.
- Give the PR link as a markdown link.
- Do not touch the parent tickets yet, even if this is the last open sub-issue of one of them: they are closed after the merge (see "Parent tickets" below).

## Rules

- **Never merge.** The user merges with "Squash and merge". Branch protection requires a green `Build mod` check.
- After the user says it is merged: `git switch main && git pull`, delete the local branch, and confirm the ticket reached "Fait" (automation "Pull request merged"). Then handle the parent tickets (below).

## Parent tickets (after the merge, never when the PR is opened)

If the merged ticket is a sub-issue, close its parent once **all** its sub-issues are closed, then do the same for the parent of that parent, and so on up the chain (a parent can itself be a sub-issue). Closing at merge time, not at PR time, avoids declaring a parent done while the last PR could still fail CI or be rejected. Replace `<n>` with the merged ticket's number:

```bash
CUR=<n>
while PARENT=$(gh api graphql -f query='query($n:Int!){repository(owner:"KerdanetYvan",name:"age-of-alloys"){issue(number:$n){parent{number}}}}' -F n=$CUR --jq '.data.repository.issue.parent.number // empty'); [ -n "$PARENT" ]; do
  # open siblings, ignoring the ticket just handled (GitHub may not have closed it yet)
  LEFT=$(gh api repos/KerdanetYvan/age-of-alloys/issues/$PARENT/sub_issues --paginate --jq "[.[]|select(.state==\"open\" and .number!=$CUR)]|length")
  [ "$LEFT" = 0 ] || { echo "#$PARENT keeps $LEFT open sub-issue(s)"; break; }
  gh issue close $PARENT -R KerdanetYvan/age-of-alloys --reason completed --comment "All sub-issues are done."
  echo "closed #$PARENT"
  CUR=$PARENT
done
```

- Each turn excludes `$CUR` from the open siblings: this is what lets the grandparent close right after the parent, even if GitHub has not recorded the closing of the parent yet.
- A line `#X keeps N open sub-issue(s)` means the cascade stopped there: nothing above it is closed. Tell the user how many sub-issues remain.
- After closing, wait about 15 seconds and check that each closed parent reached "Fait" on the board (automation "Item closed"). If not, set it by hand with the `Fait` option of the Status field (same commands as in `start-ticket`, with `Fait`) and tell the user.
- Tell the user which parents were closed, from the lowest to the highest.
