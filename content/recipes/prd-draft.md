---
title: "PRD draft from messy notes"
order: 20
task: Plan
role: product
tools: [claude, chatgpt]
minutes: 15
inputs: ["Meeting notes","Customer quotes","Jira epic"]
output: "PRD draft"
status: draft
guest: false
new: false
updated: 2026-11-23
drop: 1
steps:
  - "Put your notes, quotes and the epic summary in one place. Remove names and anything confidential."
  - "Paste them into the tool with the prompt on this page. Say who the PRD is for."
  - "Answer the questions it asks you, all in one message."
  - "Let it write the draft, then ask for the three weakest assumptions."
  - "Move the draft to your doc tool and edit it by hand. You own the final version."
better: "If your epic and tickets already live in Jira, Rovo can pull them in for step 1. Paste its summary here."
# prompts: optional, one per tool. Leave out to use the standard template.
---
A PRD (product requirements document) says what you're building, for whom and why, and how you'll know it worked. Engineers and designers build from it.
