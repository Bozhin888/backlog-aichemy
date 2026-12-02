---
title: "Sort 200 feedback comments"
order: 110
task: Discovery
role: product
tools: [claude, chatgpt]
minutes: 15
inputs: ["Feedback export","Product areas"]
output: "Themes + counts"
status: placeholder
guest: false
new: false
updated: 2026-11-23
drop: 1
steps:
  - "Collect the inputs above and remove anything confidential."
  - "Paste them into Claude with the prompt on this page."
  - "Ask it to flag what it had to guess."
  - "Fix the guesses, then ask for the final themes + counts."
  - "Check it by hand before you share it."
# prompts: optional, one per tool. Leave out to use the standard template.
---
Feedback analysis groups hundreds of comments into themes with counts, so you can see what people ask for most.
