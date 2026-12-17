# PUVVNL WORKSHOP BULLETIN

All EWC Varanasi apps in one place: TF Tracker, Workshop Bulletin, Material Distributor, DT Report, SAP and the rest.
The app list is kept in a Google Sheet, so when the admin adds an app, everyone sees it within 30 seconds.

## Setup process (one time, about 10 minutes)

### Step 1: Google Sheet backend
1. Create a new Google Sheet and name it "PUVVNL Workshop Bulletin".
2. Click Extensions → Apps Script. Delete everything there and paste all of `Code.gs`.
3. On the line `const ADMIN_PIN = '1234';`, change 1234 to your own PIN. Click Save.
4. Click Deploy → New deployment → gear icon → Web app.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click Deploy, then Authorize access and allow it with your Google account.
6. Copy the **Web app URL** (it ends with `/exec`).

### Step 2: Put the link in the app
1. Open `index.html` in any text editor.
2. Find `const BACKEND_URL = '';` near the top of the script.
3. Paste your URL between the quotes: `const BACKEND_URL = 'https://script.google.com/macros/s/..../exec';`
4. Save the file.

### Step 3: Put it on GitHub Pages
1. On GitHub, create a new repository named `PUVVNL-WORKSHOP-BULLETIN` (Public).
2. Click "Add file" → "Upload files" and upload every file from this folder
   (index.html, apps.json, manifest.json, sw.js, icon-192.png, icon-512.png). You do not need to upload Code.gs.
3. Go to Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
4. After 1–2 minutes the app opens at `https://<your-github-username>.github.io/PUVVNL-WORKSHOP-BULLETIN/`

### Step 4: First login
1. Open the app. On the PIN screen enter the **App PIN** (first time: **1912**).
2. Tap **Admin** → enter your **Admin PIN** (ADMIN_PIN in Code.gs) → Unlock.
3. The list starts empty. Tap **➕ Add App** (bottom bar) and add TF Tracker, Workshop Bulletin, Mat Distributor and any other app with its link.
4. If the Google Sheet's **Apps** tab already has old apps from an earlier setup, delete those rows (keep row 1, the headings).
5. Tap **Install** (or "Add to Home Screen" in the browser menu) on each phone.

## Daily use
- **Open the app:** enter the App PIN on the workshop screen.
- **Change the App PIN:** Admin → 🔑 **App PIN** (bottom bar). Everyone must use the new PIN from then on.
- **Open an app:** tap it. Apps with "Open inside Workshop Bulletin" ticked open inside with a ‹ Home button.
- **Add:** Admin → ➕ Add App (bottom bar). **Edit / delete:** Admin → Edit (or long-press an icon).
- **Lock:** tap Lock when done, so others cannot change the list on that phone.
- Every change is recorded in the **Log** tab of the Google Sheet.

## If an app shows a blank page inside
Some sites refuse to open inside another app. Edit that app and untick "Open inside Workshop Bulletin".
For your own Apps Script apps, you can allow it by changing their `doGet` to end with:
`.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`

## Changing the PIN or the code later
Edit `Code.gs` in Apps Script, then Deploy → **Manage deployments** → pencil icon → Version: **New version** → Deploy.
This keeps the same /exec URL, so index.html does not need to change.
