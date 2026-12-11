// Rewrite server-rendered Eastern clock times into the reader's local
// timezone. The server renders each time as
//   <time class="tz-time" data-tzfmt="STYLE" datetime="RFC3339">ET text</time>
// with the Eastern rendering as the fallback text; this script replaces
// the text with the same instant in the viewer's timezone. Day groupings
// on the site stay on Eastern dates and are labelled ET in the markup.
//
// Styles:
//   time       "3:04 PM" - appends the local short date ("Dec 11") when
//              the local calendar date differs from the Eastern date
//   timetz     "3:04 PM EST" - the viewer's own timezone abbreviation;
//              prefixes the local short date ("Dec 11, 3:04 PM EST")
//              when the local calendar date differs from the Eastern
//              date. Used where the time sits next to an Eastern
//              edition date, so the two dates cannot be confused.
//   datetime   "Jan 2, 2026 15:04"
//   datetime12 "Jan 2, 3:04 PM"
//   datetz     "Dec 10, 3:04 PM EST" (local timezone abbreviation)
//   datetz24   "Dec 10, 23:04 EST"
//   dateonly   "Jan 2" (the local calendar date of the instant)
(function () {
  var ET_ZONE = 'America/Toronto';
  function make(opts) { return new Intl.DateTimeFormat('en-US', opts); }
  var fmtTime = make({ hour: 'numeric', minute: '2-digit', hour12: true });
  var fmtTimeTz = make({ hour: 'numeric', minute: '2-digit', hour12: true, timeZoneName: 'short' });
  var fmtDateTime12 = make({ month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
  var fmtDateTz = make({ month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true, timeZoneName: 'short' });
  var fmtDateTz24 = make({ month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZoneName: 'short' });
  var fmtDateOnly = make({ month: 'short', day: 'numeric' });
  var fmtDateTimeParts = make({ month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  var fmtDayLocal = make({ year: 'numeric', month: 'numeric', day: 'numeric' });
  var fmtDayET = make({ timeZone: ET_ZONE, year: 'numeric', month: 'numeric', day: 'numeric' });

  function dateTimeText(d) {
    // Assemble "Jan 2, 2026 15:04" by hand: the en-US combined format
    // inserts an extra comma before the time.
    var p = {};
    fmtDateTimeParts.formatToParts(d).forEach(function (part) { p[part.type] = part.value; });
    return p.month + ' ' + p.day + ', ' + p.year + ' ' + p.hour + ':' + p.minute;
  }

  function run() {
    var els = document.querySelectorAll('time.tz-time[datetime]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var d = new Date(el.getAttribute('datetime'));
      if (isNaN(d.getTime())) { continue; }
      var style = el.getAttribute('data-tzfmt') || 'time';
      var text = null;
      if (style === 'time') { text = fmtTime.format(d); }
      else if (style === 'timetz') { text = fmtTimeTz.format(d); }
      else if (style === 'datetime') { text = dateTimeText(d); }
      else if (style === 'datetime12') { text = fmtDateTime12.format(d); }
      else if (style === 'datetz') { text = fmtDateTz.format(d); }
      else if (style === 'datetz24') { text = fmtDateTz24.format(d); }
      else if (style === 'dateonly') { text = fmtDateOnly.format(d); }
      if (text === null) { continue; }
      if ((style === 'time' || style === 'timetz') && fmtDayLocal.format(d) !== fmtDayET.format(d)) {
        if (style === 'timetz') { text = fmtDateOnly.format(d) + ', ' + text; }
        else { text += ' ' + fmtDateOnly.format(d); }
      }
      el.textContent = text;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
