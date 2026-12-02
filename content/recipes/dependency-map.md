---
title: "Dependency map across teams"
order: 220
task: Delivery
role: project
tools: [rovo, claude]
minutes: 20
inputs: ["Epics","Team list"]
output: "Dependency map"
status: placeholder
guest: false
new: true
updated: 2026-11-23
drop: 1
steps:
  - "Collect the inputs above and remove anything confidential."
  - "Paste them into Jira/Rovo with the prompt on this page."
  - "Ask it to flag what it had to guess."
  - "Fix the guesses, then ask for the final dependency map."
  - "Check it by hand before you share it."
# prompts: optional, one per tool. Leave out to use the standard template.
---
A dependency map shows which pieces of work wait on other teams, so you can spot the blockers before they block.
