# Install Ascend on your iPhone

This is a one-time setup of about 10 minutes, and it's free. After that, Ascend has its own home-screen icon, opens full screen, and works offline. Nothing needs to run on your PC.

## 1. Put the app online (GitHub Pages)

1. Go to **github.com** and sign in. Create a free account if you don't have one.
2. Click **+ → New repository**.
   - Repository name: **`ascend`**. It must be exactly this, in lowercase.
   - Visibility: **Public**. Free GitHub Pages needs a public repo.
   - Click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. On your PC, **unzip `ascend-iphone-app.zip`**. It's 17 plain files with no folders. Open the unzipped folder, press **Ctrl+A** to select all of them, and drag them onto the GitHub upload page. Check that the list on the page shows all 17, including the `.js` file and the 6 `.ttf` font files.
5. Click **Commit changes**.
6. Open the repo's **Settings → Pages**.
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**, then click **Save**.
7. Wait 1–2 minutes and refresh that page. It will show your link:
   **`https://YOUR-USERNAME.github.io/ascend/`**

## 2. Add it to your home screen

1. On your iPhone, open that link in **Safari**. It must be Safari, not Chrome.
2. Tap the **Share** button (the square with an arrow), then **Add to Home Screen**, then **Add**.
3. Open Ascend from the new icon once while you're online. After that it works offline too.

## Good to know

- **Your data stays on your phone.** Nothing you log is uploaded. The public repo contains only the app itself, never your progress.
- **Bring your web progress over:** on the web version, go to **Settings → Copy backup**. Then in the iPhone app, go to **Settings**, paste it and tap **Import backup**.
- **Don't delete the home-screen app** unless you've copied a backup first. Deleting it also deletes its saved data.
- **Updating the app later:** the site lives in this git repo. In the `ascend-app` folder, run `npm install` once, then `npm run site` after each change. That rebuilds the app and copies it to the repo root. Then commit and push, and the phone picks up the new version the next time you open it online.
