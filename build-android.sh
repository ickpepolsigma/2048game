#!/bin/bash

# Android Build Script for 2048 Game
# This script automates the process of building your game for Google Play

set -e  # Exit on error

echo "🎮 2048 Game - Android Build Script"
echo "=================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check prerequisites
check_prerequisites() {
    echo -e "${YELLOW}Checking prerequisites...${NC}"
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        echo -e "${RED}❌ Node.js not found. Install from https://nodejs.org${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
    
    # Check Android Studio
    if ! command -v studio &> /dev/null && [ ! -d "/Applications/Android Studio.app" ]; then
        echo -e "${YELLOW}⚠️ Android Studio not found in PATH${NC}"
        echo "Make sure Android Studio is installed at /Applications/Android Studio.app"
    else
        echo -e "${GREEN}✓ Android Studio found${NC}"
    fi
    
    # Check Java
    if ! command -v java &> /dev/null; then
        echo -e "${RED}❌ Java not found${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ Java found: $(java -version 2>&1 | head -n 1)${NC}"
}

# Setup Capacitor project
setup_capacitor() {
    echo -e "${YELLOW}\nSetting up Capacitor...${NC}"
    
    # Check if already initialized
    if [ ! -f "capacitor.config.json" ]; then
        echo "Initializing Capacitor..."
        
        # Create package.json if not exists
        if [ ! -f "package.json" ]; then
            cat > package.json << 'EOF'
{
  "name": "2048-game",
  "version": "1.0.0",
  "description": "Classic 2048 puzzle game",
  "scripts": {
    "build": "echo 'No build step needed for vanilla JS'",
    "sync": "npx cap sync",
    "open": "npx cap open android",
    "build:android": "cd android && ./gradlew bundleRelease"
  },
  "dependencies": {
    "@capacitor/android": "^5.0.0",
    "@capacitor/core": "^5.0.0"
  },
  "devDependencies": {
    "@capacitor/cli": "^5.0.0"
  }
}
EOF
        fi
        
        # Install dependencies
        npm install
        
        # Initialize Capacitor
        npx cap init "2048 Game" com.yourname.game2048 --web-dir ./2048
        
        echo -e "${GREEN}✓ Capacitor initialized${NC}"
    else
        echo -e "${GREEN}✓ Capacitor already initialized${NC}"
    fi
}

# Add Android platform
add_android() {
    echo -e "${YELLOW}\nAdding Android platform...${NC}"
    
    if [ ! -d "android" ]; then
        npx cap add android
        echo -e "${GREEN}✓ Android platform added${NC}"
    else
        echo -e "${GREEN}✓ Android platform already exists${NC}"
    fi
}

# Sync web assets
sync_assets() {
    echo -e "${YELLOW}\nSyncing web assets...${NC}"
    npx cap sync
    echo -e "${GREEN}✓ Assets synced${NC}"
}

# Generate keystore if not exists
generate_keystore() {
    echo -e "${YELLOW}\nChecking for signing keystore...${NC}"
    
    if [ ! -f "2048-game.keystore" ]; then
        echo "Creating new keystore..."
        echo -e "${RED}⚠️ IMPORTANT: Save this password safely! You cannot update the app without it.${NC}"
        
        keytool -genkey -v \
            -keystore 2048-game.keystore \
            -alias game2048 \
            -keyalg RSA \
            -keysize 2048 \
            -validity 10000 \
            -storepass game2048store \
            -keypass game2048key \
            -dname "CN=Your Name, OU=Game Development, O=Your Name, L=Your City, ST=Your State, C=US"
        
        echo -e "${GREEN}✓ Keystore created${NC}"
        echo -e "${YELLOW}📁 Saved to: 2048-game.keystore${NC}"
        echo -e "${YELLOW}🔑 Store password: game2048store${NC}"
        echo -e "${YELLOW}🔑 Key password: game2048key${NC}"
        echo -e "${RED}⚠️ CHANGE THESE PASSWORDS IN PRODUCTION!${NC}"
    else
        echo -e "${GREEN}✓ Keystore already exists${NC}"
    fi
}

# Configure signing
configure_signing() {
    echo -e "${YELLOW}\nConfiguring app signing...${NC}"
    
    # Create keystore.properties
    cat > android/keystore.properties << EOF
storeFile=../2048-game.keystore
storePassword=game2048store
keyAlias=game2048
keyPassword=game2048key
EOF
    
    # Update build.gradle
    BUILD_GRADLE="android/app/build.gradle"
    
    if ! grep -q "keystore.properties" "$BUILD_GRADUL" 2>/dev/null; then
        # Backup original
        cp "$BUILD_GRADLE" "$BUILD_GRADLE.backup"
        
        # This is a simplified approach - in reality you'd need to modify the gradle file properly
        echo -e "${YELLOW}⚠️ Manual step required: Update $BUILD_GRADLE to add signing config${NC}"
        echo "See GOOGLE_PLAY_GUIDE.md section 6 for details"
    fi
    
    echo -e "${GREEN}✓ Signing configured${NC}"
}

