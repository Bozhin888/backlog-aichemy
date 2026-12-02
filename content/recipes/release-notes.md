---
title: "Release notes from done tickets"
order: 250
task: Report
role: both
tools: [rovo, claude]
minutes: 10
inputs: ["Done tickets","Audience"]
output: "Release notes"
status: placeholder
guest: false
new: true
updated: 2026-11-23
drop: 1
steps:
  - "Collect the inputs above and remove anything confidential."
  - "Paste them into Jira/Rovo with the prompt on this page."
  - "Ask it to flag what it had to guess."
  - "Fix the guesses, then ask for the final release notes."
  - "Check it by hand before you share it."
# prompts: optional, one per tool. Leave out to use the standard template.
---
Release notes tell users what changed in a release and why it matters to them, in their words, not ticket titles.
