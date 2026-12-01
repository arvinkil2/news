/* EU Gas overview geographic map (Apache ECharts, canvas
   renderer). Progressive enhancement: the container holds a
   text fallback; this script replaces it with the map built
   from the three JSON blocks on the same page (country
   outlines, pipeline lines, and the data payload).

   Form, per the 2026-12-01 design study as amended the same
   day: country polygons are the click targets and carry a
   permanent two-line label, the country name and under it the
   storage full percent for the latest gas day (the LNG in
   store percent, marked LNG, for Greece and Lithuania, which
   have no storage), with a white halo. Covered countries are
   coloured in the five stepped bands of the payload's band
   list, the same bands the legend under the map states; the
   scale is data, not decoration. Pipeline lines from
   SciGRID_gas
   are drawn at one constant hairline weight and carry no
   quantities. Storage sites are squares and LNG terminals
   triangles at their banked GIE coordinates, distinguished by
   shape, never by colour alone. Flow arrows run only between
   the six ENTSOG zone countries, width on a square root scale
   (width in px = 1 + 9 * sqrt(value / largest arrow)), each
   labelled with its value.

   Labels: country labels use the ECharts label layout with
   overlap hiding on, applied in the priority order of the
   payload data array (largest markets first), so where two
   labels collide the smaller market's label is the one
   dropped, name and figure together, as the caption and the
   method page state. Arrow labels use the same hiding; a
   hidden arrow value remains in the tooltip and in the route
   tables.

   The canvas renderer is used, unlike the SVG charts on the
   hub pages, because the pipeline layer carries over two
   thousand line segments; clicks and tooltips are unaffected.
   The map is an addition to the tables: the Markets list
   above it links every country page, so no figure or page is
   reachable only through the map. */
