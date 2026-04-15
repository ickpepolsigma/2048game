# 2048 Game - Quick Start Checklist for Google Play

Follow this checklist to publish your 2048 game on Google Play Store.

---

## Phase 1: Prepare (30 minutes)

### ☐ 1. Create Google Play Developer Account
- [ ] Go to https://play.google.com/console/signup
- [ ] Pay $25 one-time fee
- [ ] Wait for account verification (1-3 days)

### ☐ 2. Install Required Software
- [ ] Download Android Studio: https://developer.android.com/studio
- [ ] Install Node.js (v16+): https://nodejs.org
- [ ] Verify Java is installed: `java -version`

### ☐ 3. Prepare Your Game Files
- [ ] Ensure game works on mobile (test at `http://YOUR_IP:8080/2048/`)
- [ ] All files are in `/Users/kaleb/CascadeProjects/2048/2048/` folder

---

## Phase 2: Setup (1 hour)

### ☐ 4. Run Setup Script
```bash
cd /Users/kaleb/CascadeProjects/2048
./build-android.sh setup
```

This will:
- Initialize Capacitor
- Add Android platform
- Create keystore for signing
- Sync your game files

### ☐ 5. Generate App Icons
```bash
# Option A: Use your own 512x512 icon
python3 generate-icon.py your-icon.png

# Option B: Auto-generate simple 2048-style icon
python3 generate-icon.py
```

### ☐ 6. Configure Signing (Important!)

Edit `android/app/build.gradle` and add:

```gradle
android {
    signingConfigs {
        release {
            def keystoreProperties = new Properties()
            def keystorePropertiesFile = rootProject.file('keystore.properties')
            if (keystorePropertiesFile.exists()) {
                keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
            }
            storeFile file(keystoreProperties['storeFile'])
            storePassword keystoreProperties['storePassword']
            keyAlias keystoreProperties['keyAlias']
            keyPassword keystoreProperties['keyPassword']
        }
    }
    
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled false
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

### ☐ 7. Test in Android Studio
```bash
./build-android.sh open
```

In Android Studio:
- [ ] Click ▶️ Run button to test on emulator or device
- [ ] Verify swipes work
- [ ] Check that scores save
- [ ] Test all grid sizes

---

## Phase 3: Build (30 minutes)

### ☐ 8. Build Release Bundle
```bash
./build-android.sh build
```

This creates:
- `android/app/build/outputs/bundle/release/app-release.aab` (upload this to Play Store)
- `android/app/build/outputs/apk/release/app-release.apk` (for testing)

### ☐ 9. Test Release Build
```bash
# Install on your Android device
./build-android.sh install
```

Or manually:
```bash
adb install android/app/build/outputs/apk/release/app-release.apk
```

Test checklist:
- [ ] Game opens without crashes
- [ ] Swipe gestures work smoothly
- [ ] Sound effects play
- [ ] Scores persist after closing
- [ ] No layout issues on your device

---

## Phase 4: Play Store Setup (1 hour)

### ☐ 10. Create App in Play Console
- [ ] Go to https://play.google.com/console
- [ ] Click "Create app"
- [ ] App name: "2048 Game" (or "2048 Puzzle by [YourName]")
- [ ] Default language: English (United States)
- [ ] App or game: Game
- [ ] Free or paid: Free

### ☐ 11. Complete Store Listing

**App Details:**
- [ ] Short description (80 chars max): "Classic 2048 puzzle game. Swipe to merge tiles and reach 2048!"
- [ ] Full description (see GOOGLE_PLAY_GUIDE.md for template)

**Graphics:**
- [ ] App icon (512x512) - use `play-store-icon.png`
- [ ] Feature graphic (1024x500) - create or use template
- [ ] 5-8 Phone screenshots (1080x1920)
- [ ] 2-4 Tablet screenshots (optional but recommended)

**Links:**
- [ ] Privacy policy URL: `https://raw.githubusercontent.com/YOURNAME/2048/main/PRIVACY_POLICY.md`
- [ ] Website (optional)
- [ ] Support email

### ☐ 12. Complete Content Rating
- [ ] Go to "Content rating" section
- [ ] Select "Puzzle" category
- [ ] Answer "No" to all questions (no violence, no ads, etc.)
- [ ] Click "Submit"

### ☐ 13. Set Up Data Safety Section
- [ ] Go to "App content" → "Data safety"
- [ ] Select: "No data collected"
- [ ] Select: "No data shared"
- [ ] Select: "No data encrypted" (not needed for local storage)

---

## Phase 5: Launch (30 minutes + review time)

### ☐ 14. Create Release

