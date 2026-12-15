# Ascend: iOS app

The React Native (Expo SDK 58) version of the Ascend quest tracker.

## Run it on your iPhone (no Mac needed)

1. On your iPhone, install **Expo Go** from the App Store.
2. Make sure the iPhone and this PC are on the **same Wi-Fi**.
3. In this folder, run:

   ```powershell
   npx expo start
   ```

4. A QR code appears in the terminal. Scan it with the iPhone **Camera** app and tap the banner. Ascend opens inside Expo Go.

If the phone can't connect (office or college Wi-Fi often blocks it), use a tunnel instead:

```powershell
npx expo start --tunnel
```

The PC has to keep `npx expo start` running while you use the app in Expo Go.

## Move your progress from the web version

1. In the web version, open **Settings → Copy backup**.
2. Send that text to your phone (for example, email or a notes app), then copy it.
3. In the app, open **Settings**, paste it into the backup box and tap **Import backup**.

Progress is stored on the phone. The app and the web page don't sync with each other.

## Make it a real installed app (icon on your home screen, no PC needed)

You need an Apple Developer account (99 USD/year). Apple builds run in Expo's cloud, so you still don't need a Mac:

```powershell
npx eas-cli@latest login
```

```powershell
npx eas-cli@latest build --platform ios --profile preview
```

Then install it through TestFlight or the link EAS gives you.

## Project layout

- `src/core.js`: quests, split, XP and level rules (shared with the web version)
- `src/store.js`: state, saving to the phone, and dark mode
- `src/screens/`: Today, Stats, Plan, Settings
- `App.js`: header, bottom tabs, level-up popup
