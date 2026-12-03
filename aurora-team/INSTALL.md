# Install the Aurora agent team

Run once from the repo root in PowerShell:

```powershell
# 1. Unpack the 21 skills imported from GitHub next to Aurora's own skills
Expand-Archive -Force aurora-team\imported-skills.zip aurora-team\skills

# 2. Let Claude Code load the agents and skills
New-Item -ItemType Directory -Force .claude | Out-Null
Copy-Item -Recurse -Force aurora-team\agents .claude\
Copy-Item -Recurse -Force aurora-team\skills .claude\
```

Then in Claude Code: `/agents` lists them. Start with: "Use the aurora-director agent to plan this week."
Codex reads AGENTS.md at the repo root, which points to these same files.

The imported marketing skills read `.agents/product-marketing.md` and `.agents/brand.md` at the repo root first —
keep them up to date (add test results under Learnings). Sources and licenses: `aurora-team/THIRD_PARTY.md`.
