---
title: "China Mobile trains flagship model entirely on Huawei chips"
date: 2026-11-30T07:09:31-05:00
last_updated: 2026-11-30T07:09:31-05:00
beats: ["technology"]
regions: ["asia-pacific"]
status: "story"
lede: "China Mobile’s Xing4.1 Preview open-weight model was trained on 8,192 Huawei Ascend 910C chips using Huawei’s MindSpore framework, with no Western hardware."
why_it_matters: "The release is evidence that Chinese labs can now train frontier-adjacent models on a fully domestic stack, which weakens the leverage of chip export controls over time."
featured: false
evidence_grade: "C"
sources:
  - title: "Chinese giants use only local tech on best open-weight model to date"
    publisher: "The Register"
    url: "https://www.theregister.com/ai-and-ml/2026/11/30/chinese-giants-use-only-local-tech-on-best-open-weight-model-to-date/5313239"
    published: "2026-11-30"
tags: []
data_as_of: "Model released in the week of November 23-29, 2026; single-sourced: The Register, reporting China Mobile’s release and technical paper."
---

China Mobile has released Xing4.1 Preview, an open-weight model from its Xingchen AGI unit that was created entirely with Chinese technology. The model has 285 billion parameters, of which 17 billion are activated, and a context window of one million tokens, and is recommended by the carrier for agentic office work, coding, deep research and information extraction.

The significance is in the training stack rather than the parameter count. China Mobile says it trained the model on 8,192 Huawei Ascend 910C accelerators using Huawei's MindSpore framework, working with Huawei on architecture, parallelism strategy and token vocabulary. A hybrid sharding approach, described as shard within super-pods and replicate across super-pods, replaced pipeline parallelism to cut memory use and idle time.

The Xingchen unit has published a paper explaining its development approach, and the model files are available through its public repository. The release does not put the model ahead of leading Western systems on capability, but it demonstrates a complete domestic training pipeline at a scale that export controls were designed to prevent.

The same week brought smaller signs of the control regime tightening elsewhere: Malaysia's trade ministry told local data center operators not to do business with entities related to Megaspeed, the GPU rental company United States authorities suspect of giving Chinese firms access to restricted chips.
