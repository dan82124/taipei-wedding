# Taiwan banquet RSVP site: setup (about 10 minutes)

## 1. Connect the RSVP form to Google Sheets
1. Create a new Google Sheet, for example "Dan & Hang Taiwan RSVP".
2. In the Sheet, go to **Extensions → Apps Script**. Delete the sample code and paste in everything from `rsvp-apps-script.gs`. Save.
3. Click **Deploy → New deployment**. Pick the gear icon → **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and authorize with your Google account. You may see "Google hasn't verified this app". Click **Advanced → Go to (project)**. It's your own script, so this is safe.
5. Copy the **Web app URL**. It ends in `/exec`.
6. Open `index.html`, find `CONFIG` near the bottom, and paste the URL in: `sheetUrl: "https://script.google.com/macros/s/…/exec"`.

The first RSVP creates an **RSVP** tab with headers. Each reply after that adds a row.

> If you edit the script later, use **Deploy → Manage deployments → Edit → New version**. That way the URL stays the same.

## 2. Check the details in CONFIG
In the same `CONFIG` block, confirm these before sharing:
- `start` / `timeZh` / `timeEn`: **banquet time**, which is a placeholder (11:30 doors, 12:00 lunch) until 凱達 confirms it
- `rsvpByZh` / `rsvpByEn`: reply-by date, currently Jan 20, 2027
- `timeline`: the day's program
- `email`: contact address

## 3. Hosting (done)
- Repo: github.com/dan82124/taipei-wedding. GitHub Pages serves it from `main` / root.
- Live at https://dan82124.github.io/taipei-wedding/
- Custom domain (to do): in Hang's Canva DNS, add **CNAME**, name `taipei`, value `dan82124.github.io`. Then go to repo Settings → Pages → Custom domain → `taipei.ciaohanganddan.com`, and turn on Enforce HTTPS once it's available.
- To update the site, edit `index.html`, commit, and `git push`. Pages redeploys in about a minute.

## 4. Test it
Open the live site, send a test RSVP, and check that a row appears in the Sheet. Delete the row when you're done.
