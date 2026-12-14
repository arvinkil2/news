---
title: "Azure storage outage disrupts a dozen Microsoft cloud services"
date: 2026-12-13T19:29:42-05:00
last_updated: 2026-12-13T23:21:05-05:00
beats: ["technology"]
regions: ["global", "asia-pacific"]
status: "developing"
developing: true
lede: "India's largest airline, IndiGo, cancelled more than 250 flights scheduled for Monday after the Azure storage outage disrupted its systems, India's civil aviation ministry confirmed, as Microsoft said it had identified the cause and was restoring services."
why_it_matters: "The IndiGo cancellations are the first large, named operational casualty of the Azure failure: a storage-layer outage at one of the three hyperscale clouds grounded flights across India's biggest domestic network, and the wider effect on aviation is still unclear."
featured: false
evidence_grade: "C"
sources:
  - title: "Microsoft has broken its own cloud again – this time Azure storage, and a dozen downstream services"
    publisher: "The Register"
    url: "https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267"
    published: "2026-12-13"
  - title: "Azure status"
    publisher: "Microsoft"
    url: "https://azure.status.microsoft/en-us/status"
    published: "2026-12-13"
  - title: "India's largest airline cancels hundreds of flights amid global Microsoft outage"
    publisher: "CNBC"
    url: "https://www.cnbc.com/2026/12/14/india-indigo-flights-cancelled-microsoft-outage.html"
    published: "2026-12-13"
tags: []
data_as_of: "The Register report of December 13, 2026 (published 22:22 UTC), read in full, quoting Microsoft's Azure status page updates. Single-outlet reporting of Microsoft's own preliminary status statements; the cause and recovery estimate are Microsoft's early assessment and may change. Developing item. Update December 14, 2026: the IndiGo cancellation count of more than 250 Monday flights, the affected cities, the airline's refund and rebooking offer and the civil aviation ministry statement are from CNBC, published December 13, 2026 at 10:17 p.m. EST and read in full via the browser route in this run; TASS, in Russian, reported 281 IndiGo cancellations in the same window (headline only, not opened)."
update_bump: true
---

## Latest

IndiGo, India's largest airline, cancelled more than 250 flights scheduled for Monday after the Azure outage disrupted its systems, according to the carrier's website as reported by CNBC. The cancellations covered domestic routes including New Delhi, Mumbai, Bengaluru, Kolkata and Hyderabad. IndiGo said on X on Monday that its systems were back online and services were gradually stabilising, and offered affected passengers a full refund or free rebooking on the same route. India's Ministry of Civil Aviation confirmed on X that the Azure disruption had affected IndiGo's systems and said it was monitoring the situation around the clock and coordinating with the airline and airports. A Microsoft spokesperson told CNBC the company had identified the cause, contained its spread and was restoring services, that it was not a cyberattack and that customer data was not at risk of being lost; the wider effect on the aviation industry was still unclear.

Microsoft's Azure storage service failed on Sunday, taking down at least a dozen dependent services for some customers across multiple regions. Microsoft's status page said the issue began at approximately 17:30 UTC on December 13, when part of the Azure Storage infrastructure became unavailable, and by 22:00 UTC the affected services included Azure SQL Database, Cosmos DB, Key Vault, Virtual Machines, Web Apps, Azure Backup and Azure Container Registry, in all Azure locations other than China.

Microsoft attributed the failure to its RDAgent host software, which manages the servers behind Azure Storage: the component was terminating unexpectedly after signs of memory corruption, which the company linked to a recent software or configuration change. Microsoft said it had stopped deploying updates, that the rate of new server failures had stabilised, and that a validated recovery procedure was being automated across the affected infrastructure, but warned that full recovery for all customers would take at least three hours and that the estimate was preliminary. The company said its initial analysis found no evidence of a cybersecurity event.
