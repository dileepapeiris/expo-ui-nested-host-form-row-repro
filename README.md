# @expo/ui: a nested `<Host matchContents>` in a `Form` row slides in and grows (iOS)

Reproduction for [expo/expo#55955](https://github.com/expo/expo/issues/55955), as a small Ceylon tea estate app.

A `Form` row holds a `Host matchContents` with a `Toggle`, inside an `RNHostView`. When that row first comes into
view while the sheet is animating, the toggle slides in from the right, and its handle grows from nothing. The rows
around it, including the same nested `Host` with a fixed size, are drawn in place.

It reproduces on **iOS 27.1** and not on **iOS 26.5**.

![iOS 27.1 and iOS 26.5 at the same moment of the animation](media/side-by-side.png)

## Versions

| | |
| --- | --- |
| expo | 58.1.5 |
| @expo/ui | 58.2.1 |
| expo-modules-core | 58.2.4 |
| react-native | 0.88.2 |
| Simulators | iPhone Duo, iOS 27.1 · iPhone 17 Pro Max, iOS 26.5 |
| Xcode | 27.3 |
| Build | Release, tested 12/23/26 |

## Run it

```sh
npm install
npx expo run:ios --configuration Release
```

1. Tap **Open the estate log**. The sheet opens at half height, with the switches out of sight.
2. Tap **Grow sheet**, and watch **Rolling room** as the last section comes into view.

The number of estates depends on the screen height, so the switches stay hidden at half height on both a small and a
tall phone.
