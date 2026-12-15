# INSD STUDIO — Android APK project

INSD STUDIO is the mobile-ready LED/INS nameboard editor project. Branding: **Made by Yakuza Designs**.

## Included editor features

- Artwork and text layers, image import, visibility, duplicate, reorder and delete.
- LED matrix / display modes, RGB lighting, chaser and neon animation effects.
- Animation preview timeline with Play, Pause, Restart and scrubbing.
- Undo / Redo for layer edits.
- Portable `.insd` project save/open with embedded artwork images.
- PNG, transparent PNG, GIF and MP4 export options (device/browser compatibility varies).
- Capacitor Android wrapper and GitHub Actions debug-APK build workflow.

## Build an APK from an Android phone using GitHub Actions

1. Download and extract this ZIP.
2. Create a new GitHub repository.
3. Upload the **contents** of this folder to the repository root, including the hidden `.github` folder.
4. Open the repository's **Actions** tab and allow Actions if GitHub asks.
5. Select **Build INSD STUDIO APK** → **Run workflow**.
6. When the run succeeds, download the artifact named **INSD-STUDIO-debug-APK**.
7. Extract the artifact ZIP and install `app-debug.apk` on your Android phone. Android may ask you to allow installs from your browser/file manager.

A debug APK is for personal testing and sideloading. A Play Store release needs a separately signed release build.

## Compatibility notes

- The Android app runs the editor locally in Android WebView.
- Some GIF/video encoder libraries load from public CDNs and need an internet connection.
- MP4 export depends on Android System WebView support for WebCodecs/H.264. The fallback path is included, but MP4 export is not yet verified on every Android device; test on the target phone before relying on it.
- This ZIP is the Android build project, not a prebuilt APK.
