#!/bin/bash

set -e

# Load environment variables from .env file
if [ -f ".env" ]; then
  echo "[INFO] 📄 Loading environment variables from .env file..."
  set -a
  source .env
  set +a
else
  echo "[WARN] ⚠️  .env file not found. Please create one with TEST_MOBILE_NUMBER and TEST_PASSWORD"
  echo "[INFO] 📝 Example .env file:"
  echo "TEST_MOBILE_NUMBER=${TEST_MOBILE_NUMBER}"
  echo "TEST_PASSWORD=${TEST_PASSWORD}"
  echo "TEST_EMAIL=${TEST_EMAIL}"
  echo "TEST_USERNAME=${TEST_USERNAME}"
  echo "TEST_DISPLAY_NAME=${TEST_DISPLAY_NAME}"
  exit 1
fi

  echo "TEST_MOBILE_NUMBER=${TEST_MOBILE_NUMBER}"
  echo "TEST_PASSWORD=${TEST_PASSWORD}"
  echo "TEST_EMAIL=${TEST_EMAIL}"
  echo "TEST_USERNAME=${TEST_USERNAME}"
  echo "TEST_DISPLAY_NAME=${TEST_DISPLAY_NAME}"

# Validate required environment variables
if [ -z "$TEST_MOBILE_NUMBER" ] || [ -z "$TEST_PASSWORD" ] || [ -z "$TEST_EMAIL" ] || [ -z "$TEST_USERNAME" ] || [ -z "$TEST_DISPLAY_NAME" ]; then
  echo "[ERROR] ❌ Required environment variables must be set in .env file:"
  echo "  - TEST_MOBILE_NUMBER"
  echo "  - TEST_PASSWORD"
  echo "  - TEST_EMAIL"
  echo "  - TEST_USERNAME"
  echo "  - TEST_DISPLAY_NAME"
  exit 1
fi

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
  -e APP_ID=com.fyndcommerceapp \
  -e TEST_MOBILE_NUMBER="$TEST_MOBILE_NUMBER" \
  -e TEST_PASSWORD="$TEST_PASSWORD" \
  -e TEST_EMAIL="$TEST_EMAIL" \
  -e TEST_USERNAME="$TEST_USERNAME" \
  -e TEST_DISPLAY_NAME="$TEST_DISPLAY_NAME"  

