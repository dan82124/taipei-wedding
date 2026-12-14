/**
 * Dan & Hang — Taiwan banquet RSVP → Google Sheets
 *
 * Paste this into Extensions → Apps Script of your RSVP Google Sheet,
 * then Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the Web app URL into CONFIG.sheetUrl in index.html.
 */

const SHEET_NAME = 'RSVP';

const HEADERS = [
  '時間 Submitted', '姓名 Name', '出席 Attending', '親友 Side',
  '成人 Adults', '兒童 Children', '素食 Vegetarian', '兒童餐椅 High chairs',
  '飲食需求 Dietary', '聯絡 Phone/LINE', '祝福 Message', '語言 Lang'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json_({ ok: true });            // honeypot → ignore bots
    if (!p.name || !p.attending) return json_({ ok: false, error: 'missing fields' });

    const sheet = getSheet_();
    const yes = p.attending === 'yes';
    const sides = { groom: '男方 孟穎', bride: '女方 清姮', both: '兩方 Both' };

    sheet.appendRow([
      new Date(),
      clean_(p.name, 80),
      yes ? '✅ 出席 Yes' : '❌ 不克出席 No',
      sides[p.side] || '',
      yes ? num_(p.adults) : 0,
      yes ? num_(p.children) : 0,
      yes ? num_(p.vegetarian) : 0,
      yes ? num_(p.highchairs) : 0,
      clean_(p.dietary, 200),
      asText_(clean_(p.contact, 80)),   // keep leading 0 in phone numbers
      clean_(p.message, 1000),
      p.lang === 'en' ? 'EN' : '中文'
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the web app URL in a browser shows this — handy to check it's live.
function doGet() {
  return ContentService.createTextOutput('RSVP endpoint is live.');
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f7ebe6');
  }
  return sh;
}

// Strip leading = + - @ so a reply can't become a spreadsheet formula.
function clean_(v, max) {
  let s = String(v || '').trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

// Store digit-leading values (phone numbers) as text so Sheets keeps the leading 0.
function asText_(s) {
  return /^\d/.test(s) ? "'" + s : s;
}

function num_(v) {
  const n = parseInt(v, 10);
  return isNaN(n) ? 0 : Math.max(0, Math.min(n, 20));
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
