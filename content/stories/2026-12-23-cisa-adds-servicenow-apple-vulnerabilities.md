---
title: "CISA adds ServiceNow and Apple flaws to exploited list"
date: 2026-12-23T07:04:07-05:00
last_updated: 2026-12-23T07:04:07-05:00
beats: ["technology"]
regions: ["north-america"]
status: "story"
lede: "CISA added two actively exploited vulnerabilities to its Known Exploited Vulnerabilities catalog on December 22: a ServiceNow AI Platform unsafe reflection flaw and an Apple iOS and iPadOS SQL injection flaw."
why_it_matters: "Catalogue listing starts the federal remediation clock under Binding Operational Directive 26-04, and one of the two entries is in an AI platform product."
featured: false
evidence_grade: "B"
sources:
  - title: "CISA adds two known exploited vulnerabilities to catalog"
    publisher: "US CISA"
    url: "https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog"
    published: "2026-12-22"
tags: []
data_as_of: "CISA alert December 22, 2026, read in full in this run; the alert is the official record of the listings and is the single source for the two CVE identifiers, flagged here per the corroboration gate."
---

The Cybersecurity and Infrastructure Security Agency added two vulnerabilities to its Known Exploited Vulnerabilities catalog on December 22, 2026, in each case on evidence of active exploitation. The entries are CVE-2026-138442, a ServiceNow AI Platform unsafe reflection vulnerability, and CVE-2026-145459, an Apple iOS and iPadOS SQL injection vulnerability.

Catalogue listing is an operational act, not a warning. Under Binding Operational Directive 26-04, federal civilian agencies must prioritise rapid remediation of high risk catalogued vulnerabilities on publicly exposed assets that grant total control of the asset after exploitation, defer lower risk items, and check whether threat actors compromised the system before the patch was applied. CISA encourages every organisation, not only federal agencies, to run the same risk based prioritisation.

The ServiceNow entry deserves attention beyond its severity. Enterprise AI platforms sit inside the workflow and identity layers of large organisations, the same position that made last week's Ivanti compromise a credential harvesting event rather than a single product incident. An actively exploited flaw in that layer is a reason to inventory where the platform is exposed, not only to patch it.

CISA's alert names the vulnerabilities and the directive; it does not publish exploitation detail, affected version ranges or due dates in the text read for this story, and none is claimed here. Organisations running either product should take versions and deadlines from the catalog entries themselves.
