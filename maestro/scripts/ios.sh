#!/bin/bash







echo "[INFO] 🔧 Building iOS release build for simulator..."
xcodebuild \
  -workspace ios/FyndCommerceApp.xcworkspace \
  -scheme FyndCommerceApp \
  -configuration Release \
  -sdk iphonesimulator \
  -derivedDataPath ios/build

echo "[INFO] 🔍 Checking for running iOS simulator..."
DEVICE_ID=$(xcrun simctl list devices | grep -m1 Booted | awk -F '[()]' '{print $2}')

if [ -z "$DEVICE_ID" ]; then
  echo "[INFO] 🚀 No simulator running. Booting a new one..."
  DEVICE_ID=$(xcrun simctl list devices available | grep -m1 -oE "[A-F0-9-]{36}")
  xcrun simctl boot "$DEVICE_ID"
  open -a Simulator
  echo "[INFO] ⏳ Waiting for simulator to boot..."
  while ! xcrun simctl list devices | grep "$DEVICE_ID" | grep -q "Booted"; do
    sleep 2
  done
  echo "[INFO] ✅ Simulator is ready: $DEVICE_ID"
else
  echo "[INFO] ✅ Simulator already running: $DEVICE_ID"
fi

APP_ID="com.fyndcommerceapp"
APP_PATH="ios/build/Build/Products/Release-iphonesimulator/FyndCommerceApp.app"

echo "[INFO] 🔄 Uninstalling existing app..."
xcrun simctl uninstall booted $APP_ID || echo "[WARN] App was not previously installed."

echo "[INFO] 📱 Installing app..."
xcrun simctl install booted "$APP_PATH"

echo "[INFO] ▶️ Launching app..."
xcrun simctl launch booted $APP_ID

echo "[INFO] 🧪 Running Maestro tests on iOS simulator: $DEVICE_ID"
maestro --udid "$DEVICE_ID" test maestro/maestro.yaml \
  -e PLATFORM=iOS \
  -e APP_ID=com.fyndcommerceapp 


