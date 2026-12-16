# Byte survey

Feedback survey for the Binary Brains workshop "How to Think Like a Computer" (16 December 2026), hosted by Byte, the club mascot.

- `index.html` is the survey page, served by GitHub Pages.
- `byte/byte-mascot.js` is Byte, copied unchanged from [binary-brains-leaderboard](https://github.com/nan0dev06/binary-brains-leaderboard/tree/main/byte).
- `apps-script/Code.gs` is the Google Apps Script web app that adds each answer as a row in the results spreadsheet.

## How answers are saved

The page sends each finished survey to the Apps Script web app (`ENDPOINT` in `index.html`). The script checks the answers and appends one row to the **Responses** tab of the results sheet. The **Summary** tab shows the averages and Yes shares.

Until `ENDPOINT` is set, the page runs as a preview and saves nothing.

## Changing the script

Edit it in Apps Script, then **Deploy > Manage deployments > Edit > Version: New version**. Editing the existing deployment keeps the same URL, so the page needs no change.
