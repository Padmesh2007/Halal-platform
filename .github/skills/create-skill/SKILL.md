---
name: create-skill
user-invocable: true
description: "Create or update a reusable VS Code Copilot skill file (SKILL.md) from a conversation workflow."
---

# Create Skill

## When to use
- The user wants a reusable agent workflow packaged as a `SKILL.md` file.
- You need to turn a multi-step methodology, checklist, or implementation pattern into a shareable workspace skill.

## Goal
Produce a complete `SKILL.md` that:
- captures the step-by-step process from the conversation
- includes decision points and completion criteria
- clearly explains when and how to use the resulting skill
- is saved in the workspace under a standard customization folder

## Workflow
1. Review the conversation and identify the current workflow.
2. Extract the process steps, branches, and quality checks.
3. Determine scope:
   - workspace-scoped vs personal
   - full workflow vs quick checklist
4. Draft frontmatter and body content for the new skill.
5. Save the skill in a workspace-friendly location such as `.github/skills/<name>/SKILL.md`.
6. Validate the skill:
   - YAML frontmatter is correct
   - `description` is clear and discoverable
   - the body includes usage guidance and examples

## Clarify if needed
Ask the user when requirements are unclear:
- What outcome should this skill produce?
- Should it be workspace-scoped or personal?
- Is this a quick checklist or a full multi-step workflow?

## Example prompts
- "Create a SKILL.md for generating React component tests."
- "Help me turn this debugging process into a workspace skill."
- "Draft a reusable skill for reviewing PRs and verifying style rules."

## Notes
- Prefer `SKILL.md` for workflows with multiple steps and reusable guidance.
- Use a precise `description` so the skill is discoverable by intent.
- Save skills under `.github/skills/` for workspace sharing.