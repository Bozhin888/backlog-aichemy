---
title: "Jobs-to-be-done statements"
order: 320
task: Discovery
role: product
tools: [claude, chatgpt]
minutes: 15
inputs: ["Interview notes","Feature list"]
output: "JTBD map"
status: placeholder
guest: false
new: true
updated: 2026-11-23
drop: 1
steps:
  - "Collect the inputs above and remove anything confidential."
  - "Paste them into Claude with the prompt on this page."
  - "Ask it to flag what it had to guess."
  - "Fix the guesses, then ask for the final jtbd map."
  - "Check it by hand before you share it."
# prompts: optional, one per tool. Leave out to use the standard template.
---
Jobs-to-be-done describes the progress a customer is trying to make ("When ..., I want to ..., so I can ..."), whatever product they use.
