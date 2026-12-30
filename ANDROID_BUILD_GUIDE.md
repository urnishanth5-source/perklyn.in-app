# Perklyn — Android APK Project (Original UI, Zero Edits)

This project wraps your exact **Perklyn** React + Vite + Tailwind + Supabase web app in a **Capacitor 6 native Android shell** (`in.perklyn.app`) with **no edits** to your sign-in page, UI, or app code.

## Website & App Sync
Both the website and this Android app connect to the exact same live Supabase backend (`alndspqybhpvejbsnqnk.supabase.co`), so every edit, invoice, customer, reward, or setting syncs automatically across both.

## What Was Added
- `capacitor.config.ts` (`appId: "in.perklyn.app"`, `appName: "Perklyn"`, `webDir: "dist"`, `#032c25` theme background)
- `android/` — Native Android Studio / Gradle project with Perklyn launcher icons, splash screens, deep links (`https://perklyn.app`, `perklyn://`), and permissions for **Internet**, **Camera**, **NFC**, and **Notifications**
- `package.json` — Added `@capacitor/core`, `@capacitor/android`, `@capacitor/cli`, **`@zxing/library`** (prevents Vite import errors with `--legacy-peer-deps`), and `cap:sync` / `cap:android` / `build:android` scripts
- `.github/workflows/build-android-apk.yml` — Automated cloud APK build on GitHub

## Option 1: Build APK on GitHub (No Android Studio Needed)
1. Push this folder to a GitHub repository.
2. Open the **Actions** tab → **Build Perklyn Android APK** → **Run workflow**.
3. Download **Perklyn-Android-APK** (`app-debug.apk`) from the Artifacts section and install it on your phone.

## Option 2: Build APK Locally in Android Studio
Requirements: **Node.js 20+ (22 recommended)**, **Java 17**, and **Android Studio**.

```powershell
npm.cmd install --legacy-peer-deps
npm.cmd run build:android
npx.cmd cap open android
```

Then in Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
