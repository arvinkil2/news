---
title: "VMware vCenter flaw exploited in AI assisted attack"
date: 2026-12-17T07:10:30-05:00
last_updated: 2026-12-17T07:10:30-05:00
beats: ["technology"]
regions: ["asia-pacific", "global"]
status: "story"
lede: "An attacker exploited the critical VMware vCenter flaw CVE-2026-123903, rated 9.8, five days after disclosure, dumping more than 1,500 directory entries in 69 seconds, and CISA set a December 18 patch deadline."
why_it_matters: "The case is documented evidence of how fast a public proof of concept now becomes a working intrusion, and the stolen SAML signing key means patching alone may not close the door."
featured: false
evidence_grade: "B"
sources:
  - title: "Critical VMware vCenter flaw exploited in AI-assisted attack"
    publisher: "SecurityWeek"
    url: "https://www.securityweek.com/critical-vmware-vcenter-flaw-exploited-in-ai-assisted-attack/"
    published: "2026-12-16"
  - title: "VMware vCenter CVE-2026-123903: unauthenticated auth bypass led to Golden SAML, added to CISA KEV"
    publisher: "InfraFort"
    url: "https://infrafort.tech/articles/vmware-vcenter-cve-2026-123903-auth-bypass-golden-saml-cisa-kev/"
    published: "2026-12-16"
tags: []
data_as_of: "Broadcom advisory November 24, 2026; attack November 29, 2026 against an appliance in Japan; CISA catalog addition December 15, 2026 with a December 18, 2026 federal deadline."
---

A threat actor exploited a critical VMware vCenter vulnerability in an AI assisted attack five days after public disclosure. The flaw, CVE-2026-123903 with a CVSS score of 9.8, is an authentication bypass in the VMware Directory Service that backs vCenter single sign on.

Broadcom patched the bug on November 24 in vCenter versions 9.1.2, 9.0.2.0300 and 8.0 U3m. A proof of concept was published immediately after disclosure. On November 29, according to Hive Pro, an unattributed actor cloned it on a rented server, stripped out its safety checks and rollback, and used it against an unpatched, internet facing vCenter appliance in Japan.

The exploit claims an administrator identity in a failed LDAP bind that the server rejects without clearing the identity, so later requests on the same session run with administrator privileges. The actor created a user named Service Monitor in the built in Administrators group, giving persistent access that survives patching. Within 69 seconds, Hive Pro says, the actor dumped the entire single sign on directory, more than 1,500 entries covering users, groups, service principals, access control lists, certificates and licence keys, and extracted the Kerberos master key and the SAML token signing private key, which could allow forged tokens for any vCenter user, though no forgery was observed. Password verifiers for 28 accounts were also harvested.

CISA added the flaw to its Known Exploited Vulnerabilities catalog on December 15, urging federal civilian agencies to patch by December 18 and perform forensic triage. It is the second critical authentication bypass in the same directory service patched in November.
