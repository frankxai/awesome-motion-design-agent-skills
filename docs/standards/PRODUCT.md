# Product standard: awesome-motion-design-agent-skills

Who it serves: people and agents choosing a motion-design skill, tool or MCP server.
What a visitor gets in the first screen: what to use for their kind of motion work, and why.
What this repo must never do: rank by hype, or list an entry without its source and licence.

## Targets

Each row is a number, the command that measures it and where the number comes from.

| Target | Number | Measured by |
|---|---|---|
| Skill packages that fail verification | 0 | `python3 scripts/verify-skill-packages.py` |
| Failing tests | 0 | `python3 -m unittest discover -s tests -p 'test_*.py'` |

Both are existing gates in `.github/workflows/skills-validate.yml`.

## Done means

A change is done when `.claude/skills/verify` passes, every target holds, and a stranger can follow the acceptance criteria in the PR.
