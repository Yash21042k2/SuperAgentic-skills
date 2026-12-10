<h1 align="center">✨ SuperAgentic Skills</h1>

<p align="center">
  A shareable library of practical <code>SKILL.md</code> files for AI coding assistants.<br>
  Browse a skill, install it, and let your agent follow its workflow.
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-7057ff.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/format-SKILL.md-1f6feb.svg" alt="SKILL.md format">
</p>

## At a glance

Each skill lives in its own folder, grouped by category. The same `SKILL.md` format can be copied into any compatible agent's skills directory.

```mermaid
flowchart LR
    Library["SuperAgentic Skills"] --> Category["Category"]
    Category --> Folder["Skill folder"]
    Folder --> Definition["SKILL.md"]
    Definition --> Agent["AI coding agent"]
```

## Install with npm

Install the package globally, then run the installer:

```sh
npm install --global @superagentic/skills
superagentic-skills
```

By default, this installs all skills for **Claude Code** (`~/.claude/skills`) and **Hermes** (`~/.hermes/skills`). Choose a destination explicitly, or use `--target` for another compatible agent:

```sh
superagentic-skills --claude
superagentic-skills --hermes
superagentic-skills --target /path/to/agent/skills
```

## Use with other agents

Copy a skill folder (or symlink it) into your agent's skills/config directory. For agents without a compatible skills directory, paste the `SKILL.md` content into the project's or agent's instructions.

| Agent | Where to put the skill |
|---|---|
| Claude Code | `~/.claude/skills/<skill-name>/` or `.claude/skills/` |
| Cursor | `.cursor/rules/` (paste the skill content) or a compatible project skills directory |
| OpenCode | `~/.config/opencode/skills/` |
| Hermes | `~/.hermes/skills/` or a profile `skills/` directory |
| ChatGPT / Antigravity | Paste the `SKILL.md` content into project or system instructions |

## Add a skill

1. Copy `_template/SKILL.md` to `skills/<category>/<skill-name>/SKILL.md`.
2. Fill in the YAML frontmatter and workflow; remove the examples.
3. Keep the `name` equal to the folder name in kebab-case.
4. Keep instructions concise and imperative.

Categories are ordinary folders under `skills/`. Add a category by creating a folder; no registry changes are needed.

## Skill format

```yaml
---
name: <folder-name>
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

- `name` and `description` are the core fields agents use to identify a skill. Keep the description focused on a clear "Use when..." trigger.
- Keep the description under about 1024 characters. Other metadata can be ignored by agents that do not use it.
- A useful body usually covers when to use the skill, its workflow, key rules, and expected output.

## License

MIT. See [LICENSE](LICENSE).
