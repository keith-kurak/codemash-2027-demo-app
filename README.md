# Agenda — CodeMash 2027 demo app

A small conference agenda app that shows the glow-up from React Native core components to [Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/).

- `main`: built with React Native core components (`View`, `Text`, `Pressable`, `SectionList`, `Switch`, `TextInput`, `Modal`, `Alert`).
- `expo-ui`: the same app built with `@expo/ui` — SwiftUI on iOS and Jetpack Compose on Android.

Compare the branches: `git diff main expo-ui`

## Run it

```sh
bun install
bunx expo start
```

To review a branch on a simulator without a dev server, build it with the `simulator` profile:

```sh
eas build --profile simulator --platform ios
eas build --profile simulator --platform android
```
