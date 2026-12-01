---
title: "Also notable: telescope supercomputing, Cairo data centers and agentic attack frameworks"
date: 2026-12-01T07:07:36-05:00
last_updated: 2026-12-01T07:07:36-05:00
beats: ["technology"]
regions: ["global"]
status: "story"
lede: "The Square Kilometre Array installs a 2 petaflop data processor on the road to 50, GPX sells its Cairo data centers for $145 million, and CISA warns that AI-driven offensive frameworks are speeding up intrusions."
why_it_matters: "Research computing, emerging-market data center consolidation and AI-accelerated offence all advanced on the same day, each with capital or defensive consequences attached."
featured: false
evidence_grade: "C"
sources:
  - title: "2 petaflops down, 50 to go as Square Kilometre Array preps for 'Cycle Zero'"
    publisher: "The Register"
    url: "https://www.theregister.com/hpc/2026/11/30/2-petaflops-down-50-to-go-as-square-kilometre-array-preps-for-cycle-zero/5313246"
    published: "2026-11-30"
  - title: "GPX Global Systems to sell Egyptian data center portfolio for $145m"
    publisher: "DatacenterDynamics"
    url: "https://www.datacenterdynamics.com/en/news/gpx-global-systems-to-sell-egyptian-data-center-portfolio-for-145m/"
    published: "2026-11-30"
  - title: "Defending Against Malicious Use of Agentic Offensive Frameworks"
    publisher: "US CISA"
    url: "https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks"
    published: "2026-11-30"
  - title: "Hut 8 Corp. Form 8-K (Items 8.01, 9.01), filed November 30, 2026"
    publisher: "SEC EDGAR"
    url: "https://www.sec.gov/Archives/edgar/data/1964789/000110465926132818/tm2630556d1_8k.htm"
    published: "2026-11-30"
tags: []
data_as_of: "Items reported November 30, 2026; the SKA and GPX items are each single-sourced to the outlet named in the item, and the CISA and Hut 8 items rest on the primary documents cited."
---

The Square Kilometre Array Observatory has installed its Science Data Processor in Perth, a Bull supercomputer delivering about 2 petaflops across 126 compute nodes, each with a pair of 96-core Intel Xeon processors, 768 GB of memory and InfiniBand links to a shared 8 petabyte Lustre filesystem. The machine processes data from SKA-Low, the low-frequency telescope under construction at the Murchison Radio-astronomy Observatory in Western Australia, where a 100-rack data center sits inside two Faraday cages to stop its own electronics leaking radio interference. Each of the telescope's hundreds of antenna stations is expected to generate about 47 petabytes of raw data a year, carried to Perth over a dedicated 8 terabit per second fibre link, and the project expects to need a 50 petaflop system by the time observations begin in 2030, a milestone it calls Cycle Zero. (The Register)

GPX Global Systems has agreed to sell its Egyptian data center operations to Raya Data Center for $145 million in cash. The portfolio is two carrier-neutral Tier IV facilities in Cairo: GPX Cairo 1, a 1 MW site online since 2007 that hosts the Middle East Internet Exchange, and GPX Cairo 2, with 5 MW of capacity and an expansion due in the first quarter of 2027 that takes it to 7.6 MW. GPX previously built and sold two Mumbai facilities to Equinix, and Raya Data Center, the digital infrastructure arm of Raya Holding, already operates sites in 6th of October City, Maadi and New Cairo, with Africa50 among its investors. (DatacenterDynamics)

CISA has published guidance on defending against agentic offensive frameworks, LLM-driven tooling such as ARTEX, Cairn, PentAGI, HexStrike and Cyber Strike AI that automates stages of an intrusion. The agency says it has observed and responded to numerous incidents involving these frameworks across federal agencies, state and local governments and critical infrastructure organisations as of November 2026, and that the frameworks do not change attacker tactics but increase their speed and scale. Its advice is defensive depth: cut internet-facing exposure, patch promptly, adopt phishing-resistant multifactor authentication, segment networks, centralise logs off the network being defended, and watch for the high-volume activity bursts and disabled security tools that automated intrusions produce. (US CISA)

Hut 8 disclosed in an 8-K filed November 30 that a federal court in the Southern District of Florida has preliminarily approved a proposed settlement of the consolidated shareholder derivative action captioned Aliko v. Tai. The filing is a litigation housekeeping item with no operational terms disclosed in the summary, and it is separate from the company's December 1 AI lease and colocation buyout filing covered in today's Hut 8 story. (SEC EDGAR)
