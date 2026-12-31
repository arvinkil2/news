---
title: "US names crypto algorithms for urgent quantum migration"
date: 2026-12-31T07:02:10-05:00
last_updated: 2026-12-31T07:02:10-05:00
beats: ["technology"]
regions: ["north-america"]
status: "story"
lede: "The US government on December 30 named the specific algorithms to move off first in post quantum migration, calling DSA, deprecated Diffie-Hellman groups and pairing based cryptography the most vulnerable and in need of immediate mitigation."
why_it_matters: "The follow up turns a general migration warning into a named work list, so vendors and operators holding long lived sensitive data now have an official priority order."
featured: false
evidence_grade: "B"
sources:
  - title: "USG Follow-Up Joint Statement on Post Quantum Cryptography"
    publisher: "US CISA"
    url: "https://www.cisa.gov/news-events/news/usg-follow-joint-statement-post-quantum-cryptography"
    published: "2026-12-30"
  - title: "CISA Adds Eight Known Exploited Vulnerabilities to Catalog"
    publisher: "US CISA"
    url: "https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog"
    published: "2026-12-30"
tags: []
data_as_of: "US government follow up statement published December 30, 2026, read in full; it follows the December 2, 2026 joint statement covered on this site that day."
---

The US government has published a follow up to its December 2 joint statement on post quantum cryptography, naming the specific algorithms that should be migrated first and raising the urgency of the call. The statement, published December 30, says the government's assessment has not changed: mathematical discoveries by US frontier labs have revealed findings that pose a risk to some traditional public key cryptography, and migration to post quantum standards should be treated with increased urgency and prioritisation.

Four algorithm families are named for accelerated migration: DSA, deprecated Diffie-Hellman groups including IKE groups 22, 23 and 24, elliptic curve pairing based cryptography, and cryptography based on prime field elliptic curves other than P-384 or P-521, which takes in widely used curves such as P-256 and Ed25519. Of these, the statement says DSA, the deprecated Diffie-Hellman groups and pairing based cryptography are the most vulnerable and should be mitigated immediately, through approved cryptography, compensating controls that eliminate exposure, or added layers of protection until updates can be completed.

Elliptic curve cryptography more broadly should be transitioned quickly in line with guidance from the NSA, NIST and CISA, the statement says. National security systems owners are directed to the Commercial National Security Algorithm suite, CNSA 2.0 where possible and CNSA 1.0 until 2.0 implementations are available. Prioritisation should weigh the value of the system, confidentiality risks to long term sensitive data, keys underpinning trust and authentication, and exposure to attack, with internet facing systems ahead of internal ones.

The statement anchors the push in Executive Order 14412, signed in June 2026, and in more than a decade of federal communications on post quantum migration. For technology vendors the practical effect is a dated, named priority list against which customers can now audit inventories of certificates, key exchange and signatures, rather than a general instruction to prepare.
