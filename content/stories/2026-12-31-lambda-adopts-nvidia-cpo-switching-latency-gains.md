---
title: "Lambda adopts Nvidia optical switching, reports latency gains"
date: 2026-12-31T07:02:10-05:00
last_updated: 2026-12-31T07:02:10-05:00
beats: ["technology"]
regions: ["north-america"]
status: "story"
lede: "Lambda has been fielding Nvidia Quantum-X co-packaged optical switches in its data centres this year and measured latency reductions of 3.8 percent at small scale rising to 10.1 percent in larger clusters, The Register reported."
why_it_matters: "Co-packaged optics move a real share of a data centre power budget from networking back to GPUs, so early production evidence from a GPU cloud is a durability signal for the AI buildout rather than a product announcement."
featured: false
evidence_grade: "C"
sources:
  - title: "Less power, less complexity, less latency: Lambda sings praise for CPO switching"
    publisher: "The Register"
    url: "https://www.theregister.com/networks/2026/12/30/less-power-less-complexity-less-latency-lambda-sings-praise-for-cpo-switching/5318365"
    published: "2026-12-30"
tags: []
data_as_of: "The Register report published December 30, 2026, read in full; single sourced to Register interviews with Lambda and Nvidia executives, so evidence grade is capped at C. Power efficiency figure is Nvidia's claim as reported."
---

Lambda, one of the original GPU rental clouds, has been fielding Nvidia's Quantum-X co-packaged optical switches in its data centres this year, The Register reported on December 30, making it one of the first major neoclouds in production with the technology. Co-packaged optics move the optical transceivers from pluggable modules on the switch faceplate onto the switch ASIC package itself.

The power case is the headline. A single 800 Gbps pluggable can consume as much as 30 watts, which on a 115.2 Tbps switch works out to about 4.3 kilowatts for the pluggables alone; Nvidia claims co-packaged optical switching is up to 3.5 times more power efficient than a comparably specified pluggable switch. Lambda's head of product engineering, Dave Ward, said deployment also proved simpler, with fewer components to install, and that early testing showed a benefit the company had not expected: latency fell 3.8 percent at small scale and 10.1 percent in larger clusters.

The trade off is failure radius. A failed pluggable loses one port and can be swapped; a failed optical engine in a co-packaged switch can take out dozens of ports. Ward said that in practice any failure during a training run is disruptive either way, and that the reliability record so far is good but unproven over years. The switches can also run in hybrid mode alongside pluggable switches, which lets Lambda deploy them selectively. Broadcom has developed comparable co-packaged optical switch ASICs, commercialised by companies including Celestica, so the approach is not exclusive to Nvidia.
