# React Native CLI Migration Plan for Rick and Morty React Native Project

## Current Situation
- The project is a managed Expo project (see package.json dependencies).
- Running without Expo CLI causes errors due to missing Expo modules and CLI.
- React Native CLI commands fail due to missing dependencies and setup.

## Objective
Migrate the current Expo managed project into a pure React Native CLI project, removing Expo dependencies and making the project runnable via React Native CLI.

## Migration Steps
1. **Create New React Native CLI Project**
   - Run `npx react-native init RickAndMortyRN` to create a new vanilla React Native CLI project.

2. **Copy Source Files**
   - Copy `App.js` and the `components` directory from existing project to new project directory.

3. **Remove Expo Dependencies**
   - Remove all Expo imports from source files (e.g., `expo-status-bar`).
   - Replace Expo components with React Native equivalents (e.g., StatusBar from `react-native`).

4. **Adjust package.json**
   - Use the new React Native CLI-generated `package.json`.
   - Add any additional dependencies required from the original `package.json` that don’t rely on Expo.
   - Remove all Expo-specific dependencies and scripts.

5. **Install Dependencies**
   - Run `npm install` or `yarn` in the new project directory.

6. **Setup Environment**
   - Install Android Studio with SDK and emulator for Android.
   - (Optional) Install Xcode for iOS (macOS only).
   - Set environment variables: ANDROID_HOME, PATH.

7. **Run the App**
   - Use `npx react-native run-android` or `npx react-native run-ios`.
   - Debug and fix any issues related to missing packages or API differences.

## Notes
- The migration will result in a non-Expo pure React Native app.
- Some Expo functionality (such as OTA updates) will be lost unless replaced.
- This approach provides a simpler, CLI-based workflow without Expo CLI dependency.

## Next Steps
- Confirm if you want me to create the new React Native CLI project structure for you now.
- Alternatively, I can generate the migrated App.js and components code for manual integration.

Please confirm how you want to proceed.
