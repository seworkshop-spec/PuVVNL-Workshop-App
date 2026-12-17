// PUVVNL WORKSHOP BULLETIN - Google Sheet backend (Apps Script)
// Paste into Extensions > Apps Script of a Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the /exec URL into BACKEND_URL in index.html.

const ADMIN_PIN = '1234';   // ← CHANGE THIS. Needed to add / edit / delete apps.
const SHEET_ID = '';        // Optional: Google Sheet ID. Leave empty if this script is inside the sheet.
const COLS = ['id', 'name', 'url', 'desc', 'icon', 'iconUrl', 'iconMode', 'embed', 'addedAt'];

function ss_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive(); }
function sh_() {
  const ss = ss_();
  let s = ss.getSheetByName('Apps');
  if (!s) { s = ss.insertSheet('Apps'); s.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold'); s.setFrozenRows(1); }
  return s;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function readApps_() {
  const s = sh_(), n = s.getLastRow();
  if (n < 2) return [];
  return s.getRange(2, 1, n - 1, COLS.length).getValues()
    .filter(r => r[0] && r[2])
    .map(r => {
      const a = {};
      COLS.forEach((c, i) => a[c] = r[i]);
      a.id = String(a.id); a.embed = a.embed === true || String(a.embed).toUpperCase() === 'TRUE';
      if (a.addedAt instanceof Date) a.addedAt = a.addedAt.toISOString();
      return a;
    });
}

function doGet(e) {
  const a = (e && e.parameter && e.parameter.action) || '';
  if (a === 'apps') return out_({ ok: true, apps: readApps_() });
  return out_({ ok: true, hello: 'PUVVNL Workshop Bulletin backend is running' });
}

function doPost(e) {
  const L = LockService.getScriptLock(); L.waitLock(30000);
  try {
    const b = JSON.parse(e.postData.contents);
    if (String(b.pin) !== String(ADMIN_PIN)) return out_({ ok: false, error: 'Wrong PIN' });
    if (b.action === 'check') return out_({ ok: true });
    if (b.action !== 'save' || !Array.isArray(b.apps)) return out_({ ok: false, error: 'bad action' });
    const rows = b.apps
      .filter(x => x && x.name && /^https?:\/\//i.test(String(x.url || '')))
      .map(x => COLS.map(c => c === 'embed' ? !!x[c] : String(x[c] == null ? '' : x[c])));
    const s = sh_();
    if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, COLS.length).clearContent();
    if (rows.length) {
      const rg = s.getRange(2, 1, rows.length, COLS.length);
      rg.setNumberFormat('@'); rg.setValues(rows);
    }
    log_(b.note || 'save', rows.length);
    return out_({ ok: true, count: rows.length });
  } catch (x) { return out_({ ok: false, error: String(x) }); }
  finally { L.releaseLock(); }
}

// Small history of every change, in a "Log" tab
function log_(note, n) {
  const ss = ss_(), s = ss.getSheetByName('Log') || ss.insertSheet('Log');
  if (s.getLastRow() === 0) s.appendRow(['Time', 'Change', 'Apps after change']);
  s.appendRow([new Date(), note, n]);
}
