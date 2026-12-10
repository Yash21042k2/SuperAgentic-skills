# Agents

## How agents use this repo
Agents load a skill by name (`skill_view(name)`) and follow its workflow.
Skills are organized by category under `skills/<category>/<name>/`.

## Adding a skill
1. Create `skills/<category>/<name>/SKILL.md`.
2. Ensure frontmatter has `name` and `description` with a "Use when…" trigger.
3. Validate with `yaml.safe_load`.

## Maintaining
- Keep SKILL.md lean; move detail to `references/`.
- No README.md inside skill folders (Claude spec).
- Commit changes with a descriptive message.
