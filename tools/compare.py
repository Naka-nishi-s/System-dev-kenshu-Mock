"""screenshots/（正解）と shots/（撮影）を同じ倍率にそろえ、左右に並べた画像を shots/compare_*.png に出す。

使い方: python tools/compare.py 02_search
"""
import sys
from PIL import Image

name = sys.argv[1]
ref = Image.open(f'screenshots/{name}.png').convert('RGB')
shot = Image.open(f'shots/{name}.png').convert('RGB')
scale = ref.width / shot.width
shot = shot.resize((ref.width, round(shot.height * scale)), Image.LANCZOS)
h = max(ref.height, shot.height)
out = Image.new('RGB', (ref.width * 2 + 10, h), (255, 0, 255))
out.paste(ref, (0, 0))
out.paste(shot, (ref.width + 10, 0))
out.save(f'shots/compare_{name}.png')
print(f'ref {ref.size} / shot {shot.size} -> shots/compare_{name}.png')
