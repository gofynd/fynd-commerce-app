#!/bin/bash








HEADLESS=false  # Set to false if GUI needed

echo "[INFO] 🔧 Building Android release APK..."
cd android
./gradlew assembleRelease
cd ..

EMULATOR_WAS_STARTED=false

echo "[INFO] 🔍 Checking for running Android emulator..."
if adb get-state 1>/dev/null 2>&1; then
  echo "[INFO] ✅ Android emulator already running."
  DEVICE_NAME=$(adb devices | awk 'NR==2 {print $1}')
else
  DEVICE_NAME=$($ANDROID_HOME/emulator/emulator -list-avds | head -n 1)
  echo "[INFO] 🚀 No emulator running. Launching: $DEVICE_NAME"

  EMULATOR_CMD="$ANDROID_HOME/emulator/emulator -avd \"$DEVICE_NAME\""
  if [ "$HEADLESS" = true ]; then
    EMULATOR_CMD="$EMULATOR_CMD -no-window -no-audio -no-boot-anim"
  fi

  nohup bash -c "$EMULATOR_CMD" > /dev/null 2>&1 &
  EMULATOR_WAS_STARTED=true

  echo "[INFO] ⏳ Waiting for emulator to boot..."
  adb wait-for-device
  while [[ "$(adb shell getprop sys.boot_completed | tr -d '\r')" != "1" ]]; do
    sleep 2
  done
  echo "[INFO] ✅ Emulator is ready."
  DEVICE_NAME=$(adb devices | awk 'NR==2 {print $1}')
fi

echo "[INFO] 🔄 Uninstalling existing app..."
adb uninstall com.fyndcommerceapp || echo "[WARN] App was not previously installed."

echo "[INFO] 📱 Installing APK..."
adb install -r android/app/build/outputs/apk/release/app-release.apk

sleep 10

echo "[INFO] 🧪 Running Maestro tests on Android device: $DEVICE_NAME"
maestro --udid "$DEVICE_NAME" test maestro/maestro.yaml \
  -e PLATFORM=Android \
  -e APP_ID=com.fyndcommerceapp  

if [ "$EMULATOR_WAS_STARTED" = true ]; then
  echo "[INFO] 🧹 Stopping emulator that was started by the script..."
  adb -s "$DEVICE_NAME" emu kill
fi

echo "[INFO] ✅ Test run complete. Emulator shutdown done. Exiting."
exit 0