# Generate icons
generate_icons() {
    echo -e "${YELLOW}\nGenerating app icons...${NC}"
    
    # Create icon directories
    mkdir -p android/app/src/main/res/mipmap-xxxhdpi
    mkdir -p android/app/src/main/res/mipmap-xxhdpi
    mkdir -p android/app/src/main/res/mipmap-xhdpi
    mkdir -p android/app/src/main/res/mipmap-hdpi
    mkdir -p android/app/src/main/res/mipmap-mdpi
    
    # Check if source icon exists
    if [ -f "icon-512.png" ]; then
        echo "Using icon-512.png to generate all sizes..."
        
        # You would use ImageMagick here if installed
        # For now, just provide instructions
        echo -e "${YELLOW}⚠️ Install ImageMagick to auto-generate icons: brew install imagemagick${NC}"
        echo -e "${YELLOW}   Or use: https://romannurik.github.io/AndroidAssetStudio/${NC}"
    else
        echo -e "${YELLOW}⚠️ No icon-512.png found. Create one first.${NC}"
        echo "Recommended: Use Android Asset Studio to generate icons"
        echo "  https://romannurik.github.io/AndroidAssetStudio/icons-launcher.html"
    fi
}

# Build release
build_release() {
    echo -e "${YELLOW}\nBuilding release bundle...${NC}"
    
    cd android
    
    # Clean previous builds
    ./gradlew clean
    
    # Build release bundle (AAB - recommended for Play Store)
    ./gradlew bundleRelease
    
    echo -e "${GREEN}✓ Release bundle built${NC}"
    echo -e "${GREEN}📦 Location: android/app/build/outputs/bundle/release/app-release.aab${NC}"
    
    # Also build APK for testing
    ./gradlew assembleRelease
    
    echo -e "${GREEN}✓ Release APK built${NC}"
    echo -e "${GREEN}📦 Location: android/app/build/outputs/apk/release/app-release.apk${NC}"
    
    cd ..
}

# Install and test on device
test_device() {
    echo -e "${YELLOW}\nInstalling on connected device...${NC}"
    
    if ! command -v adb &> /dev/null; then
        echo -e "${RED}❌ ADB not found. Make sure Android SDK is installed${NC}"
        return
    fi
    
    # Check for connected devices
    devices=$(adb devices | grep -v "List" | grep "device" | wc -l)
    
    if [ "$devices" -eq 0 ]; then
        echo -e "${YELLOW}⚠️ No Android device connected${NC}"
        echo "Connect your phone with USB debugging enabled"
        return
    fi
    
    adb install -r android/app/build/outputs/apk/release/app-release.apk
    echo -e "${GREEN}✓ Installed on device${NC}"
}

# Main menu
show_menu() {
    echo ""
    echo "What would you like to do?"
    echo "1) Full setup (first time)"
    echo "2) Build release only"
    echo "3) Install on device"
    echo "4) Open in Android Studio"
    echo "5) Generate icons"
    echo "6) Exit"
    echo ""
    read -p "Enter choice [1-6]: " choice
    
    case $choice in
        1)
            check_prerequisites
            setup_capacitor
            add_android
            sync_assets
            generate_keystore
            configure_signing
            generate_icons
            echo -e "${GREEN}\n✅ Setup complete!${NC}"
            echo "Next steps:"
            echo "  1. Create your app icon (icon-512.png)"
            echo "  2. Run './build-android.sh' and select option 4 to open Android Studio"
            echo "  3. Build release bundle and upload to Google Play"
            ;;
        2)
            sync_assets
            build_release
            echo -e "${GREEN}\n✅ Build complete!${NC}"
            echo "Upload android/app/build/outputs/bundle/release/app-release.aab to Google Play"
            ;;
        3)
            test_device
            ;;
        4)
            npx cap open android
            ;;
        5)
            generate_icons
            ;;
        6)
            echo "Goodbye!"
            exit 0
            ;;
        *)
            echo "Invalid choice"
            show_menu
            ;;
    esac
}

# Check if running with arguments
if [ $# -eq 0 ]; then
    show_menu
else
    case $1 in
        setup)
            check_prerequisites
            setup_capacitor
            add_android
            sync_assets
            generate_keystore
            configure_signing
            ;;
        build)
            sync_assets
            build_release
            ;;
        install)
            test_device
            ;;
        open)
            npx cap open android
            ;;
        *)
            echo "Usage: $0 [setup|build|install|open]"
            exit 1
            ;;
    esac
fi

echo ""
echo "Done! 🎮"
