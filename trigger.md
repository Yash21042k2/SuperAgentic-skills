# Trigger

Every skill's `description` must include a "Use when…" trigger phrase so the
agent knows when to load it.

## Rules
- Format: `Use when <condition>.` appended to the description.
- Description ≤ 1024 chars.
- No XML tags in frontmatter.
- `name` matches the folder name (kebab-case).

## Validation
Run `yaml.safe_load` on each SKILL.md frontmatter; check description contains
"Use when" (case-insensitive).
