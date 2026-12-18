---
title: "Fortinet FortiWeb flaw exploited to plant backdoor accounts"
date: 2026-12-17T07:10:30-05:00
last_updated: 2026-12-17T07:10:30-05:00
beats: ["technology"]
regions: ["global"]
status: "story"
lede: "A critical Fortinet FortiWeb flaw rated 9.8, CVE-2026-142383, is under active exploitation, with attackers planting administrator accounts that survive patching, and CISA has set a December 19 federal deadline."
why_it_matters: "Patching alone does not evict an attacker who has already planted an account, so every FortiWeb operator has to hunt for rogue administrators as well as upgrade."
featured: false
evidence_grade: "B"
sources:
  - title: "Hackers exploit critical FortiWeb flaw to plant admin backdoors that survive patching"
    publisher: "The Hacker News"
    url: "https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html"
    published: "2026-12-17"
  - title: "CISA Adds 22 Known Exploited Vulnerabilities to Catalog"
    publisher: "US CISA"
    url: "https://content.govdelivery.com/accounts/USDHSCISA/bulletins/436ab52"
    published: "2026-12-16"
tags: []
data_as_of: "Fortinet patches released the week before December 17, 2026; exploitation first seen by Lava Security on December 15, 2026; CISA catalog addition December 16, 2026."
---

A critical security flaw in Fortinet's FortiWeb web application firewall has come under active exploitation. The vulnerability, tracked as CVE-2026-142383 with a CVSS score of 9.8, is a path traversal flaw in the FortiWeb graphical interface that lets a remote unauthenticated attacker bypass authentication and execute requests as an administrator.

Patches were released last week. The flaw affects FortiWeb 8.0.2 through 8.0.5, 7.6.5 through 7.6.9, 7.4.10 through 7.4.13, and 7.2.12, with fixes in 8.0.6, 7.6.10, 7.4.14 and 7.2.13 or above.

Lava Security said it first saw exploitation against its honeypots on December 15, with attackers using the flaw to create backdoor administrator accounts. A day later, an intruder logged in with a planted account and, in under two hours on the researchers' account, stole the device configuration, recovered passwords stored in it and signed in to an internal application behind the firewall. One source address spent more than two and a half hours extracting the configuration.

CISA has added the flaw to its Known Exploited Vulnerabilities catalog, requiring federal civilian agencies to apply the fix by December 19, 2026. Updating closes the vulnerability but does not remove backdoor accounts already planted, so operators are also advised to take the management interface off the internet and rotate secrets where compromise indicators appear.
