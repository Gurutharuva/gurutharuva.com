// Google Sheet > Extensions > Apps Script. Deploy > Web app (Execute as: Me, Access: Anyone).
// Columns: date | name | stars | text | approved. Type "yes" in column E to publish a review.
function sheet_() { return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }

function doGet() {
  var rows = sheet_().getDataRange().getValues();
  var reviews = rows.filter(function (r) { return String(r[4]).toLowerCase() === 'yes'; })
    .map(function (r) {
      return { date: Utilities.formatDate(new Date(r[0]), 'Asia/Colombo', 'MMM yyyy'), name: r[1], stars: r[2], text: r[3] };
    }).reverse();
  return json_({ reviews: reviews });
}

function doPost(e) {
  var p = e.parameter;
  var name = String(p.name || '').trim().slice(0, 60);
  var text = String(p.text || '').trim().slice(0, 600);
  var stars = parseInt(p.stars, 10);
  if (name.length < 2 || text.length < 5 || !(stars >= 1 && stars <= 5)) return json_({ ok: false });
  sheet_().appendRow([new Date(), safe_(name), stars, safe_(text), '']);
  return json_({ ok: true });
}
