/**
 * Byte survey: receives answers from the survey page and adds one row to the
 * "Responses" tab of the results spreadsheet.
 *
 * Deploy: Deploy > New deployment > Web app,
 *   Execute as: Me, Who has access: Anyone.
 * Paste the web app URL (ends in /exec) into ENDPOINT in index.html.
 */
const SHEET_ID = '1eYFEj3PTa7ZTkYaul-fPyVIfelw6a-Ybwl6B8ps4Roo';
const TAB = 'Responses';
const PARTS = ['Sorts', 'Time complexity', 'Finding bugs', 'Divide and conquer', 'Something else'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const scale = v => [1, 2, 3, 4, 5].indexOf(Number(v)) >= 0 ? Number(v) : '';
    // Text starting with = + - or @ would run as a formula in the sheet, so keep it as text.
    const text = v => {
      const s = String(v || '').slice(0, 1000).trim();
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    const parts = Array.isArray(d.hardParts) ? d.hardParts.filter(p => PARTS.indexOf(p) >= 0).join(', ') : '';

    // Every rating is 1 (Very bad) to 5 (Very good). Column order matches the Responses tab.
    const row = [new Date(), scale(d.overall), scale(d.understood), scale(d.sorting), scale(d.complexity),
      scale(d.bugs), scale(d.divide), scale(d.easy), parts, scale(d.goodJob), scale(d.bestClub),
      text(d.comment), text(d.suggestion)];
    if (row[1] === '' || row[2] === '') return reply({ ok: false, error: 'missing answers' });

    lock.waitLock(10000);
    SpreadsheetApp.openById(SHEET_ID).getSheetByName(TAB).appendRow(row);
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the web app URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return reply({ ok: true, service: 'Byte survey' });
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
