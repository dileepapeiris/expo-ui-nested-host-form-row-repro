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

## What the app shows

The last section has four rows, each with a switch that is on. Only the second one shows the bug:

| Row | What holds the switch |
| --- | --- |
| Withering fans | `Toggle` right in the row |
| **Rolling room** | `RNHostView matchContents` › `View` › **`Host matchContents`** › `Toggle` |
| Drying oven | `RNHostView matchContents` › `View` › `Host` with `{ width: 61, height: 28 }` › `Toggle` |
| Sorting belt | `RNHostView matchContents` › `View` › React Native `Switch` |

## Results

Each run starts from a fresh launch, and the screen is recorded with `xcrun simctl io recordVideo`. The position of
every switch is measured in every frame (see [How it was measured](#how-it-was-measured)).

| App | iOS 27.1 (iPhone Duo) | iOS 26.5 (iPhone 17 Pro Max) |
| --- | --- | --- |
| This app | **3 of 3**: Rolling room enters 98 to 120 px right of its place, cut off at the row's edge, and slides left over about 20 frames. Its handle is missing for the first frames. | 0 of 3: every switch is in place in every frame |
| The reporter's app, unchanged | **3 of 3**: the nested toggle enters 18 to 22 px right of its place and slides left over about 12 frames | 0 of 3 |

In every run the other three switches keep the same column in every frame. On iOS 27.1, run 1 of this app:

| Frame | Withering fans | Rolling room | Drying oven |
| --- | --- | --- | --- |
| 17 | x 904 | x 1022, 124 px wide (cut off) | not in view |
| 20 | x 904 | x 976, 168 px wide (cut off) | x 904 |
| 24 | x 904 | x 942 | x 904 |
| 28 | x 904 | x 918 | x 904 |
| 38 and later | x 904 | x 904 | x 904 |

The width of the handle inside Rolling room is 0 px in frames 17 and 18, then 39 px, about 100 px, and 109 px from
frame 21, the same as the other switches.

## Media

### The grow animation, 5 times slower

iOS 27.1 on the left, iOS 26.5 on the right ([mp4](media/comparison-slowed-5x.mp4)):

![The grow animation on iOS 27.1 and iOS 26.5, 5 times slower](media/comparison-slowed-5x.gif)

### Frame by frame

Frames 16 to 25 on iOS 27.1. Rolling room, the second switch, sticks out past the right edge of its row, then slides
in:

![Frames 16 to 25 on iOS 27.1](media/frames-ios27.png)

Frames 20 to 29 on iOS 26.5. Every switch is in place:

![Frames 20 to 29 on iOS 26.5](media/frames-ios26.png)

### Recordings

Each preview runs from **Open the estate log** to the end of the grow animation. Tap a preview for the full recording.

| Run | iOS 27.1 (iPhone Duo) | iOS 26.5 (iPhone 17 Pro Max) |
| :---: | :---: | :---: |
| 1 | [<img src="media/ios27-run-1.gif" width="240" alt="iOS 27.1, run 1">](media/ios27-run-1.mp4) | [<img src="media/ios26-run-1.gif" width="190" alt="iOS 26.5, run 1">](media/ios26-run-1.mp4) |
| 2 | [<img src="media/ios27-run-2.gif" width="240" alt="iOS 27.1, run 2">](media/ios27-run-2.mp4) | [<img src="media/ios26-run-2.gif" width="190" alt="iOS 26.5, run 2">](media/ios26-run-2.mp4) |
| 3 | [<img src="media/ios27-run-3.gif" width="240" alt="iOS 27.1, run 3">](media/ios27-run-3.mp4) | [<img src="media/ios26-run-3.gif" width="190" alt="iOS 26.5, run 3">](media/ios26-run-3.mp4) |

### All files

| File | What it shows |
| --- | --- |
| [side-by-side.png](media/side-by-side.png) | The same moment on iOS 27.1 and iOS 26.5 |
| [comparison-slowed-5x.mp4](media/comparison-slowed-5x.mp4) / [.gif](media/comparison-slowed-5x.gif) | The grow animation on both, 5 times slower |
| [frames-ios27.png](media/frames-ios27.png) | Frames 16 to 25 on iOS 27.1: Rolling room sticks out to the right, then slides in |
| [frames-ios26.png](media/frames-ios26.png) | Frames 20 to 29 on iOS 26.5: every switch is in place |
| [ios27-run-1.mp4](media/ios27-run-1.mp4), [2](media/ios27-run-2.mp4), [3](media/ios27-run-3.mp4) | Full runs on iOS 27.1 |
| [ios26-run-1.mp4](media/ios26-run-1.mp4), [2](media/ios26-run-2.mp4), [3](media/ios26-run-3.mp4) | Full runs on iOS 26.5 |
| [01-home](media/01-home-ios27.png), [02-half-sheet](media/02-half-sheet-ios27.png), [03-grown](media/03-grown-ios27.png), [04-mid-animation](media/04-mid-animation-ios27.png) | Screenshots on iOS 27.1, with `-ios26` versions for iOS 26.5 |
| [measurements-ios27.txt](media/measurements-ios27.txt), [measurements-ios26.txt](media/measurements-ios26.txt) | Switch positions in every frame of every run of this app |
| [measurements-reporter-app.txt](media/measurements-reporter-app.txt) | The same for the reporter's app |
| [environment.txt](media/environment.txt) | Versions of the tools and packages |

## How it was measured

[`scripts/measure-switches.py`](scripts/measure-switches.py) finds every green switch track in each frame and prints
its rows, columns and width. A switch drawn in place keeps the same columns from frame to frame while the sheet
moves it up.

```sh
ffmpeg -i media/ios27-run-1.mp4 -vf "select='gte(t,4.5)'" -fps_mode passthrough frames/%03d.png
python3 scripts/measure-switches.py frames 720 1048 400
```

The logs in `media/` were measured on the original recordings (1398 x 2034 on the iPhone Duo, 1320 x 2868 on the
iPhone 17 Pro Max). The recordings in `media/` are scaled down to 720 px wide.

## Notes

- The issue was reported on an iPhone 18 Pro with iOS 27.2. On this Mac, the iOS 27.1 runtime only runs the iPhone
  Duo, so that is the iOS 27 device here. Its screen is smaller, which is why this app shows 4 estates on it and 8 on
  the iPhone 17 Pro Max.
- In the reporter's app on the iPhone Duo, only the first two switch rows come into view, and the nested toggle stops
  right at the bottom edge, so its slide is shorter there than in this app.
- Not tested: a device, iOS 27.2, a flick instead of the button, and the change suggested in the issue.

## Likely cause

From the issue: a `matchContents` host learns its size only once SwiftUI has rendered it in a window. A `Form` row
that is created while the sheet animates is first laid out around a 0 x 0 host. When the host then reports its size
through `setStyleSize`, that change is made inside the sheet's animation, so the row's platform view animates from
an empty frame to its real one. That is the slide, and the switch rendering for the first time in that animation is
the growing handle. The fixed-size host is right from the start, so it does neither.

## Workaround

Give the nested `Host` a fixed size in `style`, as the Drying oven row does.