(function () {
  "use strict";
  var box = document.querySelector(".gas-geo-map");
  if (!box || typeof echarts === "undefined") return;

  function parse(cls) {
    var el = document.querySelector(cls);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }
  var countries = parse(".gas-geo-countries");
  var pipelines = parse(".gas-geo-pipelines");
  var D = parse(".gas-geo-data");
  if (!countries || !D || !D.meta) return;

  var INK = "#3f4750", GREY = "#8a8378", EDGE = "#9a958a",
      PAPER = "#ffffff", BAND = "#e8e2d0", FAINT = "#f3efe3",
      SANS = "\"Inter\", -apple-system, BlinkMacSystemFont, " +
             "\"Segoe UI\", Helvetica, Arial, sans-serif";

  echarts.registerMap("gasEurope", countries);

  /* Priority order for label survival: the order the study
     lists the markets, largest storage first, then the rest. */
  var PRIORITY = ["DE", "IT", "FR", "ES", "PL", "UA", "GB",
                  "NL", "AT", "RO", "HU", "SE", "CZ", "BG",
                  "HR", "PT", "DK", "SK", "BE", "LV", "GR",
                  "LT", "IE"];
  function rank(code) {
    var i = PRIORITY.indexOf(code);
    return i < 0 ? 99 : i;
  }

  function bandColor(v) {
    if (v == null || !D.bands) return PAPER;
    for (var i = 0; i < D.bands.length; i++) {
      var b = D.bands[i];
      if (v >= b.min && (b.max == null || v < b.max)) {
        return b.color;
      }
    }
    return PAPER;
  }

  var byName = {};
  var mapData = countries.features.map(function (f) {
    var p = f.properties || {};
    var meta = D.meta[p.iso2] || null;
    var covered = !!(meta && meta.path);
    var fillText = null;
    if (covered && meta.fill != null) {
      fillText = meta.fill.toFixed(1) + "%" +
        (meta.kind === "lng" ? " LNG" : "");
    }
    var d = {
      name: p.name, value: meta ? meta.fill : null,
      code: p.iso2, covered: covered, fillText: fillText,
      itemStyle: covered
        ? { areaColor: bandColor(meta ? meta.fill : null),
            borderColor: INK, borderWidth: 1 }
        : { areaColor: FAINT, borderColor: GREY,
            borderWidth: 0.5 },
      label: { show: covered },
      emphasis: {
        label: { show: covered },
        itemStyle: covered
          ? { areaColor: BAND, borderColor: INK, borderWidth: 1.8 }
          : { areaColor: FAINT }
      },
      cursor: covered ? "pointer" : "default"
    };
    byName[p.name] = { meta: meta, code: p.iso2 };
    return d;
  });
  mapData.sort(function (a, b) {
    return rank(a.code) - rank(b.code);
  });

  function fmt(v) {
    return Math.round(v).toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function width(v) {
    if (!D.max_arrow) return 1;
    return 1 + 9 * Math.sqrt(v / D.max_arrow);
  }

  var pipeData = (pipelines ? pipelines.features : []).map(
    function (f) { return { coords: f.geometry.coordinates }; });

  var arrowData = (D.arrows || []).map(function (a) {
    return {
      coords: a.coords, value: a.value,
      from_name: a.from_name, to_name: a.to_name,
      lineStyle: { width: width(a.value) }
    };
  });

  function pts(kind, symbol, size) {
    return (D.facilities || []).filter(function (f) {
      return f.kind === kind;
    }).map(function (f) {
      return { name: f.name, value: [f.lon, f.lat],
               kind: kind, country: f.country };
    });
  }

  /* Two-line country label: name in the name style, the fill
     figure under it in the value style. One label object, so
     the overlap layout drops name and figure together. */
  var countryLabel = {
    show: true, color: INK, fontFamily: SANS,
    textBorderColor: "#ffffff", textBorderWidth: 3,
    formatter: function (p) {
      var t = p.data && p.data.fillText;
      return t ? "{n|" + p.name + "}\n{v|" + t + "}"
               : "{n|" + p.name + "}";
    },
    rich: {
      n: { fontSize: 11, fontWeight: 600, color: INK,
           fontFamily: SANS, lineHeight: 14,
           textBorderColor: "#ffffff", textBorderWidth: 3 },
      v: { fontSize: 10.5, fontWeight: 400, color: INK,
           fontFamily: SANS, lineHeight: 13,
           textBorderColor: "#ffffff", textBorderWidth: 3 }
    }
  };

  var option = {
    animation: false,
    tooltip: {
      confine: true,
      textStyle: { fontFamily: SANS, fontSize: 12.5, color: INK },
      formatter: function (p) {
        if (p.seriesType === "map") {
          var rec = byName[p.name];
          if (!rec || !rec.meta) return p.name;
          var m = rec.meta;
          if (!m.path) {
            return "<b>" + m.name + "</b><br/>Outside this " +
              "section: no storage or LNG of its own in the " +
              "banked data";
          }
          var line = (m.fill == null)
            ? "Fill not published"
            : m.fill_label + " " + m.fill.toFixed(1) + "%";
          return "<b>" + m.name + "</b><br/>" + line +
            "<br/>Click for the full page";
        }
        if (p.seriesType === "scatter") {
          return "<b>" + p.name + "</b><br/>" +
            (p.data.kind === "lng" ? "LNG terminal"
                                   : "Storage site") +
            ", " + p.data.country;
        }
        if (p.seriesType === "lines" && p.data &&
            p.data.value != null) {
          return p.data.from_name + " to " + p.data.to_name +
            "<br/><b>" + fmt(p.data.value) + " GWh/d</b>, " +
            "mean over " + D.window;
        }
        return "";
      }
    },
    geo: {
      map: "gasEurope", roam: true, zoom: 1.02,
      scaleLimit: { min: 1, max: 6 },
      itemStyle: { areaColor: FAINT, borderColor: GREY,
                   borderWidth: 0.5 },
      label: { show: false },
      emphasis: { label: { show: false },
                  itemStyle: { areaColor: FAINT } },
      silent: true
    },
    series: [
      {
        type: "map", map: "gasEurope", geoIndex: 0,
        data: mapData,
        label: countryLabel,
        labelLayout: { hideOverlap: true },
        emphasis: {
          label: countryLabel
        },
        select: { disabled: true }
      },
      {
        type: "lines", coordinateSystem: "geo", zlevel: 1,
        polyline: true, silent: true,
        lineStyle: { color: EDGE, width: 0.7, opacity: 0.55 },
        emphasis: { disabled: true },
        data: pipeData
      },
      {
        type: "lines", coordinateSystem: "geo", zlevel: 3,
        symbol: ["none", "arrow"], symbolSize: 8,
        lineStyle: { color: INK, opacity: 0.85, curveness: 0.18 },
        label: {
          show: true, position: "middle", fontSize: 10.5,
          color: INK, fontFamily: SANS,
          textBorderColor: "#ffffff", textBorderWidth: 3,
          formatter: function (p) {
            return fmt(p.data.value);
          }
        },
        labelLayout: { hideOverlap: true },
        emphasis: { disabled: true },
        data: arrowData
      },
      {
        type: "scatter", coordinateSystem: "geo", zlevel: 4,
        symbol: "rect", symbolSize: 5,
        itemStyle: { color: INK, borderColor: INK },
        data: pts("storage")
      },
      {
        type: "scatter", coordinateSystem: "geo", zlevel: 4,
        symbol: "triangle", symbolSize: 8,
        itemStyle: { color: INK, borderColor: INK },
        data: pts("lng")
      }
    ]
  };

  box.innerHTML = "";
  var chart = echarts.init(box, null, { renderer: "canvas" });
  chart.setOption(option);
  chart.on("click", function (p) {
    if (p.seriesType === "map") {
      var rec = byName[p.name];
      if (rec && rec.meta && rec.meta.path) {
        window.location.href = rec.meta.path;
      }
    }
  });
  window.addEventListener("resize", function () {
    chart.resize();
  });
})();
