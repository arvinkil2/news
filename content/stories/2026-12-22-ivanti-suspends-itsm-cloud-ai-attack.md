---
title: "Ivanti suspends its ITSM cloud after AI driven credential attack"
date: 2026-12-22T07:05:33-05:00
last_updated: 2026-12-22T07:05:33-05:00
beats: ["technology"]
regions: ["north-america", "global"]
status: "developing"
lede: "Ivanti has suspended every cloud environment of its IT service management platform after attackers used AI tooling to reach a database of customer integration credentials, some of which were then used inside customers' Microsoft environments."
why_it_matters: "The platform sits inside corporate helpdesks and holds the keys to customer mail and directory systems, so one vendor compromise forces credential rotation across thousands of enterprises at once, with no restoration date given."
featured: true
evidence_grade: "B"
sources:
  - title: "Ivanti IT Service Management Security Incident"
    publisher: "Ivanti"
    url: "https://hub.ivanti.com/s/article/Ivanti-IT-Service-Management-Security-Incident"
    published: "2026-12-21"
  - title: "Ivanti down and out: Pulls IT service management cloud offline after AI-powered attack"
    publisher: "The Register"
    url: "https://www.theregister.com/security/2026/12/22/ivanti-down-and-out-pulls-it-service-management-cloud-offline-after-ai-powered-attack/5318108"
    published: "2026-12-22"
  - title: "Ivanti shuts down ITSM cloud services after AI-driven cyberattack"
    publisher: "BleepingComputer"
    url: "https://www.bleepingcomputer.com/news/security/ivanti-suspends-itsm-cloud-environments-after-ai-powered-cyberattack/"
    published: "2026-12-21"
tags: []
data_as_of: "Incident first detected December 17, 2026; all ITSM cloud environments suspended December 21, 2026; Ivanti advisory and reporting read December 22, 2026. Event Registry returned no corroborating articles for this item; corroboration came from Ivanti's own advisory plus BleepingComputer, The Register, The Hacker News and SecurityWeek, and from Microsoft's Storm-3429 tracking as reported by those outlets."
---

Ivanti has suspended all cloud environments of its IT service management platform to contain an attack it first detected on December 17. Suspicious activity began in one hosting region, and on December 20 the company saw suspicious logins in additional environments, initially originating from Hong Kong, mainland China and Singapore. It then took the whole ITSM cloud offline and, as of Tuesday morning, had given no estimated time for restoration.

The company says the attack was automated and driven by AI tooling, including at least a framework called ARTEX, and that it abused legitimate product functionality rather than a zero day vulnerability, though the investigation continues. During containment Ivanti had already stopped VPN, BIDS and anonymous user services, and it says the nature of the attack ruled out switching customers to its disaster recovery infrastructure.

The exposure that matters is credentials. The attackers accessed a database containing credentials customers had entrusted to the platform for its integrations with their own systems, and Ivanti says it has received reports that harvested credentials were used in a limited number of customer environments. It advises customers to rotate some 30 types of credentials and secrets across mail, directory, business and infrastructure connectors, and to block a published list of suspect IP addresses, including Tencent based addresses it says will never be valid callers from its solutions.

Microsoft is tracking the follow on campaign as Storm-3429. Since December 19, Microsoft says, the attackers have used compromised application credentials against Ivanti related service principals in customers' Microsoft Entra ID tenants, accessing Microsoft Graph to conduct reconnaissance, search mailboxes and establish persistent access. Microsoft assesses that an agentic offensive framework automated the activity. Ivanti says it is aware of only a handful of customers whose data may have been affected and has contacted them directly.

For customers, the practical position is a suspended service desk platform, an urgent rotation list, and no date for service to return. For the sector, the incident is the clearest case yet of an AI automated intrusion moving from a vendor's cloud into customer identity systems through stored integration credentials, the same connector pattern behind last week's Exalate breach.