**Option A: Closed Testing First (Recommended)**
- [ ] Go to "Testing" → "Closed testing"
- [ ] Create track named "Alpha"
- [ ] Upload AAB file
- [ ] Add your email as tester
- [ ] Roll out to testers
- [ ] Test for 1-2 days

**Option B: Production Direct**
- [ ] Go to "Production" → "Create new release"
- [ ] Upload `app-release.aab`
- [ ] Enter release notes (see template below)

**Release Notes Template:**
```
Initial release of 2048 Game!

Features:
• Classic 2048 gameplay - easy to learn, hard to master
• Multiple grid sizes: 2x2 to 9x9
• Smooth animations with haptic feedback
• Sound effects for moves and merges
• Save and track your high scores
• Export/import your progress
• Play offline - no internet required

Challenge your brain with this addictive number puzzle!
```

### ☐ 15. Review and Submit
- [ ] Review all sections for warnings (yellow icons)
- [ ] Check "Dashboard" for completion status
- [ ] Click "Start rollout to Production"
- [ ] Confirm rollout

---

## Phase 6: Wait & Monitor (2-7 days)

### ☐ 16. Wait for Review
- [ ] Google Play review typically takes 2-7 days
- [ ] You'll receive email when app is approved or rejected
- [ ] If rejected, read feedback carefully and fix issues

### ☐ 17. Post-Launch
- [ ] Download your app from Play Store to verify
- [ ] Share link with friends
- [ ] Respond to user reviews (be polite and helpful!)
- [ ] Monitor crash reports in Play Console
- [ ] Check analytics (installs, retention, ratings)

---

## Common Issues & Quick Fixes

### App Rejected: "Not Enough Functionality"
**Fix**: Add one of these features:
- [ ] Offline mode (already done!)
- [ ] Different grid sizes (already done!)
- [ ] Sound effects (already done!)
- [ ] Export/import scores (already done!)

### App Rejected: "Misleading Metadata"
**Fix**: 
- Don't use "Official 2048" in title
- Use "2048 Game" or "2048 Puzzle by [YourName]"
- Ensure screenshots match actual gameplay

### Keystore Lost
**Prevention**: 
- [ ] Backup `2048-game.keystore` file to:
  - External drive
  - Cloud storage (Google Drive, Dropbox)
  - Password manager
- [ ] Write down passwords and store securely

**If lost**: You cannot update the app. Must create new app with new package name.

---

## File Checklist

Before building, ensure these files exist:

```
/Users/kaleb/CascadeProjects/2048/
├── 2048/                    ✅ Your game files
│   ├── home.html
│   ├── game.html
│   ├── game.js
│   └── style.css
├── 2048-game.keystore       ✅ Created by build script
├── android/                 ✅ Created by build script
│   ├── app/
│   │   └── build.gradle     ⚠️  Edit to add signing config
│   └── ...
├── build-android.sh         ✅ Provided
├── generate-icon.py         ✅ Provided
├── GOOGLE_PLAY_GUIDE.md     ✅ Full guide
├── QUICK_START_CHECKLIST.md ✅ This file
├── PRIVACY_POLICY.md        ✅ Edit with your info
└── play-store-icon.png      ⚠️  Create or auto-generate
```

---

## Time Estimates

| Phase | Time |
|-------|------|
| Prepare | 30 min |
| Setup | 1 hour |
| Build | 30 min |
| Play Store Setup | 1 hour |
| Launch | 30 min |
| Review Wait | 2-7 days |
| **Total Active Work** | **~4 hours** |

---

## Quick Commands Reference

```bash
# Full setup (run once)
./build-android.sh setup

# Build release
./build-android.sh build

# Install on device
./build-android.sh install

# Open Android Studio
./build-android.sh open

# Generate icons
python3 generate-icon.py

# Build manually
cd android && ./gradlew bundleRelease
```

---

## Success Metrics to Track

After launch, monitor:

- [ ] **Downloads** (Play Console)
- [ ] **Active installs** (retention)
- [ ] **Crash rate** (should be < 1%)
- [ ] **Rating** (aim for 4.5+)
- [ ] **Reviews** (respond to all!)

---

## Next Steps (Optional Improvements)

After successful launch:

- [ ] Add achievements system
- [ ] Add daily challenges
- [ ] Add themes/colors
- [ ] Add multiplayer mode
- [ ] Add analytics (Firebase)
- [ ] Add banner ads (AdMob)
- [ ] Translate to other languages
- [ ] Create iOS version

---

## Support Resources

- **Full Guide**: See `GOOGLE_PLAY_GUIDE.md`
- **Capacitor Docs**: https://capacitorjs.com/
- **Android Dev**: https://developer.android.com/
- **Play Console Help**: https://support.google.com/googleplay/android-developer

---

**You're ready to launch! 🚀**

Start with Phase 1 and work through each step. Good luck!
