---
title: "South Korea's national AI datacenter breached via Nvidia driver"
date: 2026-12-08T01:20:29-05:00
last_updated: 2026-12-08T01:20:29-05:00
beats: ["technology"]
regions: ["asia-pacific"]
status: "developing"
developing: true
lede: "Attackers breached a hypervisor at the Gwangju facility designated as South Korea's national AI datacenter, which operator NHN Cloud attributes to Nvidia drivers that were known to be insecure and had not been updated, with data leaked but no personal information taken."
why_it_matters: "The facility is a sovereign resource meant for local companies to train models on Korean content, and a breach of its operator embarrasses a government that has grown intolerant of security incidents at national infrastructure."
featured: false
evidence_grade: "B"
sources:
  - title: "Korea's national AI datacenter cracked through an insecure Nvidia driver"
    publisher: "The Register"
    url: "https://www.theregister.com/security/2026/12/08/koreas-national-ai-datacenter-cracked-through-an-insecure-nvidia-driver/5315179"
    published: "2026-12-08"
tags: []
data_as_of: "The Register report of December 8, 2026, read in full, reporting NHN Cloud's own incident disclosure of December 7. Incident details and the leaked-data characterisation are the operator's; the attack date and scope are still being established by the company. Developing item."
update_bump: true
---

NHN Cloud, which operates the Gwangju datacenter cluster designated as South Korea's national AI datacenter, has disclosed that unknown attackers accessed its systems, installed malware and compromised a hypervisor, leaving customer virtual machines sending traffic to the open internet for unknown reasons. The company said data was leaked but no personal information was taken, that it believes the attack happened early on November 29, and that it is still establishing the details while informing affected customers.

The Register reports that the intrusion appears to have come through Nvidia drivers that were known to be insecure and had not been updated. NHN Cloud said it has deleted leaked credentials, powered off and isolated nodes used as attack relay points, and warned customers that traffic to two named IP addresses is a sign of compromise. Seoul outsourced operation of the facility, a sovereign resource for training models on local content, to NHN Cloud.
