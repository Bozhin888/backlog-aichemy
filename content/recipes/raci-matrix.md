---
title: "RACI matrix in 15 minutes"
order: 10
task: Plan
role: both
tools: [claude, chatgpt]
minutes: 15
inputs: ["Project plan","Team list","Meeting notes"]
output: "RACI matrix"
status: draft
guest: false
new: false
updated: 2026-11-23
drop: 1
steps:
  - "List the project's main tasks or deliverables. The project plan usually has them."
  - "List the people and teams involved, with their roles."
  - "Paste both, plus any notes on who owns what, into the tool with the prompt on this page."
  - "Check every row has exactly one A (accountable). Ask the tool to flag rows with none or two."
  - "Share it with the team and ask each person to confirm their letters."
better: "If your tasks live in Jira, Rovo can list them for step 1. Paste that list here."
# prompts: optional, one per tool. Leave out to use the standard template.
---
A RACI matrix is a table that says, for each task, who is Responsible (does the work), Accountable (signs it off), Consulted (gives input) and Informed (gets told). It ends the "I thought you were doing that" problem.
