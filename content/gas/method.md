---
title: "EU Gas: Method and Data Notes"
date: "2026-12-09"
lede: "How the EU Gas figures are computed, where the data comes from, and what is missing."
data_as_of: "Gas day 2026-12-09. Storage: GIE AGSI+. Flows: ENTSOG Transparency Platform, to 2026-11-29. Weather: national meteorological services, banked."
---

<h2>Sources</h2>
<p>Storage: GIE AGSI+, daily stock, injection, withdrawal and
working gas volume by country, banked in full from the source.
Flows: ENTSOG Transparency Platform zone aggregates, physical flow
and nominations by neighbouring system and by class. Weather:
daily mean temperature from the national meteorological services
of the five hub countries, population-weighted to a national mean
and converted to heating degree days on the Eurostat formula: on
days with a mean temperature at or below 15 degrees, heating
degree days equal 18 minus the mean temperature; otherwise
zero.</p>
<p>United Kingdom storage: National Gas, the transmission
system operator, publishes daily stock, available capacity and
opening stock by site. GIE AGSI+ and ALSI carry no UK data after
2020 (their UK aggregate is the pre-Brexit series), so the UK hub
runs on National Gas. UK weather comes from GHCN-Daily stations
via NOAA, population-weighted on the same Eurostat formula.</p>
<p>LNG: GIE ALSI, daily inventory, send-out and maximum
inventory by country for the terminals in Belgium, Spain,
France, Greece, Croatia, Italy, Lithuania, the Netherlands,
Poland and Portugal. The ALSI inventory percent is inventory
against the maximum inventory the terminals report (the dtmi
figure in the source).</p>
<h2>The measures</h2>
<p>Fill is stock divided by working gas volume, as published by
AGSI+. Fill is always printed with stock and capacity in TWh.</p>
<p>United Kingdom fill is computed, because National Gas does
not publish a percentage: stock divided by stock plus available
capacity, which is the working gas volume on the catalogue
definition. The fill covers underground storage. LNG held at
the three import terminals is published separately and is not
in the fill. UK injection and withdrawal are National Gas
actuals; the actuals publish about two weeks late, so the most
recent days use ENTSOG zone flows to and from storage until
the actuals land, and the UK flow balance is computed from
that combined series. Entry to the UK through the
Interconnector and through BBL is not published in the GB
zone aggregates; those two legs are taken from the UK-IUK
zone and Netherlands zone aggregates, where ENTSOG publishes
them.</p>
<p>Flow balance is injection divided by withdrawal, seven-day
mean. Below 1, storage is draining.</p>
<p>Position against history: each market page also prints the
deviation of the latest fill from the five-year average for the
same calendar date, in percentage points, and the deviation of
the stock in TWh from the mean stock on that date across the
same five years. It also prints a standardized anomaly against
the ten-year distribution for the same date: the current fill
minus the ten-year mean, divided by the standard deviation of
the ten reference values, shown with the share of those years
at or below the current fill, stated as a percentile, and with
the ten-year range for the date. Where a year has no value on
the exact date, the nearest available day within three days is
used. The deviation prints only when at least four of the five
reference years are present, and the anomaly, percentile and
range only when at least eight of the ten are; otherwise the
page prints a dash. In the injection season, April 1 to
October 31, each market page also prints cumulative net
injections from April 1 to the latest gas day against the
five-year mean of the same span, in TWh.</p>
<p>Days of cover, plain: stock divided by the mean daily net
withdrawal for the rest of the season, where the mean is taken
over the same calendar span in the last five winters.</p>
<p>Days of cover, normalized: stock divided by the mean fitted
daily net withdrawal for the rest of the season at normal
weather. The fit is a per-hub regression of daily net withdrawal
on heating degree days over the banked heating seasons. Normal
weather is the climatological heating degree day path: for each
calendar day, the mean heating degree days across the last five
winters that have weather data, lightly smoothed.</p>
<p>Projected March 31 fill: the stock is walked forward from the
latest gas day to March 31. The plain walk subtracts the
five-winter average net withdrawal for each calendar day. The
normalized walk subtracts the fitted drain at normal weather.
Both are storage paths at stated drain rates: neither models a
supply response, a price response or imports beyond what the
drain history already contains. If the walk reaches zero, the
date is printed and the path stops.</p>
<p>The European Union normalized figures use a fit of the EU
aggregate drain on a storage-weighted heating degree day index
of the five hub countries. The five-hub normalized figures walk
the summed stock with the summed hub fitted drains.</p>
<p>Markets outside the five hubs, the European Union and the
United Kingdom carry plain figures only. No weather series is
banked for them, so no fit is made and no normalized figure is
published for them; their pages state this where the normalized
figures would otherwise appear.</p>
<h2>The projection revision chart</h2>
<p>Each point is the March 31 projection as computed on that
date. Past winters are shown on the plain method. This winter is
shown on the plain method up to 2026-11-24, and on the
weather-normalized method from that date, which is when the
normalized method went live on these pages.</p>
<h2>Flows</h2>
<p>Hub totals are the sum of the generic transmission rows and
the per-neighbour rows in the ENTSOG zone aggregates. The two
sets cover disjoint entry and exit points. Austria publishes
only per-neighbour rows. Entry is presented by source class and
exit by destination class, as published. The two are never
netted into a forced balance: in the zone aggregates, the
published entry and exit figures for the Netherlands and Germany
do not sum to a closed balance against storage and demand, so a
closed balance would invent precision the source does not
carry. The generic transmission entry row combines several
entry points; the hub pages name the points it combines, and it
is not split further.</p>
<h2>The map</h2>
<p>The overview map is geographic. Country outlines are from
Natural Earth (public domain). Pipeline lines are from
SciGRID_gas IGGINL (CC BY 4.0), a fixed 2020 network, drawn at
one constant weight: the lines show where pipelines run and
carry no quantities. Storage sites and LNG terminals are
points at the coordinates GIE publishes in the AGSI and ALSI
facility data banked by this site. Flow arrows are drawn only
between the six systems ENTSOG measures as zones (Germany,
Italy, the Netherlands, France, Austria and the United
Kingdom), from the same zone aggregates as the route tables;
where both systems publish the same crossing, the arrow
carries the mean of the two reports.</p>
<p>Each covered country is printed on the map with its name
and, under the name, its storage full percent for the latest
gas day, the same figure as the lead table, and is coloured
in five bands of that percent: under 40, 40 to 55, 55 to 70,
70 to 85, and 85 or more. The bands are stated in the legend
under the map. Greece and Lithuania have no underground
storage; their printed figures and colours show LNG in store,
percent of maximum inventory, and the label is marked LNG so
the figure is not read as storage.</p>
<p>Label priority on the map, highest first: country name,
facility name, corridor name, value. Country names, each with
its fill figure under the name, are the only permanent
labels. When space forces a drop, the lowest priority goes
first: a country label that cannot be placed without
overlapping another label is dropped whole, name and figure
together, and the country remains reachable from the Markets
list and the tables, which carry every figure the map
shows.</p>
<h2>What is not shown</h2>
<p>Cold-winter stress paths are computed in the background
analysis and are not displayed in this section. This section
shows the live supply picture and the normal-weather outlook.</p>
<h2>Named gaps</h2>
<p>Flow history: the ENTSOG backfill is still running. Recent
windows are complete; earlier seasons deepen as windows land,
and the pages rebuild from the banked files on every refresh,
so the history fills in without any change to the pages.</p>
<p>Weather, Austria: the banked Austrian series ends on
September 1, 2024, the publication boundary of its source
dataset. Austria has a fit on its earlier winters and
normalized figures, but no weather-expected line this winter.</p>
<p>Weather, Italy: the banked Italian series ends on August 24,
2025, a stall in its source feed. Italy has a fit on its earlier
winters and normalized figures, but no weather-expected line
this winter.</p>
<p>Storage history: the AGSI+ backfill is still running for some
hubs. Seasonal bands and revision history use the banked
windows and deepen as the backfill lands.</p>
<p>Weather, United Kingdom: the banked GHCN series for the UK
stations ends on September 29, 2026, about eight weeks behind
the other countries, a lag in the source feed. The UK has a fit
on its earlier winters and normalized figures, but no
weather-expected line for the current season beyond that
date.</p>
<p>United Kingdom history: the National Gas API offers a
five-year rolling history, so UK storage history starts in
November 2021. Site-level stocks are published for recent
periods only; the site table shows the latest day.</p>
<p>United Kingdom prices: no NBP price is shown anywhere in
this section. The benchmark is exchange-licensed and no free
source carries it.</p>
<h2>Updates</h2>
<p>One refresh command recomputes every measure from the newest
banked files, rebuilds these pages and republishes only what
changed. It runs hourly. The collectors pull at each source's
own cadence, so a refresh with no new banked data changes
nothing and publishes nothing.</p><h2>Coverage by market</h2><p>Every market this section follows, and what the banked data carries for it. The table is computed from the banked series on each refresh.</p><div class="gas-table-scroll"><table class="market-table bw-grid" data-tid="gas-coverage-method" data-def="[132, 170, 56, 56, 84, 120]" data-min="[92, 120, 48, 48, 68, 84]" data-fixed="[]">
<colgroup><col style="width:132px"><col style="width:170px"><col style="width:56px"><col style="width:56px"><col style="width:84px"><col style="width:120px"></colgroup>
<thead><tr><th>Market</th><th>Storage</th><th>LNG</th><th>Flows</th><th>Weather fit</th><th>Page</th></tr></thead>
<tbody><tr><td>European Union</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td>No page</td></tr><tr><td>Austria</td><td>Current, gas day 2026-12-09</td><td>No</td><td>Yes</td><td>Yes</td><td><a href="/gas/austria/">Austria page</a></td></tr><tr><td>Belgium</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/belgium/">Belgium page</a></td></tr><tr><td>Bulgaria</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/bulgaria/">Bulgaria page</a></td></tr><tr><td>Czechia</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/czechia/">Czechia page</a></td></tr><tr><td>Germany</td><td>Current, gas day 2026-12-09</td><td>No</td><td>Yes</td><td>Yes</td><td><a href="/gas/germany/">Germany page</a></td></tr><tr><td>Denmark</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/denmark/">Denmark page</a></td></tr><tr><td>Spain</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/spain/">Spain page</a></td></tr><tr><td>France</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>Yes</td><td>Yes</td><td><a href="/gas/france/">France page</a></td></tr><tr><td>United Kingdom</td><td>Current, gas day 2026-12-10</td><td>Yes</td><td>Yes</td><td>Yes</td><td><a href="/gas/united-kingdom/">United Kingdom page</a></td></tr><tr><td>Greece</td><td>None in the banked data</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/greece/">Greece page</a></td></tr><tr><td>Croatia</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/croatia/">Croatia page</a></td></tr><tr><td>Hungary</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/hungary/">Hungary page</a></td></tr><tr><td>Ireland</td><td>None in the banked data</td><td>No</td><td>No</td><td>No</td><td>No page</td></tr><tr><td>Italy</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>Yes</td><td>Yes</td><td><a href="/gas/italy/">Italy page</a></td></tr><tr><td>Lithuania</td><td>None in the banked data</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/lithuania/">Lithuania page</a></td></tr><tr><td>Latvia</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/latvia/">Latvia page</a></td></tr><tr><td>Netherlands</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>Yes</td><td>Yes</td><td><a href="/gas/netherlands/">Netherlands page</a></td></tr><tr><td>Poland</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/poland/">Poland page</a></td></tr><tr><td>Portugal</td><td>Current, gas day 2026-12-09</td><td>Yes</td><td>No</td><td>No</td><td><a href="/gas/portugal/">Portugal page</a></td></tr><tr><td>Romania</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/romania/">Romania page</a></td></tr><tr><td>Sweden</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/sweden/">Sweden page</a></td></tr><tr><td>Slovakia</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/slovakia/">Slovakia page</a></td></tr><tr><td>Ukraine</td><td>Current, gas day 2026-12-09</td><td>No</td><td>No</td><td>No</td><td><a href="/gas/ukraine/">Ukraine page</a></td></tr></tbody></table></div> <button type="button" class="bw-reset" data-reset-for="gas-coverage-method">Reset layout</button><p>Greece and Lithuania are LNG-only markets: neither has underground gas storage in the banked AGSI data, so neither has a fill, a days of cover figure or a March 31 storage projection. Both are tracked through their LNG terminals in the ALSI data.</p><p>Ireland has no underground storage and no LNG terminal in the banked data, so it has no page. It appears as a neighbouring system in the United Kingdom flow tables, through the interconnectors to Ireland and Northern Ireland.</p><p>Flows are collected for the five hub zones and the United Kingdom only, so the other markets have no route tables, no weekly flow charts and no nominations chart. Their pages carry storage, and LNG where the market has terminals.</p><p>Weather fits exist for the five hubs, the European Union and the United Kingdom only. Every other market carries plain figures, and its page says so where the normalized figures would otherwise appear.</p>