---
title: "Mistral tells Vibe users intruder reached November sandboxes"
date: 2026-12-30T07:03:50-05:00
last_updated: 2026-12-30T07:03:50-05:00
beats: ["technology"]
regions: ["europe", "global"]
status: "story"
lede: "Mistral told affected customers on December 24 that an unidentified third party accessed a limited number of Vibe sandboxes created on November 3 and 4, and that it cannot confirm what data was present or copied."
why_it_matters: "The 50 day gap between the affected sandboxes and the customer warning is the governance issue, because those workspaces could hold source code and stored secrets that remain valid until rotated."
featured: false
evidence_grade: "B"
sources:
  - title: "Mistral Vibe sandbox breach: what to replace"
    publisher: "VibeIncidents"
    url: "https://vibeincidents.com/incidents/mistral-vibe-sandbox-breach-2026-11/"
    published: "2026-12-29"
  - title: "Contained in Hours. Told in Seven Weeks."
    publisher: "The White Report"
    url: "https://thewhitereport.com/f/contained-in-hours-told-in-seven-weeks/"
    published: "2026-12-28"
tags: []
data_as_of: "Mistral customer email of December 24, 2026 and statement to AFP of December 27, 2026, as reported December 27 to 29. Mistral had published no advisory on its own security page as of December 29."
---

Mistral has confirmed that an unidentified third party accessed a limited number of Vibe sandboxes, the temporary cloud workspaces behind its Vibe Code and Vibe Work products. In an email to affected customers on December 24, the company said only sandboxes created on November 3 and 4, 2026 and active during the attack could be reached, and that sandboxes created before or after were not affected.

Mistral said it cannot confirm precisely which data was present in each sandbox or what was actually copied. Depending on use, a sandbox could hold source code from GitHub repositories, files uploaded to Vibe, the content and history of sessions, and passwords, keys or other secrets stored there. The company advised affected users to revoke or replace every secret that may have been in an affected sandbox and to review accounts for suspicious activity.

The company told AFP on December 27 that the access was contained within hours, that stolen credentials of its own systems were revoked, and that all affected sandboxes were decommissioned. The first customer emails went out 50 days after November 4. Mistral has not publicly stated how many customers or sandboxes were affected, how the intruder got in, or when it detected the intrusion, and reporting found no entry for the incident on its public security advisories page as of December 29.
