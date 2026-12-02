---
title: "Amazon raises Trainium4 targets and adds SRAM decode chip"
date: 2026-12-02T07:24:50-05:00
last_updated: 2026-12-02T07:24:50-05:00
beats: ["technology"]
regions: ["north-america"]
status: "story"
lede: "At re:Invent, AWS said Trainium4 will deliver 10 times the FP4 compute of Trainium3 with five times the memory bandwidth, but not until the second half of 2027, and unveiled Trainium3SR, an SRAM-based decode chip that lifts its Ergo model to 2,200 output tokens per second."
why_it_matters: "Amazon is raising its custom silicon ambitions while slipping the timetable, which leaves Nvidia's Rubin generation a longer uncontested window in AWS racks even as AWS works to cut its dependence on it."
featured: false
evidence_grade: "B"
sources:
  - title: "The Trainium4 choo-choo is still rolling down the track, with bigger promises than before"
    publisher: "The Register"
    url: "https://www.theregister.com/systems/2026/12/01/the-trainium4-choo-choo-is-still-rolling-down-the-track-with-bigger-promises-than-before/5313830"
    published: "2026-12-01"
  - title: "AWS launches new inference chip and agentic reasoning model"
    publisher: "DatacenterDynamics"
    url: "https://www.datacenterdynamics.com/en/news/aws-launches-new-inference-chip-and-agentic-reasoning-model/"
    published: "2026-12-01"
tags: []
data_as_of: "AWS re:Invent announcements of December 1, 2026, as reported the same day by The Register and DatacenterDynamics; Trainium4 specifications are Amazon's claims, with per-chip versus per-rack basis not stated by the company."
---

AWS chief executive Matt Garman used his re:Invent keynote on Tuesday to raise the performance targets for Trainium4, Amazon's fourth-generation AI training chip. Compared with Trainium3, he said, Trainium4 will deliver 10 times higher FP4 compute, five times more memory bandwidth and twice the memory capacity, at twice the power efficiency. That is a bigger jump than the roughly sixfold compute and fourfold bandwidth gains Amazon had trailed when it announced the chip last year.

The timetable moved the other way. Trainium4 will not arrive until the second half of 2027, breaking the roughly annual cadence Amazon had kept since Trainium2, and putting it up against Nvidia's Vera Rubin Ultra platform rather than the current Rubin generation now coming online in AWS. Amazon has not said whether the uplift figures are per chip or per rack. The Register estimates that, if per chip, each accelerator would deliver about 25 petaFLOPS of dense FP4 compute with roughly 288 GB of HBM4 and 24.5 TB/s of bandwidth. For this generation AWS will stitch chips together with a combination of UALink and Nvidia's NVLink Fusion interconnects.

The nearer-term news was a new chip class. Trainium3SR pairs an SRAM-heavy variant of the current silicon with Trainium3 in a single inference stack: Trainium3 handles prefill, the processing of the prompt, and Trainium3SR handles decode, the token-by-token generation where speed depends on how fast model weights can be read from memory. SRAM is far faster than HBM but holds far less, so the design splits the two phases across two specialised chips rather than asking one part to do both.

AWS says the pairing runs its new 1.1 trillion parameter open-weight Ergo model at up to 2,200 output tokens per second, against more than 400 on Trainium3 alone, and Ergo inference on the combined stack is in private preview, with more capacity due through 2027. Ergo is priced at $1 per million input tokens and $3 per million output tokens. The move follows Nvidia's roughly $20 billion Groq acquihire late last year and its Cerebras partnership, which have made dedicated decode accelerators a contested segment; Amazon had itself been using Cerebras as a decode accelerator for Trainium3 and can now offer the same architecture on its own silicon.

The announcements sit alongside the rest of the re:Invent slate already covered here: a commitment to deploy two million additional Nvidia GPUs over two years, Vera Rubin UltraServers, and the Ergo model launch. The pattern is a hedge in both directions at once, buying Nvidia capacity at record scale while investing in the in-house parts intended to displace it, with the displacement now dated to late 2027 at the earliest.
