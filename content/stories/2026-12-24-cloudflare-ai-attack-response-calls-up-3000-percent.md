---
title: "Cloudflare says AI attack response calls are up 3,000 percent"
date: 2026-12-24T07:04:11-05:00
last_updated: 2026-12-24T07:04:11-05:00
beats: ["technology"]
regions: ["global"]
status: "story"
lede: "Cloudflare says calls to its REACT incident response unit have risen 3,000 percent since December 1, as attackers hand break-ins to AI agents that hunt for unprotected test sites."
why_it_matters: "The figure is Cloudflare's own and comes with no published baseline, but the pattern it describes, agents working through forgotten staging sites and stolen credentials, is now the working assumption for defenders."
featured: true
evidence_grade: "B"
sources:
  - title: "Lessons from the front lines: Defending against AI-powered cyber attacks"
    publisher: "Cloudflare"
    url: "https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/"
    published: "2026-12-22"
  - title: "Cloudflare reports 3,000% jump in cyberattack response calls in December as AI hacking takes off"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/12/23/cloudflare-reports-3000-jump-in-cyberattack-response-calls-in-december-as-ai-hacking-takes-off/"
    published: "2026-12-23"
tags: []
data_as_of: "Cloudflare blog post December 22, 2026; the 3,000 percent figure is Cloudflare's own measurement of calls to its unit since December 1, with no baseline count published"
---

Cloudflare says its incident responders have been overwhelmed since the start of December. In a blog post published December 22, the company said its REACT Incident Response Unit has seen a 3,000 percent increase in incident response calls since December 1, and that multiple threat actors, including nation-state groups working against government targets, are now using what it calls agentic offensive frameworks to run attacks.

The post describes the method rather than naming victims. In one anonymised case it walks through, an agent spent three and a half hours failing at the protected front door, then found public pull-request preview addresses numbered in sequence: of about 3,000 guessed addresses, 800 answered, exposing more than 4,200 compressed test reports, about 200 megabytes, and internal documentation. The attacker then reached the same backend through an unprotected default platform address and scraped 141 user sessions without authentication. In a second case, a single read-only token exfiltrated more than 28 gigabytes of data in roughly 10 hours.

Cloudflare's argument is that the weak point has moved. Attackers are aiming at staging, development, test and quality assurance environments that lack production monitoring and access controls, feeding on bulk-stolen credentials, and using routine error messages as a guide: in one password-update attack, an agent working through 35 rotating Tor addresses refined its request over 22 minutes until the backend accepted it. The company says web application attacks are shifting from SQL injection toward business logic flaws, and it is putting its Autonomous WAF into closed beta for enterprise customers.

The headline number needs its caveat. The 3,000 percent is Cloudflare's own count of calls to its own unit; the company published no starting figure and does not say how many customers use the service, and it did not immediately provide more detailed data when TechCrunch asked. A surge in calls is evidence of a surge in demand for help, which is not quite the same as a measured surge in attacks.
