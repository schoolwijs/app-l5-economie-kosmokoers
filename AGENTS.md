# Agent Instructions

## Git Commits

- Make **one commit per feature or bugfix**. Keep each commit focused and atomic.
- Format every commit message using **Arlo's Git notation** (see https://github.com/lexler/conversation-router-kata/blob/main/docs/commit-notation.md):

```
<risk> <intention> <description>
```

| Intention | Meaning |
|---|---|
| `F` | feature |
| `B` | bugfix |
| `r` | refactoring |
| `t` | test-only |
| `e` | development environment |
| `d` | documentation |

| Risk | Meaning |
|---|---|
| `.` | Completely certain it cannot break production (always use `.` for `e` changes) |
| `-` | Whole system verified with comprehensive automated tests before and after |
| `!` | This behavior change is verified with automated tests |
| `@` | No verification |

Examples:
- `. d Add AGENTS.md with commit conventions`
- `! B Fix bank input change handler eating button clicks`
- `! F Add per-topic quiz breakdown on end screen`

## Verification & Repo Rules

- `index.html` must stay a single self-contained file with no external `src`/`href="http..."` links (Schoolwijs requirement).
- Keep all player-facing copy in clear Dutch (B1 level) with Dutch number formatting (`€ 1.234`, comma decimals `1,7 l`).
- Validate changes with `npm run build` (`node --check desktop.js && node scripts/check-html.js`) and the built-in self-test (`index.html?selftest`).

## Original Game Rules

- Kosmokoers is inspired by Gazillionaire Deluxe (LavaMind). The original rules are documented at https://github.com/calibancode/gazillionaire/tree/main/docs (start with `docs/GAME_MECHANICS.md`).
- When a rule deliberately differs from the original, say so in a code comment next to the rule (search for `origineel`).
