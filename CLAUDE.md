# STATOZ build rules (for the Build chat)

Read the Project files `claude/STAtoZ_now.md` and `claude/STAtoZ_rules.md` first. This file only covers building and publishing.

## Build and check
- Source is in `build/`. Run `bash build/release.sh /ABSOLUTE/path/index.html` (absolute path: the script changes directory). It builds and runs every check and must end with `RELEASE_CHECKS_PASSED` and `errors []`.
- The line "undefinedundefined" in the output is the test confirming debug hooks are absent. It is correct.
- Review-approved wording goes in `build/overrides/*.json` (applied last by `build.py`; the build fails if a term is missing). Do not hand-edit approved wording elsewhere.
- Copy the built file to `index.html` in the repo root before committing.

## Publish
- Every change goes to the `preview` branch first: `git -c push.negotiate=true push origin HEAD:preview`.
- Show the owner a before/after picture (phone width, 390 px) of every visible change.
- Only when the owner types "index" for that version: check `main` is an ancestor of `preview`, then fast-forward `main` to `preview`. An earlier "index" never covers later changes.
- The clone is shallow; if a push is rejected as behind, `git fetch --depth=20 origin main preview` and retry.

## Never
- Never put private or copyrighted material (textbook photos, publisher pages) in this repo: it is public.
- Never put the account email address in code or output. Public contact: hello@statoz.co.uk.
- Never change definitions, translations, diagram meaning or quiz answers without Review's approved text.
