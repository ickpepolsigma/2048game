# 2048 Game - Google Play Publishing Cheat Sheet

Quick reference for common tasks.

---

## 🚀 Quick Start (3 commands)

```bash
# 1. Setup everything
./build-android.sh setup

# 2. Generate icons
python3 generate-icon.py

# 3. Build & upload
./build-android.sh build
# Then upload: android/app/build/outputs/bundle/release/app-release.aab
```

---

## 📋 Common Commands

### Build & Test
```bash
# Full setup (first time only)
./build-android.sh setup

# Build release bundle (AAB)
./build-android.sh build

# Build APK for testing
./gradlew assembleRelease

# Install on device
./build-android.sh install

# Open in Android Studio
./build-android.sh open

# Clean build
./gradlew clean
```

### Icon Generation
```bash
# Auto-generate 2048-style icon
python3 generate-icon.py

# Use your own icon
python3 generate-icon.py your-icon-512.png
```

### Android Device Testing
```bash
# Check connected devices
adb devices

# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk

# Uninstall app
adb uninstall com.yourname.game2048

# View logs
adb logcat

# Screenshot
adb shell screencap -p /sdcard/screen.png
adb pull /sdcard/screen.png
```

---

## 🎯 File Locations

| File | Location |
|------|----------|
| Game source | `/2048/` |
| Keystore | `2048-game.keystore` |
| Release AAB | `android/app/build/outputs/bundle/release/app-release.aab` |
| Release APK | `android/app/build/outputs/apk/release/app-release.apk` |
| Signing config | `android/keystore.properties` |
| App icons | `android/app/src/main/res/mipmap-*/` |
| Build config | `android/app/build.gradle` |

---

## ⚠️ Critical: Backup These Files

**NEVER LOSE THESE:**

```
2048-game.keystore          ← REQUIRED for all updates
android/keystore.properties ← Your signing passwords
```

**Backup locations:**
- External USB drive
- Google Drive / Dropbox
- Password manager (1Password, Bitwarden)
- GitHub Private Repo

**If lost:** Cannot update app ever. Must publish new app.

---

## 🔧 Keystore Passwords (Default from build script)

If you used `./build-android.sh setup`:

- **Store password**: `game2048store`
- **Key password**: `game2048key`
- **Alias**: `game2048`

**CHANGE THESE FOR PRODUCTION!**

---

## 📐 Icon Sizes Reference

| Size | Folder | Usage |
|------|--------|-------|
| 48x48 | mipmap-mdpi | Low density screens |
| 72x72 | mipmap-hdpi | High density screens |
| 96x96 | mipmap-xhdpi | Extra high density |
| 144x144 | mipmap-xxhdpi | XX high density |
| 192x192 | mipmap-xxxhdpi | XXX high density |
| 512x512 | play-store | Google Play listing |

---

## 🎨 Play Store Graphics Specs

| Asset | Size | Format |
|-------|------|--------|
| App icon | 512x512 | PNG |
| Feature graphic | 1024x500 | PNG/JPEG |
| Phone screenshot | 1080x1920 | PNG/JPEG |
| Tablet screenshot | 2048x2732 | PNG/JPEG |

**Feature graphic tips:**
- Show game screenshot
- Include "2048" text
- Use game colors (#faf8ef background)
- No transparency

---

## 🐛 Common Errors & Fixes

### "Keystore file not found"
```bash
# Regenerate (you'll need to create new Play Store app)
./build-android.sh setup
```

### "Build failed: Could not find keystore.properties"
```bash
cd android
echo "storeFile=../2048-game.keystore" > keystore.properties
echo "storePassword=YOUR_PASSWORD" >> keystore.properties
echo "keyAlias=game2048" >> keystore.properties
echo "keyPassword=YOUR_KEY_PASSWORD" >> keystore.properties
```

### "INSTALL_FAILED_UPDATE_INCOMPATIBLE"
```bash
# Uninstall existing version
adb uninstall com.yourname.game2048

# Then install again
adb install android/app/build/outputs/apk/release/app-release.apk
```

### "Could not connect to development server"
- Check USB debugging is enabled on phone
- Try: `adb kill-server && adb start-server`
- Verify cable connection

---

## 📊 Play Console URLs

| Page | URL |
|------|-----|
| Dashboard | https://play.google.com/console/developers |
| App content | https://play.google.com/console/app/content |
| Store listing | https://play.google.com/console/app/listing |
| Release | https://play.google.com/console/app/releases |
| Analytics | https://play.google.com/console/app/statistics |
| Reviews | https://play.google.com/console/app/reviews |

---

## 🏷️ App Name Guidelines

| ✅ Good | ❌ Bad (Rejected) |
|---------|-----------------|
| "2048 Puzzle" | "Official 2048" |
| "2048 Game by [Name]" | "2048" (too generic) |
| "Merge 2048" | "Best 2048" |
| "Number Puzzle 2048" | "2048 Pro Free" |

---

## 📝 Release Notes Template

```
Version X.Y.Z - Release Notes

New Features:
• Feature 1
• Feature 2

Improvements:
• Performance optimization
• UI polish

Bug Fixes:
• Fixed crash on rotation
• Fixed score not saving
```

---

## 🔗 Useful Links

| Resource | URL |
|----------|-----|
| Play Console | https://play.google.com/console |
| Android Dev | https://developer.android.com |
| Capacitor | https://capacitorjs.com |
| Icon Generator | https://romannurik.github.io/AndroidAssetStudio/ |
| Privacy Policy Generator | https://app-privacy-policy-generator.firebaseapp.com/ |
| Device Frame Generator | https://mockuphone.com/ |
| Screenshot Sizes | https://support.google.com/googleplay/android-developer/answer/9866151 |

---

## 📱 Testing Checklist (Before Submitting)

- [ ] App opens without crash
- [ ] All grid sizes load (2x2 through 9x9)
- [ ] Swipe gestures work smoothly
- [ ] Sound effects play correctly
- [ ] Scores save and persist
- [ ] Game over detection works
- [ ] Win message appears at 2048
- [ ] Back button works
- [ ] Screen rotation handled
- [ ] Offline mode works
- [ ] No placeholder/debug content visible
- [ ] App icon displays correctly

---

## 🎓 Pro Tips

1. **Test on multiple devices** before submitting
2. **Use AAB format** (smaller download size, required by Play Store)
3. **Start with Closed Testing** to catch issues early
4. **Respond to all reviews** - improves your rating
5. **Update regularly** - even small fixes show you care
6. **A/B test your icon** - different icons can dramatically affect downloads
7. **Add screenshots for tablets** - many developers skip this
8. **Localize description** - translate to top languages for more downloads

---

## ⚡ One-Liners

```bash
# Quick rebuild and install
./gradlew assembleRelease && adb install -r android/app/build/outputs/apk/release/app-release.apk

# Full clean build
cd android && ./gradlew clean && ./gradlew bundleRelease

# Test on emulator
./gradlew installDebug

# Check for connected devices
adb devices -l
```

---

## 📞 Getting Help

| Issue | Resource |
|-------|----------|
| Capacitor problems | https://discord.gg/capacitor |
| Android errors | Stack Overflow: `android` + `capacitor` tags |
| Play Console issues | Click "?" in Play Console for support |
| Build failures | Check `android/app/build/outputs/logs/` |
| Keystore issues | Cannot help - you must have original file |

---

**Print this page and keep it handy while publishing! 🖨️**
