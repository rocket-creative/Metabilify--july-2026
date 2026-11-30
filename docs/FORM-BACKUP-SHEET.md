# Form backup sheet

Every submission of the two site forms (Discuss a Project, Dataset Assessment) is emailed through Resend and also appended to a Google Sheet owned by the Rocket Creative Google account. The sheet is the backup: if email fails, the row is still saved.

## How it works

`src/lib/sheet.ts` posts each submission to an Apps Script web app attached to the sheet. The script checks a shared secret and appends a row to the tab for that form.

Vercel environment variables (Production):

- `SHEETS_WEBHOOK_URL`: the web app URL ending in `/exec`
- `SHEETS_WEBHOOK_SECRET`: the same value as `SECRET` in the script properties

## Set up (one time)

1. Create a Google Sheet named "Metablify form submissions" in the Rocket Creative account.
2. Extensions, Apps Script. Paste the script below.
3. Project Settings, Script Properties: add `SECRET` with a long random value.
4. Deploy, New deployment, Web app. Execute as: Me. Who has access: Anyone.
5. Copy the web app URL into `SHEETS_WEBHOOK_URL` and the secret into `SHEETS_WEBHOOK_SECRET` on Vercel, then redeploy.

## Script

```js
const TABS = { discuss: "Discuss a Project", assessment: "Dataset Assessment" };

function doPost(e) {
  const out = (obj) =>
    ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
      ContentService.MimeType.JSON,
    );
  try {
    const body = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("SECRET");
    if (!secret || body.secret !== secret) return out({ ok: false });

    const tabName = TABS[body.form];
    if (!tabName) return out({ ok: false });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName(tabName) || book.insertSheet(tabName);
      const fields = body.fields || {};
      const keys = Object.keys(fields);

      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Received"].concat(keys));
        sheet.setFrozenRows(1);
      }
      const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
      keys.forEach((key) => {
        if (headers.indexOf(key) === -1) {
          headers.push(key);
          sheet.getRange(1, headers.length).setValue(key);
        }
      });

      // A leading apostrophe keeps text that starts with = + - @ from running as a formula.
      const safe = (value) => {
        const text = String(value == null ? "" : value);
        return /^[=+\-@]/.test(text) ? "'" + text : text;
      };
      const row = headers.map((header) =>
        header === "Received" ? new Date() : safe(fields[header]),
      );
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return out({ ok: true });
  } catch (error) {
    return out({ ok: false });
  }
}
```
