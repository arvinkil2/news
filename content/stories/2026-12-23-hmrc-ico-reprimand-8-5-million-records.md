---
title: "UK regulator reprimands HMRC over 8.5 million records"
date: 2026-12-23T07:04:07-05:00
last_updated: 2026-12-23T07:04:07-05:00
beats: ["technology"]
regions: ["europe"]
status: "story"
lede: "The Information Commissioner's Office reprimanded HMRC on December 18 after an attacker stole contact data on 8,500,001 people through an Oracle WebLogic flaw patched in October 2017."
why_it_matters: "The case is the clearest official record yet that deferred patching on legacy estates, not novel attack technique, is what produces eight figure record losses."
featured: false
evidence_grade: "B"
sources:
  - title: "UK tax collector gambled on delaying 6-year-old patch and lost 8.5M customer records"
    publisher: "The Register"
    url: "https://www.theregister.com/public-sector/2026/12/22/uk-tax-collector-gambled-on-delaying-6-year-old-patch-and-lost-85m-customer-records/5317960"
    published: "2026-12-22"
  - title: "UK regulator reprimands HMRC over unpatched flaw that led to theft of 8.5 million records"
    publisher: "SecurityWeek via SecurityReview"
    url: "https://securityreview.com/news/uk-regulator-reprimands-hmrc-over-unpatched-flaw-that-led-to-theft-of-8-5"
    published: "2026-12-22"
tags: []
data_as_of: "ICO reprimand published December 18, 2026 concerning a September to October 2023 intrusion; figures are the regulator's as reported by The Register and SecurityWeek in this run. HMRC accepts the findings in full."
---

The UK Information Commissioner's Office has reprimanded HM Revenue and Customs over a 2023 intrusion in which an attacker stole call centre contact data relating to 8,500,001 people. The reprimand, published on December 18, 2026, found that HMRC breached UK data protection law from May 2018 to December 2024 and imposed no fine.

The route in was old. The attacker exploited CVE-2017-10271, a remote code execution flaw in Oracle WebLogic Server with a severity score of 7.5, for which Oracle released a patch on October 19, 2017. A third party told HMRC in March 2023 that its server was vulnerable. HMRC assessed the risk as acceptable because it planned to migrate away from the legacy data centre, a migration that then slipped. The attacker entered on September 1, 2023, more than five months after the warning, and took data on several occasions through October 25, 2023; HMRC did not detect the intrusion itself and was alerted by the National Cyber Security Centre in January 2024. Patching began in February 2024 and was not completed until December 2024.

HMRC's own patch policy, adopted in January 2023, required high risk vulnerabilities to be fixed within 30 days, and the government's Cyber Essentials scheme allows 14. The stolen data was mostly names, addresses and the dates and times customers contacted HMRC; for one individual it also included date of birth, sex, telephone numbers and National Insurance number. The attacker also tried a second unpatched flaw, CVE-2020-2555, to move further into HMRC's systems, and failed.

None of the 8.5 million people was individually notified, and the ICO agreed notification was not required under UK GDPR, citing the low sensitivity of most of the data and no evidence of harm. It also cited HMRC's technical debt struggles in deciding against a fine. HMRC said it accepts the findings in full, that no tax accounts were accessed, and that it found no evidence of fraud or financial loss linked to the intrusion; it expects to close its remaining legacy data centres by the end of 2028.

Read beside this week's Ivanti and CISA items, the pattern is consistent: the losses came from known flaws, deferred fixes and estates scheduled for retirement. The reprimand is a regulator saying, in writing, that a migration plan is not a compensating control.
