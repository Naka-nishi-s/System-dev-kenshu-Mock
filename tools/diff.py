"""正解と撮影の画素の差を、縦方向の帯ごとに出す（大きく違う帯を探すため）。

使い方: python tools/diff.py 02_search [帯の高さ]
"""
import sys
from PIL import Image, ImageChops

name = sys.argv[1]
band = int(sys.argv[2]) if len(sys.argv) > 2 else 20
ref = Image.open(f'screenshots/{name}.png').convert('L')
shot = Image.open(f'shots/{name}.png').convert('L')
shot = shot.resize((ref.width, round(shot.height * ref.width / shot.width)), Image.LANCZOS)
h = min(ref.height, shot.height)
d = ImageChops.difference(ref.crop((0, 0, ref.width, h)), shot.crop((0, 0, ref.width, h)))
d.point(lambda v: 255 if v > 40 else 0).save(f'shots/diff_{name}.png')
print('heights ref/shot:', ref.height, shot.height)
for y in range(0, h, band):
    px = d.crop((0, y, ref.width, min(h, y + band))).point(lambda v: 1 if v > 40 else 0)
    n = sum(px.getdata())
    if n > 30:
        print(f'y={y:4d}-{y + band:4d}: {n} px differ')
