---
title: "Exalate breach prompts four platforms to disable its apps"
date: 2026-12-20T07:02:11-05:00
last_updated: 2026-12-20T07:02:11-05:00
beats: ["technology"]
regions: ["global"]
status: "developing"
lede: "Exalate said an unauthorized party accessed part of its cloud hosting environment on December 16, and Atlassian, Salesforce and Zendesk have disabled its apps and revoked its tokens, halting synchronization across Jira Cloud, Salesforce, ServiceNow and Zendesk."
why_it_matters: "The incident is a connector breach rather than a flaw in any one platform: one integration vendor held credentials into four enterprise systems at once, so all four had to cut it off together."
featured: false
evidence_grade: "B"
sources:
  - title: "Security incident affecting Exalate Cloud"
    publisher: "Exalate"
    url: "https://status.exalate.com/incidents/l5vdzxzzg0pr"
    published: "2026-12-19"
  - title: "Security incident affecting Exalate Cloud, incident record"
    publisher: "Pingoru"
    url: "https://pingoru.io/providers/exalate/incidents/12541404"
    published: "2026-12-19"
tags: []
data_as_of: "Exalate status update of December 19, 2026, 12:15 CET, read in full; the database access window and node backup detail come from reporting on Exalate's customer notice and incident FAQ, read via search on December 20. Investigation ongoing; no confirmed restoration timeline. Developing item."
---

An unauthorized party gained access to part of the Exalate Cloud hosting environment on December 16, 2026, Exalate said in its incident update of December 19. The company identified the incident on December 17, closed the identified access routes and notified affected customers directly. Its investigation is ongoing.

As a precaution, Atlassian, Salesforce and Zendesk have temporarily disabled the Exalate apps on their platforms and revoked the related access tokens. Synchronization through Exalate is unavailable for Jira Cloud, including the Forge version of the app, Salesforce, ServiceNow and Zendesk. Scheduled maintenance runs through the weekend of December 19 to 20, during which synchronization is unavailable for all Exalate Cloud nodes, and the company said it does not yet have a confirmed restoration timeline.

Exalate told customers not to uninstall the app or package, since it cannot be reinstalled while disabled, and to keep reviewing audit logs from December 16 onward for any activity by the Exalate integration user they cannot account for. Indicators of compromise are available through its Trust Center under NDA.

Reporting on the company's customer notice put the database access window at roughly ten hours, from the evening of December 16 into the early hours of December 17, during which a full backup of one customer's node was created at the unauthorized party's instruction. Exalate said it has found no evidence that the backup was copied out of its environment, and no evidence that data in a node's database was modified or deleted. A light root-cause analysis is due December 21, with a deeper one on December 30.
