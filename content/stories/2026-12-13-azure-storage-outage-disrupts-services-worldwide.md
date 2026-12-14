---
title: "Azure storage outage disrupts a dozen Microsoft cloud services"
date: 2026-12-13T19:29:42-05:00
last_updated: 2026-12-13T19:29:42-05:00
beats: ["technology"]
regions: ["global"]
status: "developing"
developing: true
lede: "A failure in Microsoft's Azure Storage infrastructure that began around 17:30 UTC on Sunday left at least a dozen Azure services inaccessible across multiple regions, and Microsoft said full recovery would take at least three more hours."
why_it_matters: "Azure is one of the three hyperscale clouds that corporate and government systems run on, so a storage-layer failure that cascades into databases, virtual machines and web apps is a live operational risk for customers worldwide until recovery completes."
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
tags: []
data_as_of: "The Register report of December 13, 2026 (published 22:22 UTC), read in full, quoting Microsoft's Azure status page updates. Single-outlet reporting of Microsoft's own preliminary status statements; the cause and recovery estimate are Microsoft's early assessment and may change. Developing item."
update_bump: true
---

Microsoft's Azure storage service failed on Sunday, taking down at least a dozen dependent services for some customers across multiple regions. Microsoft's status page said the issue began at approximately 17:30 UTC on December 13, when part of the Azure Storage infrastructure became unavailable, and by 22:00 UTC the affected services included Azure SQL Database, Cosmos DB, Key Vault, Virtual Machines, Web Apps, Azure Backup and Azure Container Registry, in all Azure locations other than China.

Microsoft attributed the failure to its RDAgent host software, which manages the servers behind Azure Storage: the component was terminating unexpectedly after signs of memory corruption, which the company linked to a recent software or configuration change. Microsoft said it had stopped deploying updates, that the rate of new server failures had stabilised, and that a validated recovery procedure was being automated across the affected infrastructure, but warned that full recovery for all customers would take at least three hours and that the estimate was preliminary. The company said its initial analysis found no evidence of a cybersecurity event.
