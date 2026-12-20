---
title: "Hundreds of Artex AI hacking tools found exposed online"
date: 2026-11-08T07:12:58-05:00
last_updated: 2026-12-20T07:43:39-05:00
beats: ["technology"]
regions: ["global", "asia-pacific"]
status: "story"
lede: "CrowdStrike responded to 457 AI assisted cyberattacks in November, up from five in July, with the open source Artex tool linked to many of them, the Wall Street Journal reported on Sunday."
why_it_matters: "Artex has moved from a novel penetration testing tool to a driver of attack volume against banks and insurers, forcing firms including JPMorgan Chase to divert technology work into defence."
featured: false
evidence_grade: "B"
sources:
  - title: "Hundreds of Artex AI hacking tools found publicly exposed to the web"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/11/06/hundreds-of-artex-ai-hacking-tools-found-publicly-exposed-to-the-web/"
    published: "2026-11-06"
  - title: "Chinese AI hacking tool fuels surge in attacks on global banks"
    publisher: "Wall Street Journal, via Investing.com"
    url: "https://www.investing.com/news/stock-market-news/chinese-ai-hacking-tool-fuels-surge-in-attacks-on-global-banks--wsj-5096982"
    published: "2026-12-20"
tags: []
data_as_of: "Latest update from Wall Street Journal reporting of December 20, 2026, read in full via Investing.com; the December figures are single sourced to the Journal's reporting and have not been independently corroborated. Earlier material from Censys scan findings published November 6, 2026."
update_bump: true
---

## Latest

The Wall Street Journal reported on Sunday that Artex, the open source AI security testing tool created by a researcher at Chinese firm ThreatBook and released in July, has been widely adopted by criminal hacking groups since its release. CrowdStrike responded to 457 AI assisted cyberattacks in November, compared with five in July, and those November cases were nearly half of all intrusions it handled that month. Investigators have linked Artex to the theft of personal information for 68,000 people from South Korean banks and to suspected use against vendors associated with JPMorgan Chase, Bank of America, Citigroup, Visa and Mastercard; JPMorgan has paused several technology projects to prioritise cybersecurity defence, and insurer Allstate took customer service, agent support and some sales systems offline in November after an Artex related incident. Artex was removed from GitHub in October after its developers learned of the misuse, though copies remain available, and ThreatBook maintains the tool has legitimate defensive uses.

Cybersecurity firm Censys says it identified more than 800 distinct deployments of Artex, an open source autonomous penetration testing tool, that were accessible from the web without a password. Artex is a Chinese made system of AI agents that Microsoft has described as able to conduct cyberattacks from reconnaissance through data exfiltration with little human interaction. It has been publicly available since July and is used both by authorised testers and by attackers who cannot access the guarded cybersecurity models of Anthropic or OpenAI.

Censys principal security researcher Silas Cutler said not every exposed instance is operated maliciously and many belong to authorised testers, but the software does not need to be reachable from the internet, and the exposed systems also reveal attack tooling, including implants used to maintain persistent access to victim networks. In at least one case the exposure ran the other way: CrowdStrike attributed attacks on the Korean finance industry in September in part to an Artex instance whose operator had left an open directory, and Censys says that instance had been publicly exposed for months and appeared to contain attack data extending well beyond South Korean banks, including payment and gaming companies.

Artex has also been linked to the October attack on IT support company ConnectWise, in which Microsoft said Chinese linked hackers used the tool to break into customers' cloud environments and steal data at a speed that left defenders little time to detect and respond. Many of the attacks linked to the tool exploited simple weaknesses, including weak or known passwords and missing multi-factor authentication.

Artex has since announced it will go closed source, limiting further releases to paid customers, but dozens of copies of its code remain available on code sharing sites and usable in active attacks. The finding is a useful corrective to the framing of AI hacking tools as a one directional threat: the operators deploying them are making the same basic configuration errors as the organisations they target.
