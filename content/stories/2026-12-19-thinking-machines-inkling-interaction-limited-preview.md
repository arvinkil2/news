---
title: "Thinking Machines opens real-time Inkling model in limited preview"
date: 2026-12-19T07:02:05-05:00
last_updated: 2026-12-19T07:02:05-05:00
beats: ["technology"]
regions: ["north-america"]
status: "story"
lede: "Thinking Machines Lab has released a limited public preview of Inkling Interaction, a real-time model of about 410 billion total parameters that listens, watches and speaks at once and hands harder tasks to background agents."
why_it_matters: "It is the first product the public can use from Mira Murati's lab, and it tests a different bet from the chat window: that the valuable interface is a model that stays present in a conversation while other models work behind it."
featured: false
evidence_grade: "B"
sources:
  - title: "Thinking Machines launches its real-time AI model in limited preview, about seven months after first showing it"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/"
    published: "2026-12-17"
  - title: "Thinking Machines launches Inkling Interaction, a real-time AI that listens, watches and acts while it talks"
    publisher: "TechInBrief"
    url: "https://techinbrief.com/news/thinking-machines-launches-inkling-interaction-a-real-time-ai-that-listens-watch/"
    published: "2026-12-18"
tags: []
data_as_of: "Company announcement of December 17, 2026, as reported by TechCrunch the same day and TechInBrief on December 18. Benchmark figures are company cited Artificial Analysis measurements, not independently replicated; the playground configuration differs from the benchmarked one, as noted in the body."
---

Thinking Machines Lab, founded by former OpenAI chief technology officer Mira Murati, released a limited preview of Inkling Interaction on December 17, about seven months after first showing its interaction model research in May. The model handles voice, video and screen sharing in real time: it stays on continuously, follows what the user is seeing, saying and doing, decides from context whether to interject or stay quiet, and can fork harder tasks to background agents without interrupting the conversation.

Inkling Interaction belongs to the Inkling 2 family, with about 410 billion total parameters and about 11.6 billion active at a time, up from the 276 billion parameter version shown in May. The company cites an Artificial Analysis Speech to Speech Index score of 86.9 for the model on its own and 87.4 with an Inkling 2 backend model helping, against 86.6 for Google's Gemini 4 Live, while conceding it is slower to start speaking, at about 0.55 seconds against 0.41. The largest benchmark gains on multi-step voice agent tasks come when the backend model helps, which is also the caveat: the public playground runs a different, smaller backend, Inkling 2 Small at low reasoning effort, so the experience on offer is not the configuration behind the headline scores.

Access is narrow. The playground is free in the United States to people aged 18 or older with a Tinker account and a verified payment method, on which a hold may appear without a charge, and allows up to 15 sessions a day of up to six minutes each. The Interaction API is in preview with a small group of design partners, with a developer waitlist open and a plan to open access to everyone in the coming months. No API pricing has been disclosed.

The company is unusually explicit about the preview's limits: the model often waits for the user to finish talking before starting a tool call even when the intent is clear, the playground samples video once per second and can miss fast movement, and the model is not HIPAA compliant and must not be used with protected health information. What the release establishes is positioning rather than revenue: the lab is competing on the interaction layer, where the scarce asset is a model that can be present, interruptible and delegating at the same time.
