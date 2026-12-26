---
title: "Also notable: technology"
date: 2026-12-26T07:19:07-05:00
last_updated: 2026-12-26T07:19:07-05:00
beats: ["technology"]
regions: ["global"]
status: "story"
lede: "The open source inference project llama.cpp shipped ten releases in three days, from b13706 on December 24 to b13721 on December 26, including an OpenCL pooling change in b13712."
why_it_matters: "Release cadence at that pace is a working indicator of how fast local model inference tooling is still moving, even over the Christmas period."
featured: false
evidence_grade: "B"
sources:
  - title: "llama.cpp releases"
    publisher: "GitHub"
    url: "https://github.com/ggml-org/llama.cpp/releases/tag/b13721"
    published: "2026-12-26"
tags: []
data_as_of: "GitHub release records for llama.cpp, December 24 to 26, 2026, from the project's own repository, which is the primary source for its releases. Technology coverage was otherwise dominated by items already published on December 25."
---

The llama.cpp project, the widely used open source tool for running large language models on local hardware, published releases b13706 through b13721 between December 24 and December 26, ten numbered builds in three days. One of the few builds with a descriptive title, b13712, changed OpenCL handling to use subgroups for 128 wide max pooling.

PyTorch's automated trunk and continuous integration release tags also continued through December 25. Neither project published a headline feature announcement with the builds; the items are recorded here as a cadence signal for open source AI infrastructure rather than as product news.
