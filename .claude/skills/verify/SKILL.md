---
name: verify
description: Proves a change in awesome-motion-design-agent-skills works by running its real checks, reading the actual output and measuring the targets. Use before saying a change is done, before marking a PR ready, and whenever someone asks "did you check it".
metadata:
  owner: maintainer
  status: active
---

# Verify awesome-motion-design-agent-skills

Reading the diff is not evidence. Run the commands below and report what they printed.

## 1. Setup and static checks (always)

```
python3 scripts/verify-skill-packages.py
```

No install step: Python 3 standard library only. On Windows use `python` when `python3` is not on the path.

## 2. Tests for the touched area

Run the narrowest suite that covers the change first, then the default suite when the change crosses an area.

```
python3 -m unittest discover -s tests -p 'test_*.py' -v
```

The suite takes a few minutes on Windows. CI also runs a link check and `npx --yes awesome-lint` on pull requests.

## 3. See it running

There is no server. Open the changed Markdown on GitHub and follow every new link. For a changed skill, build it with `python3 scripts/verify-skill-packages.py --build dist` and read the packaged `SKILL.md`.

## 4. Measure the targets

Run each command in the Targets table of `docs/standards/PRODUCT.md` and paste the number next to its target. A missed target is a failed verification, even when every test is green.

## 5. Report

One block, in this order: what changed, the commands run with their results, the targets measured, and what was not checked. Name anything not run as not run.

## When verification fails

Fix the cause and run the failing step again. After two failed fixes for the same step, stop and report what is known. Add one line to `AGENTS.md` for each piece of context that would have prevented the miss.
