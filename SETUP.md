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
- Live at https://hanganddantw.com/ (the old https://dan82124.github.io/taipei-wedding/ link redirects there)
- Domain bought at GoDaddy. DNS: four A records for `@` → 185.199.108.153 / 109 / 110 / 111.153, and CNAME `www` → `dan82124.github.io`.
- GitHub repo Settings → Pages → Custom domain = `hanganddantw.com`, Enforce HTTPS on. Keep the `CNAME` file in the repo.
- To update the site, edit `index.html`, commit, and `git push`. Pages redeploys in about a minute.

## 4. Test it
Open the live site, send a test RSVP, and check that a row appears in the Sheet. Delete the row when you're done.

## 5. Adding wedding photos
1. Make a `photos` folder next to `index.html` and put your pictures in it, e.g. `01.jpg` … `06.jpg`.
   - The photos show as an untitled, swipeable carousel between the banquet details and the directions, in the order you list them. Each frame takes the shape of its photo, so nothing is cropped.
   - Prefer a grid instead? Set `photoLayout: "grid"` (slot 1 = big portrait, 2 = wide, 3–4 small, 5–6 medium).
   - Any number of photos works in the carousel; it isn't limited to six.
   - Resize to about 1600–2000 px on the long side (JPG, quality ~80) so phones load them quickly.
2. In `index.html`, find `CONFIG` and fill in `photos: ["photos/01.jpg", "photos/02.jpg", ...]` in the order you want.
   Any slot left as `""` shows a placeholder frame.
3. Optional: add a caption with `photoCaptionZh` / `photoCaptionEn` (e.g. "攝於西貢 ・ 2026 冬").
4. To hide the whole section until photos are ready, set `showPhotoPlaceholders: false`.
5. Commit and push; the site updates in a minute or two.

## 6. Calendar
- "iPhone ・ Outlook" downloads `banquet.ics`. "Google" opens Google Calendar.
- If the banquet time changes, update **both** `CONFIG.start` / `CONFIG.end` in `index.html` **and** `DTSTART` / `DTEND` in `banquet.ics` (times in UTC: Taipei minus 8 hours, e.g. 11:30 Taipei = 033000Z).
