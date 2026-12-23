# Prints where each green switch track is in every frame of a folder of PNGs.
#
#   ffmpeg -i run.mp4 -vf "select='gte(t,4.5)'" -fps_mode passthrough frames/%03d.png
#   python3 scripts/measure-switches.py frames <width> <height> <first column to scan>
#
# Each "yA-B xC-D wE" is one switch track: rows A to B, columns C to D, width E.
import glob
import os
import subprocess
import sys

folder, width, height = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
first_column = int(sys.argv[4]) if len(sys.argv) > 4 else 0


def is_track(row, x):
    r, g, b = row[3 * x], row[3 * x + 1], row[3 * x + 2]
    return g > 110 and g - r > 50 and g - b > 25


for frame in sorted(glob.glob(os.path.join(folder, '*.png'))):
    raw = subprocess.run(
        ['ffmpeg', '-loglevel', 'quiet', '-i', frame, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'],
        capture_output=True,
    ).stdout
    tracks, current = [], None
    for y in range(height):
        row = raw[y * width * 3:(y + 1) * width * 3]
        xs = [x for x in range(first_column, width, 2) if is_track(row, x)]
        if len(xs) > 6:
            if current and y == current[1] + 1:
                current[1] = y
                current[2] = min(current[2], xs[0])
                current[3] = max(current[3], xs[-1])
            else:
                if current:
                    tracks.append(current)
                current = [y, y, xs[0], xs[-1]]
        elif current and y > current[1] + 1:
            tracks.append(current)
            current = None
    if current:
        tracks.append(current)
    tracks = [t for t in tracks if t[1] - t[0] >= 4]
    print(os.path.basename(frame), ' '.join(f'y{t[0]}-{t[1]} x{t[2]}-{t[3]} w{t[3] - t[2]}' for t in tracks))
