# SuperAgentic Skills

A shareable library of `SKILL.md` files for AI coding assistants.
One skill = one folder = one `SKILL.md`. Skills are grouped by category.

## Structure

```
SuperAgentic skills/
├── README.md
├── _template/
│   └── SKILL.md            # copy this for every new skill
└── skills/
    ├── web-development/
    │   └── <skill-name>/SKILL.md
    ├── cybersecurity/
    │   └── <skill-name>/SKILL.md
    ├── data/
    │   └── <skill-name>/SKILL.md
    ├── devops/
    │   └── <skill-name>/SKILL.md
    ├── testing/
    │   └── <skill-name>/SKILL.md
    └── ai-ml/
        └── <skill-name>/SKILL.md
```

Categories are just folders under `skills/`. Add a new category by adding a folder — nothing else changes.

## Adding a skill

1. Copy `_template/SKILL.md` into `skills/<category>/<skill-name>/SKILL.md`
2. Fill the YAML frontmatter and body. Delete the examples.
3. Keep `name` identical to the folder name (kebab-case).
4. Keep the body short and imperative — instructions, not essays.

## SKILL.md format

```yaml
---
name: <folder-name>                 # kebab-case, matches folder
description: Use when <trigger>. <Outcome>. Does NOT do <boundary>.
license: MIT
compatibility: Claude Code, Cursor, OpenCode, ChatGPT, Antigravity, Hermes
metadata:
  author: your-name
  version: "1.0"
  category: <category-folder>
  tags: [web, react]
---
```

- `description` is the trigger — write it as "Use when ..." so any agent can match it. Keep it under ~1024 chars.
- `name` + `description` are the only fields every tool reads. The rest is metadata other tools may ignore safely.
- Body: When to use → Workflow → Rules → Output. Nothing else is required.

## Using a skill

Copy the skill folder (or symlink it) into your tool's skills/config directory:

| Tool | Location |
|---|---|
| Claude Code | `~/.claude/skills/<skill-name>/` or `.claude/skills/` |
| Cursor | `.cursor/rules/` (paste the body) or project skills dir |
| OpenCode | `~/.config/opencode/skills/` |
| Hermes | `~/.hermes/skills/` or profile `skills/` |
| ChatGPT / Antigravity | Paste the SKILL.md body into the project/system instructions |

## License

MIT — see `LICENSE` when added.
