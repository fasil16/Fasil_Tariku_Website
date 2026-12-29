# Fasil Tariku Wondafrash — Interactive Android Portfolio App (Flutter)

A tactile, 60/120fps Android portfolio app for **Fasil Tariku Wondafrash** (Lab Supervisor @ SiT, Addis Ababa · Electromechanical Engineer · Medical Device Innovator).

Built with **Flutter**, **Dart (null-safe)**, custom procedural `CustomPainter` schematics, gyroscope 2.5D parallax (`sensors_plus`), offline on-device CV PDF generation (`pdf` + `printing`), interactive 3D QR ID card (`qr_flutter`), and local lab draft persistence (`shared_preferences`).

---

## Asset Paths

- **Portrait Headshot** (already populated from your uploaded photo):
  ```
  assets/images/fasil_portrait.jpg
  ```
- **Optional Pre-made CV PDF**:
  ```
  assets/cv/Fasil-Tariku-CV.pdf
  ```
  If omitted, the app automatically generates a crisp, multi-section PDF resume on-device from `lib/data/portfolio_data.dart` with instant Android Share / Save-to-PDF support.

---

## Updating Content

Everything lives in one file:

```
lib/data/portfolio_data.dart
```

- **Advance a project on the Trajectory Timeline:** move it from `futurePathway` → `defaultCurrentProjects` → `builtProjects`.
- **Add active lab builds:** either append to `defaultCurrentProjects` or tap the **`+`** button directly inside the app's **Trajectory** tab (saved locally on device).
- **Certificates Archive Link:** set `certificatesUrl` at the top of `lib/data/portfolio_data.dart`.

---

## Building the Release APK

### Option A — Build Locally (requires Flutter SDK, JDK 17, Android SDK)

```bash
cd fasil_portfolio_app
flutter create --platforms=android .   # generates Gradle wrapper & legacy mipmap densities (keeps custom Kotlin/XML files)
flutter pub get
flutter analyze
flutter build apk --release
```

Output APK:
```
build/app/outputs/flutter-apk/app-release.apk
```

### Option B — Automatic Cloud Build via GitHub Actions

Push this repository to GitHub and trigger the **Build Android APK** workflow (`.github/workflows/build-android-apk.yml`). It installs Flutter + Java 17 automatically, runs `flutter analyze`, builds `app-release.apk`, and uploads it as a downloadable artifact.

---

## Android Configuration Summary

- **App Label:** `Fasil Tariku`
- **Application ID:** `com.fasiltariku.portfolio`
- **Min SDK:** API 24 (Android 7.0) · **Target / Compile SDK:** API 35 (Android 15)
- **Permissions / Queries:** `INTERNET` + `queries` for `https`, `tg`, `mailto`, and `tel` (Android 11+ safe)
- **Custom Adaptive Icon:** Precision Obsidian `#0A0D12` + MedTech Teal `#2DD4BF` + Signal Amber `#F59E0B` (`F` monogram)
