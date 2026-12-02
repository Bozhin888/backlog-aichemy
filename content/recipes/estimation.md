---
title: "Effort estimates you can defend"
order: 210
task: Delivery
role: project
tools: [rovo, claude]
minutes: 15
inputs: ["Epic","Past velocity"]
output: "Estimates"
status: placeholder
guest: false
new: true
updated: 2026-11-23
drop: 1
steps:
  - "Collect the inputs above and remove anything confidential."
  - "Paste them into Jira/Rovo with the prompt on this page."
  - "Ask it to flag what it had to guess."
  - "Fix the guesses, then ask for the final estimates."
  - "Check it by hand before you share it."
# prompts: optional, one per tool. Leave out to use the standard template.
---
Estimates are ranges for how long work will take, based on past speed, with the assumptions written down so people can challenge them.
