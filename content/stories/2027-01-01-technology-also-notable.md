---
title: "Technology also notable: alt accelerators, Ruby memory cuts"
date: 2027-01-01T07:01:02-05:00
last_updated: 2027-01-01T07:01:02-05:00
beats: ["technology"]
regions: ["global", "north-america"]
status: "story"
lede: "Also notable in technology: a Register survey of alternative AI accelerator makers finds niches forming at the edges of the GPU market, and Ruby 4.1 cuts memory use 16 percent as memory prices climb."
why_it_matters: "Both items are second order signals on the same constraint, scarce and expensive AI hardware, one on who might supply alternatives and one on software adapting to costly memory."
featured: false
evidence_grade: "C"
sources:
  - title: "The rise of the alt AI accelerators"
    publisher: "The Register"
    url: "https://www.theregister.com/hpc/2027/01/01/the-rise-of-the-alt-ai-accelerators/5313280"
    published: "2027-01-01"
  - title: "Ruby 4.1.0 addresses the RAMpocalypse"
    publisher: "The Register"
    url: "https://www.theregister.com/devops/2026/12/31/ruby-410-addresses-the-rampocalypse/5318658"
    published: "2026-12-31"
tags: []
data_as_of: "Register analysis published January 1, 2027 and Register report published December 31, 2026, both read in full; single sourced items, evidence grade capped at C."
---

Alternative AI accelerators are carving niches rather than challenging GPUs head on, according to a Register survey from the SC26 supercomputing conference published January 1. Cerebras, with wafer scale chips and revenue up 70 percent over the past year on the Register's account, is furthest along, splitting inference so GPUs handle prefill and its systems handle token generation. NextSilicon has Maverick-2 systems at Los Alamos and Sandia, SambaNova is pitching air cooled disaggregated inference for sites that cannot retrofit liquid cooling, and Inspire Semiconductor's RISC-V design is taped out with a fuller version expected in May 2027. The survey's judgment is that none threatens Nvidia or AMD volumes in 2027, but GPU scarcity and full price queues are giving the niches a hearing.

Ruby 4.1.0 cuts memory use by 16 percent against Ruby 4.0 on the railsbench benchmark, the Register reported December 31, a release shaped directly by the memory shortage its maintainers blame on the AI boom. The gains come from finer allocation slot sizes and smaller hash storage, and the release also makes the ZJIT compiler production ready, adds per Ractor garbage collection, and supports the NIST approved ML-KEM, ML-DSA and SLH-DSA post quantum algorithms when built against OpenSSL 3.5 or later.
