// Saves Learning Hub sign-ups to the Google Sheet this script is attached to.
// Setup steps are in README.md.

const HEADERS = ['Time', 'Email', 'Name', 'Resource'];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.botcheck) return reply({ success: true }); // a bot ticked the hidden box: ignore it
    const email = String(data.email || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return reply({ success: false, message: 'Invalid email' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000); // two sign-ups at once can't overwrite each other
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName('Sign-ups') || book.insertSheet('Sign-ups');
      if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
      sheet.appendRow([new Date(), cell(email), cell(data.name), cell(data.resource)]);
    } finally {
      lock.releaseLock();
    }
    return reply({ success: true });
  } catch (err) {
    return reply({ success: false, message: String(err) });
  }
}

// Plain text only: a value starting with = + - @ must never run as a formula.
function cell(value) {
  const text = String(value || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
