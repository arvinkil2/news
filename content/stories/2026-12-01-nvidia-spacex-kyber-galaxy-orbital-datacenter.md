---
title: "Nvidia and SpaceX design Kyber Galaxy orbital datacenter system"
date: 2026-12-01T20:02:52-05:00
last_updated: 2026-12-02T07:25:04-05:00
beats: ["technology"]
regions: ["north-america"]
status: "developing"
developing: true
lede: "Nvidia unveiled Kyber Galaxy at GTC DC, a compact Vera Rubin rack system designed with SpaceX for orbital datacenters, holding 72 Rubin GPUs and 32 Vera CPUs and expected to launch into orbit next year aboard SpaceX Starmind satellites."
why_it_matters: "The partnership turns orbital computing from a research concept into a named product with a launch partner and timetable, extending the AI infrastructure buildout, and its power and land constraints, into space."
featured: false
evidence_grade: "B"
sources:
  - title: "Nvidia Partners With SpaceX To Launch Datacenters Into Space"
    publisher: "The Next Platform"
    url: "https://www.nextplatform.com/compute/2026/12/02/nvidia-partners-with-spacex-to-launch-datacenters-into-space/5313880"
    published: "2026-12-02"
  - title: "SpaceX is planning to launch $19 billion of chips into space every year"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/"
    published: "2026-12-01"
  - title: "Nvidia, SpaceX to co-design data centers in orbit"
    publisher: "Tech in Asia"
    url: "https://www.techinasia.com/nvidia-expands-supplier-deals-secure-ai-chip-capacity"
    published: "2026-12-02"
tags: []
data_as_of: "The Next Platform report of Nvidia's GTC DC 2026 unveiling, published December 2, 2026, corroborated by Tech in Asia; updated December 2, 2026 with TechCrunch's December 1 analysis of the FCC licence terms and deployment economics, including Epoch AI chip cost estimates. Developing item."
update_bump: true
---

Nvidia unveiled Kyber Galaxy at its GTC DC conference, a space-qualified version of its Vera Rubin NVL72 rack system designed in conjunction with SpaceX. The system is about a third of the size of the standard rack while holding 72 Rubin GPUs and 32 Vera CPUs at the same density, with thermals, mechanicals and electricals redesigned for a compact orbital platform, and it is expected to launch into orbit next year with SpaceX, including aboard SpaceX's planned solar-powered Starmind satellites.

Ian Buck, Nvidia's vice president for hyperscale and HPC, said orbital datacenters would add inference capacity and compute next to the satellites collecting geospatial data. The system is the hardware foundation for Nvidia's new Space Computing Platform, which pairs the orbital infrastructure with CUDA-based developer tools and AI models for satellite data pipelines.

TechCrunch's analysis of the plan's scale puts the chip bill in perspective. At Epoch AI's estimate of about $4 million of chips per Kyber Galaxy system, meeting Elon Musk's expectation of deploying 1 GW of orbital compute a year by the end of 2027, roughly 4,500 satellites a year, would cost about $19 billion a year in chips alone. The full FCC-licensed constellation of up to a million satellites, half of which must be launched by 2038 under the licence granted last week, would imply about $2 trillion of chip commitments at that rate. Nvidia says Kyber Galaxy will be available to customers in 2027, and Musk expects the first SpaceX data centers to launch in the third quarter of next year.

The licence carries conditions SpaceX did not get waived. The FCC declined SpaceX's request to waive the usual requirement that satellites burn up in the atmosphere at end of life, so Starmind satellites will have to be deorbited and disposed of, and the Secure World Foundation has asked the FCC to require fuller safety and environmental analysis from orbital data center operators. On the ground, SpaceX is planning a terrestrial data center in Cameron County, Texas, where an environmental permit request filed last month says it will install specialised space-optimised GPUs to train an AI model capable of supporting the Starmind constellation, which would also let it burn in space-rated chips before launch. SpaceX has separately said it will build its own semiconductor fabrication plant with Tesla and Intel for future satellites, with no timetable given.
