#!/usr/bin/env python3
"""MF Stage 74: professional dialogue-video montage generator.

Regenerates videos/<level>-<unit>.mp4 in place (72 files, no new files).
Coverage editing like a human editor: establishing wide -> two-shot ->
speaker close-ups -> over-the-shoulder -> listener reaction, with eased
push-ins/pans, audio-envelope mouth sync, expressive brows/gestures,
karaoke word-highlight FR subtitles + Arabic translation, logo title
and outro cards. No music. Adult cartoon characters, modest dress.
"""
import json, math, os, pathlib, subprocess, sys, wave
from multiprocessing import Pool
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance

SITE = pathlib.Path.home() / 'workspace/mf-site'
WORK = pathlib.Path.home() / 'workspace/mf17-work'
OUT_W, OUT_H, FPS = 960, 540, 24
SW, SH = 1200, 675            # scene canvas (camera crops from this)
TITLE_T, OUTRO_T, GAP = 1.5, 1.9, 0.5

node = r"""
global.window={};const fs=require('fs');
for(const l of ['a1','a2','b1','b2','c1','c2'])eval(fs.readFileSync(process.env.HOME+'/workspace/mf-site/data/deep-'+l+'.js','utf8'));
eval(fs.readFileSync(process.env.HOME+'/workspace/mf-site/data/audio-map.js','utf8'));
eval(fs.readFileSync(process.env.HOME+'/workspace/mf-site/data/meta.js','utf8'));
const out={};
for(const lv of ['A1','A2','B1','B2','C1','C2'])for(let n=1;n<=12;n++){
 const u=window.MF_DEEP[lv][n], m=window.MF_DATA[lv].units[n-1];
 out[lv.toLowerCase()+'-'+n]={level:lv,unit:n,titleAr:m.titleAr,titleFr:m.titleFr,
  lines:u.dialogue.map(d=>({sp:d[0],fr:d[1],ar:d[2],audio:window.MF_AUDIO_MAP[d[1]]||null}))};
}
console.log(JSON.stringify(out));
"""
DATA = json.loads(subprocess.check_output(['node', '-e', node], text=True))

FD = '/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf'
FN = '/usr/share/fonts/truetype/noto/NotoSansArabic-%s.ttf'
def font(sz, bold=True): return ImageFont.truetype(FD % ('-Bold' if bold else ''), sz)
def afont(sz): return ImageFont.truetype(FN % 'Bold', sz)

def dur(p):
    return float(subprocess.check_output(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
         '-of', 'csv=p=0', str(p)], text=True))

def clamp(v, a, b): return max(a, min(b, v))
def ease(x): x = clamp(x, 0, 1); return x * x * (3 - 2 * x)
def lerp(a, b, f): return a + (b - a) * f
def shade(c, f): return tuple(clamp(int(v * f), 0, 255) for v in c)

THEMES = ['cafe', 'home', 'market', 'station', 'office', 'park']
# outfit palettes rotate per unit: (woman blazer, woman skirt, man jacket, man trousers, tie/accent)
OUTFITS = [
    ((146, 44, 66), (84, 40, 58), (38, 58, 96), (52, 58, 78), (196, 60, 60)),
    ((38, 110, 96), (34, 74, 70), (96, 64, 44), (70, 58, 48), (230, 170, 70)),
    ((70, 74, 150), (48, 50, 104), (44, 96, 70), (56, 66, 60), (240, 200, 90)),
    ((168, 96, 40), (110, 64, 40), (74, 52, 96), (60, 52, 80), (90, 180, 200)),
    ((44, 120, 140), (36, 84, 104), (128, 52, 52), (72, 56, 56), (245, 220, 150)),
    ((110, 60, 130), (76, 44, 96), (40, 84, 110), (54, 64, 84), (240, 140, 90)),
]
LEVEL_TINT = {'A1': (255, 244, 224), 'A2': (240, 248, 232), 'B1': (232, 244, 252),
              'B2': (244, 236, 252), 'C1': (252, 238, 232), 'C2': (238, 240, 248)}

# ---------------------------------------------------------------- backgrounds
def paris_window(d, x0, y0, x1, y1, sky_top=(150, 196, 235), sky_bot=(224, 238, 248)):
    h = y1 - y0
    for i in range(24):
        f = i / 23
        d.rectangle([x0, y0 + h * i / 24, x1, y0 + h * (i + 1) / 24 + 1],
                    fill=tuple(int(lerp(sky_top[k], sky_bot[k], f)) for k in range(3)))
    # rooftops
    base = y1 - 6
    cols = [(176, 168, 158), (160, 158, 168), (188, 176, 162), (168, 164, 178)]
    x = x0 - 8
    i = 0
    while x < x1:
        bw = 74 + (i * 41) % 46; bh = 78 + (i * 57) % 92
        d.rectangle([x, base - bh, x + bw, base], fill=cols[i % 4])
        d.polygon([(x - 5, base - bh), (x + bw / 2, base - bh - 30), (x + bw + 5, base - bh)],
                  fill=(86, 92, 122))
        for wy in range(int(base - bh + 14), int(base - 16), 30):
            for wx in range(int(x + 11), int(x + bw - 14), 25):
                d.rectangle([wx, wy, wx + 12, wy + 16], fill=(246, 238, 204))
        x += bw + 9; i += 1
    # Eiffel silhouette
    ex = x0 + (x1 - x0) * 0.72; ey = base
    d.polygon([(ex - 44, ey), (ex - 9, ey - 215), (ex + 9, ey - 215), (ex + 44, ey),
               (ex + 20, ey), (ex, ey - 92), (ex - 20, ey)], fill=(92, 100, 130))
    d.rectangle([ex - 26, ey - 122, ex + 26, ey - 112], fill=(92, 100, 130))
    d.rectangle([ex - 4, ey - 244, ex + 4, ey - 214], fill=(92, 100, 130))

def bookshelf(d, x, y, w, h):
    d.rectangle([x, y, x + w, y + h], fill=(112, 76, 48))
    d.rectangle([x + 8, y + 8, x + w - 8, y + h - 8], fill=(84, 56, 36))
    cols = [(190, 80, 70), (70, 120, 180), (90, 170, 110), (230, 180, 80),
            (150, 90, 170), (220, 130, 80), (80, 160, 170), (200, 90, 120)]
    rows = 3
    for r in range(rows):
        sy = y + 16 + r * (h - 24) // rows
        bx = x + 16
        i = r * 7
        while bx < x + w - 34:
            bw = 17 + (i * 13) % 13; bh = (h - 24) // rows - 26 - (i * 7) % 12
            d.rectangle([bx, sy + (h - 24) // rows - 22 - bh, bx + bw,
                         sy + (h - 24) // rows - 22], fill=cols[i % 8])
            bx += bw + 4; i += 1
        d.rectangle([x + 10, sy + (h - 24) // rows - 22, x + w - 10,
                     sy + (h - 24) // rows - 14], fill=(130, 90, 56))

def plant(d, cx, base, s=1.0, pot=(168, 92, 62)):
    d.polygon([(cx - 26 * s, base - 44 * s), (cx + 26 * s, base - 44 * s),
               (cx + 19 * s, base), (cx - 19 * s, base)], fill=pot)
    d.rectangle([cx - 29 * s, base - 54 * s, cx + 29 * s, base - 42 * s], fill=shade(pot, 0.85))
    for i, ang in enumerate([-0.95, -0.6, -0.28, 0.0, 0.3, 0.62, 0.95]):
        ln = (96 - abs(ang) * 34) * s
        tx, ty = cx + math.sin(ang) * ln, base - 50 * s - math.cos(ang) * ln
        d.polygon([(cx - 7 * s, base - 48 * s), (cx + 7 * s, base - 48 * s), (tx, ty)],
                  fill=(52, 138, 78) if i % 2 else (66, 158, 92))

def framed(d, x, y, w, h, seed=0):
    d.rectangle([x, y, x + w, y + h], fill=(96, 70, 48))
    d.rectangle([x + 7, y + 7, x + w - 7, y + h - 7], fill=(226, 233, 240))
    d.ellipse([x + w * 0.58, y + 16, x + w * 0.58 + 34, y + 50], fill=(240, 190, 90))
    d.polygon([(x + 10, y + h - 10), (x + w * 0.42, y + h * 0.38), (x + w * 0.68, y + h - 10)],
              fill=(96, 118, 158))
    d.polygon([(x + w * 0.4, y + h - 10), (x + w * 0.72, y + h * 0.52), (x + w - 10, y + h - 10)],
              fill=(70, 92, 132))

def pendant(d, cx, top=0, drop=86):
    d.line([cx, top, cx, top + drop], fill=(70, 66, 72), width=4)
    d.polygon([(cx - 34, top + drop + 34), (cx + 34, top + drop + 34), (cx + 13, top + drop),
               (cx - 13, top + drop)], fill=(52, 62, 92))
    d.ellipse([cx - 11, top + drop + 28, cx + 11, top + drop + 46], fill=(255, 222, 140))

def floor_boards(d, y0, col=(178, 146, 112)):
    d.rectangle([0, y0, SW, SH], fill=col)
    for i, y in enumerate(range(y0, SH, 34)):
        d.line([0, y, SW, y], fill=shade(col, 0.86), width=3)
    for x in range(-80, SW, 150):
        d.line([x, SH, x + 130, y0], fill=(0, 0, 0, 18), width=3)

def base_scene(theme, level):
    img = Image.new('RGB', (SW, SH), (238, 230, 216))
    d = ImageDraw.Draw(img, 'RGBA')
    if theme == 'cafe':
        d.rectangle([0, 0, SW, 560], fill=(242, 234, 218))
        paris_window(d, 392, 44, 1006, 470)
        d.rectangle([392, 44, 1006, 470], outline=(250, 248, 244), width=14)
        d.line([699, 44, 699, 470], fill=(250, 248, 244), width=10)
        d.line([392, 258, 1006, 258], fill=(250, 248, 244), width=8)
        d.rectangle([352, 30, 392, 486], fill=(54, 74, 128))     # curtains
        d.rectangle([1006, 30, 1046, 486], fill=(54, 74, 128))
        for cx in (372, 1026):
            for i in range(4):
                d.line([cx - 14 + i * 9, 36, cx - 14 + i * 9, 480], fill=(40, 56, 100), width=3)
        bookshelf(d, 36, 120, 250, 380)
        framed(d, 1066, 110, 112, 142); framed(d, 1066, 282, 112, 112, 1)
        pendant(d, 210); pendant(d, 990)
        floor_boards(d, 540, (186, 152, 114))
        plant(d, 322, 586, 1.05); plant(d, 1086, 592, 0.9)
        # cafe table centre
        d.ellipse([512, 508, 688, 540], fill=(122, 82, 52))
        d.ellipse([512, 500, 688, 532], fill=(148, 102, 66))
        d.rectangle([592, 532, 608, 618], fill=(96, 64, 42))
        d.ellipse([548, 612, 652, 630], fill=(96, 64, 42))
    elif theme == 'home':
        d.rectangle([0, 0, SW, 556], fill=(240, 226, 204))
        d.rectangle([0, 0, SW, 64], fill=(228, 210, 182))
        paris_window(d, 76, 92, 420, 430, (170, 210, 240), (238, 240, 226))
        d.rectangle([76, 92, 420, 430], outline=(252, 250, 246), width=12)
        d.line([248, 92, 248, 430], fill=(252, 250, 246), width=8)
        d.rectangle([48, 76, 82, 452], fill=(176, 92, 74)); d.rectangle([414, 76, 448, 452], fill=(176, 92, 74))
        framed(d, 880, 96, 190, 150); framed(d, 1096, 110, 84, 110, 1)
        # sofa behind characters
        d.rounded_rectangle([430, 408, 880, 560], 26, fill=(96, 128, 142))
        d.rounded_rectangle([430, 376, 880, 462], 26, fill=(108, 142, 156))
        for sx in (560, 735):
            d.line([sx, 388, sx, 548], fill=(84, 112, 126), width=5)
        d.rounded_rectangle([462, 428, 552, 500], 14, fill=(232, 176, 92))
        d.rounded_rectangle([756, 428, 846, 500], 14, fill=(206, 110, 96))
        floor_boards(d, 540, (196, 162, 124))
        d.ellipse([330, 576, 900, 664], fill=(172, 84, 78))
        d.ellipse([370, 588, 860, 652], fill=(190, 102, 92))
        # floor lamp
        d.line([1018, 300, 1018, 590], fill=(90, 80, 70), width=7)
        d.polygon([(978, 302), (1058, 302), (1038, 228), (998, 228)], fill=(246, 214, 150))
        plant(d, 1120, 600, 1.1)
        bookshelf(d, 486, 84, 300, 210)
    elif theme == 'market':
        paris_window(d, 0, 0, SW, 470, (140, 198, 238), (226, 242, 248))
        d.rectangle([0, 470, SW, SH], fill=(196, 182, 160))
        for x in range(-60, SW, 130):
            d.line([x, SH, x + 90, 470], fill=(0, 0, 0, 22), width=4)
        # stall
        d.rectangle([330, 330, 870, 540], fill=(150, 108, 70))
        d.rectangle([330, 330, 870, 356], fill=(128, 90, 58))
        for i in range(12):
            c = (52, 140, 92) if i % 2 == 0 else (248, 244, 230)
            d.polygon([(318 + i * 47, 330), (365 + i * 47, 330), (352 + i * 47, 268),
                       (331 + i * 47, 268)], fill=c)
        d.rectangle([318, 330, 882, 344], fill=(0, 0, 0, 40))
        fruits = [(232, 92, 62), (246, 182, 64), (124, 192, 92), (204, 72, 92), (248, 140, 70)]
        for i, c in enumerate(fruits):
            cx = 362 + i * 102
            d.rectangle([cx, 452, cx + 88, 522], fill=(176, 130, 84), outline=(126, 90, 54), width=3)
            for k in range(5):
                d.ellipse([cx + 6 + k * 16, 428 + (k % 2) * 8, cx + 26 + k * 16, 452 + (k % 2) * 8], fill=c)
        d.rounded_rectangle([520, 196, 680, 244], 10, fill=(250, 242, 218), outline=(150, 110, 70), width=4)
        d.text((600, 220), 'MARCHÉ', font=font(30), fill=(90, 64, 40), anchor='mm')
        plant(d, 170, 610, 1.25); plant(d, 1040, 610, 1.25)
    elif theme == 'station':
        d.rectangle([0, 0, SW, 500], fill=(214, 220, 230))
        paris_window(d, 830, 60, 1150, 360)
        d.rectangle([830, 60, 1150, 360], outline=(246, 248, 250), width=12)
        d.rectangle([0, 500, SW, SH], fill=(168, 170, 178))
        d.rectangle([0, 500, SW, 522], fill=(240, 196, 72))       # safety line
        for x in range(0, SW, 90):
            d.line([x, 522, x - 40, SH], fill=(0, 0, 0, 20), width=4)
        d.rounded_rectangle([356, 84, 700, 152], 14, fill=(36, 62, 130))
        d.text((528, 118), 'GARE  ·  PARIS', font=font(38), fill=(255, 255, 255), anchor='mm')
        # clock
        d.ellipse([120, 84, 216, 180], fill=(252, 252, 252), outline=(60, 72, 100), width=7)
        for a in range(12):
            ang = a * math.pi / 6
            d.line([168 + math.sin(ang) * 36, 132 - math.cos(ang) * 36,
                    168 + math.sin(ang) * 43, 132 - math.cos(ang) * 43], fill=(60, 72, 100), width=4)
        d.line([168, 132, 168 + 20, 132 - 14], fill=(40, 48, 72), width=6)
        d.line([168, 132, 168 - 6, 132 - 34], fill=(40, 48, 72), width=5)
        # pillars + bench
        for px in (286, 762):
            d.rectangle([px, 0, px + 34, 512], fill=(150, 158, 172))
            d.rectangle([px, 0, px + 10, 512], fill=(172, 180, 194))
        d.rectangle([430, 478, 770, 494], fill=(140, 96, 62))
        d.rectangle([430, 446, 770, 460], fill=(140, 96, 62))
        for bx in (452, 730):
            d.rectangle([bx, 494, bx + 14, 540], fill=(90, 92, 100))
        plant(d, 120, 606, 1.0)
    elif theme == 'office':
        d.rectangle([0, 0, SW, 556], fill=(228, 236, 244))
        paris_window(d, 60, 52, 1140, 440, (158, 204, 238), (232, 242, 250))
        d.rectangle([60, 52, 1140, 440], outline=(248, 250, 252), width=14)
        for vx in (330, 600, 870):
            d.line([vx, 52, vx, 440], fill=(248, 250, 252), width=10)
        d.line([60, 246, 1140, 246], fill=(248, 250, 252), width=8)
        # whiteboard right
        d.rectangle([916, 150, 1146, 360], fill=(252, 253, 253), outline=(140, 152, 168), width=5)
        for i, bh in enumerate([52, 84, 66, 112]):
            d.rectangle([946 + i * 48, 330 - bh, 978 + i * 48, 330],
                        fill=[(70, 130, 200), (90, 180, 120), (240, 180, 80), (220, 100, 90)][i])
        d.line([940, 330, 1128, 330], fill=(120, 130, 145), width=4)
        floor_boards(d, 540, (172, 178, 188))
        # desk centre with laptop + papers
        d.rectangle([452, 512, 748, 532], fill=(120, 92, 66))
        d.rectangle([472, 532, 488, 612], fill=(96, 72, 50)); d.rectangle([712, 532, 728, 612], fill=(96, 72, 50))
        d.rectangle([552, 448, 648, 514], fill=(52, 60, 78))
        d.rectangle([560, 456, 640, 506], fill=(150, 200, 235))
        d.polygon([(540, 514), (660, 514), (676, 530), (524, 530)], fill=(70, 78, 96))
        d.rectangle([466, 496, 528, 514], fill=(252, 252, 250))
        plant(d, 150, 606, 1.15); plant(d, 1066, 606, 1.0)
        pendant(d, 300); pendant(d, 900)
    else:  # park
        paris_window(d, 0, 0, SW, 486, (138, 202, 240), (224, 244, 236))
        d.rectangle([0, 470, SW, SH], fill=(104, 172, 96))
        d.rectangle([0, 470, SW, 492], fill=(92, 158, 84))
        d.polygon([(470, SH), (560, 486), (660, 486), (760, SH)], fill=(216, 198, 166))
        for tx, s in [(150, 1.25), (330, 0.95), (920, 1.0), (1080, 1.3)]:
            d.rectangle([tx - 11 * s, 470 - 130 * s, tx + 11 * s, 486], fill=(112, 78, 50))
            for ox, oy, r in [(0, -196, 86), (-58, -150, 62), (58, -150, 62), (0, -128, 70)]:
                d.ellipse([tx + (ox - r) * s, 470 + (oy - r * 0.82) * s,
                           tx + (ox + r) * s, 470 + (oy + r * 0.82) * s],
                          fill=(66, 152, 82) if (ox + oy) % 2 else (80, 168, 94))
        # bench
        d.rectangle([478, 500, 722, 516], fill=(140, 96, 62))
        d.rectangle([478, 468, 722, 482], fill=(150, 104, 68))
        for bx in (496, 688):
            d.rectangle([bx, 516, bx + 14, 556], fill=(84, 88, 96))
        for i in range(46):  # grass tufts / flowers
            gx = (i * 173) % SW; gy = 512 + (i * 61) % 150
            d.line([gx, gy, gx - 4, gy - 13], fill=(70, 146, 76), width=3)
            d.line([gx + 5, gy, gx + 9, gy - 12], fill=(84, 162, 88), width=3)
            if i % 5 == 0:
                d.ellipse([gx - 4, gy - 20, gx + 5, gy - 11],
                          fill=[(240, 150, 170), (250, 214, 110), (250, 250, 250)][i % 3])
    # soft level tint wash
    tint = Image.new('RGB', (SW, SH), LEVEL_TINT[level])
    img = Image.blend(img, tint, 0.07)
    return img

# ---------------------------------------------------------------- characters
def limb(d, pts, widths, col):
    for (x1, y1), (x2, y2), w in zip(pts, pts[1:], widths):
        d.line([x1, y1, x2, y2], fill=col, width=int(w))
        d.ellipse([x1 - w / 2, y1 - w / 2, x1 + w / 2, y1 + w / 2], fill=col)
    x, y = pts[-1]; w = widths[-1]
    d.ellipse([x - w / 2, y - w / 2, x + w / 2, y + w / 2], fill=col)

def draw_person(d, cx, ground, female, outfit, skin, hair, *, t, phase, facing,
                speaking, mouth, gesture, emotion, look, nod, walk=0.0, wave=False,
                shrug=0.0, head_shake=0.0, lean=0.0):
    """Adult cartoon person, ~370px tall in scene coords. facing: +1 right / -1 left.
    look: -1..1 eye direction; mouth: 0..1 openness; gesture: name or None."""
    blazer, skirt_c, jacket, trousers, accent = outfit
    top = blazer if female else jacket
    bob = (abs(math.sin(t * 9 + phase)) * 3.2 * mouth if speaking
           else math.sin(t * 1.7 + phase) * 1.6)
    walk_bob = abs(math.sin(t * 10 + phase)) * 6 if walk > 0 else 0
    gy = ground - bob - walk_bob
    hip_y, sh_y = gy - 168, gy - 272
    cx = cx + lean * facing
    # soft shadow
    d.ellipse([cx - 62, ground - 12, cx + 62, ground + 8], fill=(0, 0, 0, 46))
    # legs
    swing = math.sin(t * 10 + phase) * 30 * walk
    if female:  # long skirt + lower legs
        for sgn in (-1, 1):
            fx = cx + sgn * 20 + swing * sgn
            limb(d, [(cx + sgn * 13, gy - 96), (fx, gy - 8)], [19, 15], skin)
            d.ellipse([fx - 15, gy - 11, fx + 17, gy + 2], fill=(58, 44, 50))
        d.polygon([(cx - 40, hip_y - 6), (cx + 40, hip_y - 6),
                   (cx + 56, gy - 74), (cx - 56, gy - 74)], fill=skirt_c)
        d.rectangle([cx - 56, gy - 82, cx + 56, gy - 72], fill=shade(skirt_c, 0.8))
    else:
        for sgn in (-1, 1):
            fx = cx + sgn * 24 + swing * sgn
            knee = (cx + sgn * 19 + swing * sgn * 0.45, gy - 86)
            limb(d, [(cx + sgn * 15, hip_y), knee, (fx, gy - 10)], [27, 21], trousers)
            d.ellipse([fx - 17, gy - 12, fx + 20, gy + 2], fill=(44, 40, 42))
    # back arm (far side, darker)
    sh_b = (cx - facing * 40, sh_y + 16 - shrug * 8)
    if gesture == 'both' and speaking:
        g = math.sin(t * 5.2 + phase)
        el_b = (sh_b[0] - facing * 34, sh_b[1] + 52)
        ha_b = (el_b[0] - facing * 6, el_b[1] - 34 - g * 12)
    elif gesture == 'shrug' and speaking:
        el_b = (sh_b[0] - facing * 40, sh_b[1] + 40)
        ha_b = (el_b[0] - facing * 16, el_b[1] - 26 + math.sin(t * 6 + phase) * 5)
    else:
        sway = math.sin(t * (10 if walk else 1.9) + phase) * (22 * walk + 3)
        el_b = (sh_b[0] - facing * 12 + sway * 0.4, sh_b[1] + 66)
        ha_b = (el_b[0] - facing * 4 + sway, el_b[1] + 58)
    limb(d, [sh_b, el_b, ha_b], [25, 19], shade(top, 0.78))
    d.ellipse([ha_b[0] - 11, ha_b[1] - 11, ha_b[0] + 11, ha_b[1] + 11], fill=shade(skin, 0.92))
    # torso
    d.polygon([(cx - 46, sh_y), (cx + 46, sh_y), (cx + 40, hip_y + 16), (cx - 40, hip_y + 16)], fill=top)
    d.ellipse([cx - 46, sh_y - 14, cx + 46, sh_y + 22], fill=top)
    if female:
        d.polygon([(cx - 17, sh_y + 4), (cx + 17, sh_y + 4), (cx + 10, hip_y + 8), (cx - 10, hip_y + 8)],
                   fill=(250, 246, 238))
        d.polygon([(cx - 40, sh_y + 2), (cx - 14, sh_y + 6), (cx - 24, sh_y + 74), (cx - 42, sh_y + 60)],
                  fill=shade(top, 0.86))
        d.polygon([(cx + 40, sh_y + 2), (cx + 14, sh_y + 6), (cx + 24, sh_y + 74), (cx + 42, sh_y + 60)],
                  fill=shade(top, 0.86))
        d.ellipse([cx - 8, sh_y + 34, cx + 8, sh_y + 50], fill=(238, 196, 92))  # brooch
        d.rectangle([cx - 41, hip_y + 2, cx + 41, hip_y + 14], fill=shade(skirt_c, 0.75))
    else:
        d.polygon([(cx - 16, sh_y + 2), (cx + 16, sh_y + 2), (cx + 9, hip_y + 10), (cx - 9, hip_y + 10)],
                   fill=(248, 249, 251))
        d.polygon([(cx - 42, sh_y), (cx - 13, sh_y + 4), (cx - 26, sh_y + 80), (cx - 44, sh_y + 64)],
                  fill=shade(top, 0.85))
        d.polygon([(cx + 42, sh_y), (cx + 13, sh_y + 4), (cx + 26, sh_y + 80), (cx + 44, sh_y + 64)],
                  fill=shade(top, 0.85))
        d.polygon([(cx - 7, sh_y + 6), (cx + 7, sh_y + 6), (cx + 4, sh_y + 22), (cx - 4, sh_y + 22)], fill=accent)
        d.polygon([(cx - 5, sh_y + 22), (cx + 5, sh_y + 22), (cx + 7, sh_y + 86), (cx, sh_y + 100),
                   (cx - 7, sh_y + 86)], fill=accent)
        d.rectangle([cx - 41, hip_y + 4, cx + 41, hip_y + 16], fill=(52, 44, 40))
        d.rectangle([cx - 9, hip_y + 5, cx + 9, hip_y + 15], fill=(216, 188, 110))
    # front arm + gesture
    sh_f = (cx + facing * 40, sh_y + 16 - shrug * 8)
    g = math.sin(t * 5.4 + phase)
    if wave:
        el_f = (sh_f[0] + facing * 30, sh_f[1] - 34)
        ha_f = (el_f[0] + facing * 8 + math.sin(t * 9 + phase) * 13, el_f[1] - 52)
    elif speaking and gesture == 'wave':
        el_f = (sh_f[0] + facing * 30, sh_f[1] - 30)
        ha_f = (el_f[0] + facing * 6 + math.sin(t * 9 + phase) * 12, el_f[1] - 48)
    elif speaking and gesture in ('explain', 'both'):
        el_f = (sh_f[0] + facing * 36, sh_f[1] + 48)
        ha_f = (el_f[0] + facing * 30, el_f[1] - 30 + g * 17)
    elif speaking and gesture == 'point':
        el_f = (sh_f[0] + facing * 42, sh_f[1] + 26)
        ha_f = (el_f[0] + facing * 46, el_f[1] - 12 + g * 6)
    elif speaking and gesture == 'shrug':
        el_f = (sh_f[0] + facing * 42, sh_f[1] + 40)
        ha_f = (el_f[0] + facing * 18, el_f[1] - 28 - g * 6)
    elif speaking and gesture == 'palm':
        el_f = (sh_f[0] + facing * 34, sh_f[1] + 54)
        ha_f = (el_f[0] + facing * 20, el_f[1] - 44 + g * 8)
    elif speaking and gesture == 'thumb':
        el_f = (sh_f[0] + facing * 34, sh_f[1] + 52)
        ha_f = (el_f[0] + facing * 12, el_f[1] - 42)
    elif speaking and gesture == 'cup':
        el_f = (sh_f[0] + facing * 30, sh_f[1] + 58)
        ha_f = (el_f[0] + facing * 30, el_f[1] - 16 + g * 4)
    elif speaking:  # gentle beat gesture
        el_f = (sh_f[0] + facing * 32, sh_f[1] + 56)
        ha_f = (el_f[0] + facing * 24, el_f[1] - 18 + g * 11)
    else:
        sway = math.sin(t * (10 if walk else 1.9) + phase + 2.6) * (22 * walk + 3)
        el_f = (sh_f[0] + facing * 13 + sway * 0.4, sh_f[1] + 66)
        ha_f = (el_f[0] + facing * 5 + sway, el_f[1] + 58)
    limb(d, [sh_f, el_f, ha_f], [26, 20], top)
    # hand (+ thumb / cup)
    d.ellipse([ha_f[0] - 12, ha_f[1] - 12, ha_f[0] + 12, ha_f[1] + 12], fill=skin)
    if gesture == 'thumb' and speaking:
        d.rounded_rectangle([ha_f[0] - 5, ha_f[1] - 30, ha_f[0] + 6, ha_f[1] - 8], 5, fill=skin)
    if gesture == 'cup' and speaking:
        d.rectangle([ha_f[0] - 13, ha_f[1] - 26, ha_f[0] + 13, ha_f[1] - 4],
                    fill=(250, 250, 248), outline=(170, 170, 170), width=2)
        d.arc([ha_f[0] + 8, ha_f[1] - 22, ha_f[0] + 24, ha_f[1] - 8], -80, 90, fill=(170, 170, 170), width=3)
        d.ellipse([ha_f[0] - 13, ha_f[1] - 29, ha_f[0] + 13, ha_f[1] - 22], fill=(122, 80, 52))
    # neck + head
    tilt = (math.sin(t * 2.2 + phase) * 2.2 if speaking else math.sin(t * 1.3 + phase) * 1.4)
    hx = cx + facing * 4 + tilt + head_shake
    hy = sh_y - 52 + nod + (math.sin(t * 7 + phase) * 2.4 * mouth if speaking else 0)
    d.rectangle([hx - 11, hy + 30, hx + 11, sh_y + 8], fill=shade(skin, 0.9))
    if female:  # long hair behind shoulders
        d.rounded_rectangle([hx - 44, hy - 40, hx - 22, hy + 118], 12, fill=hair)
        d.rounded_rectangle([hx + 22, hy - 40, hx + 44, hy + 118], 12, fill=hair)
        for sgn in (-1, 1):
            d.ellipse([hx + sgn * 33 - 11, hy + 104, hx + sgn * 33 + 11, hy + 128], fill=hair)
    d.ellipse([hx - 36, hy - 42, hx + 36, hy + 42], fill=skin)          # face
    d.ellipse([hx - 41, hy - 6, hx - 31, hy + 12], fill=skin)           # ears
    d.ellipse([hx + 31, hy - 6, hx + 41, hy + 12], fill=skin)
    if female:
        for sgn in (-1, 1):
            d.ellipse([hx + sgn * 36 - 5, hy + 12, hx + sgn * 36 + 5, hy + 24], fill=(240, 200, 96))
    if not female:  # beard
        d.pieslice([hx - 34, hy - 14, hx + 34, hy + 46], 8, 172, fill=hair)
        d.ellipse([hx - 21, hy + 4, hx + 21, hy + 34], fill=skin)
    # hair top
    d.pieslice([hx - 38, hy - 48, hx + 38, hy + 8], 180, 360, fill=hair)
    d.rectangle([hx - 38, hy - 26, hx + 38, hy - 14], fill=hair)
    if female:
        d.polygon([(hx - 38, hy - 24), (hx + 6, hy - 44), (hx + 38, hy - 30), (hx + 38, hy - 14),
                   (hx - 38, hy - 14)], fill=shade(hair, 1.12))
    else:
        d.rectangle([hx - 38, hy - 30, hx - 30, hy - 2], fill=hair)
        d.rectangle([hx + 30, hy - 30, hx + 38, hy - 2], fill=hair)
    # cheeks
    for sgn in (-1, 1):
        d.ellipse([hx + sgn * 21 - 8, hy + 10, hx + sgn * 21 + 8, hy + 20], fill=(244, 168, 150, 90))
    # eyes
    blink = ((t + phase) % 3.7) < 0.11
    look_x = look * 4.5
    for sgn in (-1, 1):
        ex = hx + sgn * 15 + facing * 2
        if blink or emotion == 'happy' and not speaking:
            d.arc([ex - 7, hy - 6, ex + 7, hy + 6], 200, 340, fill=(46, 38, 36), width=3)
        else:
            d.ellipse([ex - 7.5, hy - 8, ex + 7.5, hy + 5], fill=(252, 252, 252))
            d.ellipse([ex - 3.6 + look_x, hy - 6.5, ex + 3.6 + look_x, hy + 3.5], fill=(52, 40, 34))
            d.ellipse([ex - 1 + look_x, hy - 5, ex + 2.4 + look_x, hy - 1.6], fill=(255, 255, 255))
            d.arc([ex - 7.5, hy - 9, ex + 7.5, hy + 5], 180, 355, fill=(70, 54, 46), width=2)
    # brows by emotion
    raise_ = 6 if emotion == 'question' else (3 if emotion in ('happy', 'surprise') else 0)
    slant = 4 if emotion == 'serious' else 0
    for sgn in (-1, 1):
        bx = hx + sgn * 15 + facing * 2
        d.line([bx - 9, hy - 16 - raise_ + slant * (1 if sgn < 0 else -0.4),
                bx + 9, hy - 17 - raise_ + slant * (-0.4 if sgn < 0 else 1)],
               fill=shade(hair, 0.85), width=4)
    # nose
    d.line([hx + facing * 3, hy + 2, hx + facing * 6, hy + 11], fill=shade(skin, 0.78), width=3)
    # mouth
    mx = hx + facing * 3
    if speaking and mouth > 0.06:
        mh = 4 + mouth * 15; mw = 10 + mouth * 5
        d.ellipse([mx - mw, hy + 20 - mh / 2, mx + mw, hy + 20 + mh / 2], fill=(122, 52, 48))
        d.ellipse([mx - mw * 0.62, hy + 20 + mh * 0.08, mx + mw * 0.62, hy + 20 + mh / 2],
                  fill=(196, 104, 100))
        if mh > 13:
            d.rectangle([mx - mw * 0.8, hy + 20 - mh / 2, mx + mw * 0.8, hy + 20 - mh / 2 + 4],
                        fill=(252, 252, 250))
    elif emotion in ('happy', 'question') or not speaking:
        w = 13 if emotion == 'happy' else 10
        d.arc([mx - w, hy + 12, mx + w, hy + 30], 18, 162, fill=(140, 72, 62), width=4)
        if emotion == 'happy':
            d.pieslice([mx - w, hy + 12, mx + w, hy + 30], 18, 162, fill=(150, 70, 62))
            d.rectangle([mx - w + 3, hy + 19, mx + w - 3, hy + 23], fill=(252, 252, 250))
    else:
        d.line([mx - 8, hy + 22, mx + 8, hy + 22], fill=(140, 72, 62), width=4)

def ots_foreground(female, outfit, hair, skin, side):
    """Blurred back-of-head/shoulder for over-the-shoulder shots."""
    layer = Image.new('RGBA', (OUT_W, OUT_H), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    cx = OUT_W - 66 if side == 'right' else 66
    top = outfit[0] if female else outfit[2]
    d.ellipse([cx - 190, OUT_H - 128, cx + 190, OUT_H + 130], fill=top + (255,))
    if female:
        d.rounded_rectangle([cx - 84, OUT_H - 330, cx + 84, OUT_H - 60], 42, fill=hair + (255,))
    d.ellipse([cx - 72, OUT_H - 338, cx + 72, OUT_H - 182], fill=hair + (255,))
    d.ellipse([cx - 78, OUT_H - 252, cx - 58, OUT_H - 214], fill=skin + (255,))
    d.ellipse([cx + 58, OUT_H - 252, cx + 78, OUT_H - 214], fill=skin + (255,))
    return layer.filter(ImageFilter.GaussianBlur(7))

# ---------------------------------------------------------------- subtitles
def wrap_words(words, fnt, max_w, draw):
    lines, cur = [], []
    for w in words:
        trial = cur + [w]
        if draw.textlength(' '.join(trial), font=fnt) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur); cur = [w]
    if cur: lines.append(cur)
    return lines

def subtitle_bars(fr, ar, speaker):
    """Pre-render one bar image per karaoke word state (incl. none/all)."""
    probe = ImageDraw.Draw(Image.new('RGB', (8, 8)))
    words = fr.split()
    size = 31
    while size > 19:
        fnt = font(size)
        lines = wrap_words(words, fnt, 742, probe)
        if len(lines) <= 2 and all(probe.textlength(' '.join(l), font=fnt) <= 742 for l in lines):
            break
        size -= 2
    fnt = font(size)
    lines = wrap_words(words, fnt, 742, probe)
    asize = 29
    while asize > 18 and probe.textlength(ar, font=afont(asize), direction='rtl', language='ar') > 742:
        asize -= 2
    af = afont(asize)
    fr_h = len(lines) * (size + 7)
    bar_h = 26 + fr_h + asize + 16
    # word index ranges per line
    ranges, idx = [], 0
    for l in lines:
        ranges.append((idx, idx + len(l))); idx += len(l)
    bars = []
    for active in range(-1, len(words)):
        bar = Image.new('RGBA', (OUT_W, bar_h + 14), (0, 0, 0, 0))
        d = ImageDraw.Draw(bar)
        d.rounded_rectangle([12, 6, OUT_W - 12, bar_h + 6], 18, fill=(10, 16, 34, 228))
        d.rounded_rectangle([12, 6, OUT_W - 12, 11], 3, fill=(238, 196, 92, 255))
        chip = 'Elle' if speaker == 'A' else 'Lui'
        d.rounded_rectangle([28, 22, 102, 56], 10, fill=(238, 196, 92, 255))
        d.text((65, 39), chip, font=font(21), fill=(24, 28, 48), anchor='mm')
        y = 20
        for li, line in enumerate(lines):
            x = 122
            for wi, w in enumerate(line):
                gi = ranges[li][0] + wi
                col = (255, 214, 110) if gi == active else ((196, 206, 224) if gi < active else (255, 255, 255))
                d.text((x, y), w, font=fnt, fill=col)
                ww = d.textlength(w, font=fnt)
                if gi == active:
                    d.rounded_rectangle([x, y + size + 3, x + ww, y + size + 7], 2, fill=(255, 214, 110))
                x += ww + d.textlength(' ', font=fnt)
            y += size + 7
        d.text((OUT_W - 34, y + 2), ar, font=af, fill=(255, 226, 160),
               anchor='ra', direction='rtl', language='ar')
        bars.append(bar)
    return bars  # bars[0] = no word, bars[i+1] = word i active

def word_times(fr, dur_s):
    words = fr.split()
    weights = [len(w) + (3.0 if w[-1] in '.!?؟' else 1.6 if w[-1] in ',;:' else 0.7) for w in words]
    total = sum(weights); t, out = 0.0, []
    for wgt in weights:
        out.append(t); t += dur_s * wgt / total
    return out

# ---------------------------------------------------------------- cards
LOGO = None
def logo_img(h):
    global LOGO
    if LOGO is None:
        LOGO = Image.open(SITE / 'assets/logo-mf-book.png').convert('RGBA')
    w = int(LOGO.width * h / LOGO.height)
    return LOGO.resize((w, h), Image.BILINEAR)

def title_card(scene_img, meta, f):
    """f: 0..1 progress. Blurred dim scene + logo + titles, gold rule grows.
    scene_img must already be blurred+dimmed (cached by caller)."""
    img = scene_img.copy()
    img = img.convert('RGBA')
    d = ImageDraw.Draw(img)
    a = int(255 * ease(min(1, f * 1.6)))
    lg = logo_img(150)
    tmp = Image.new('RGBA', img.size, (0, 0, 0, 0))
    tmp.alpha_composite(lg, ((OUT_W - lg.width) // 2, 34 - int(14 * (1 - ease(f)))))
    td = ImageDraw.Draw(tmp)
    rule_w = int(430 * ease(clamp(f * 1.5, 0, 1)))
    td.rounded_rectangle([(OUT_W - rule_w) // 2, 206, (OUT_W + rule_w) // 2, 211], 3,
                         fill=(238, 196, 92, 255))
    td.text((OUT_W / 2, 228), f"{meta['level']} · Unité {meta['unit']}", font=font(34),
            fill=(255, 226, 160, 255), anchor='ma')
    td.text((OUT_W / 2, 282), meta['titleAr'], font=afont(40), fill=(255, 255, 255, 255),
            anchor='ma', direction='rtl', language='ar')
    td.text((OUT_W / 2, 358), meta['titleFr'], font=font(27, bold=False),
            fill=(214, 224, 240, 255), anchor='ma')
    td.text((OUT_W / 2, 402), 'Dialogue en situation', font=font(24),
            fill=(255, 255, 255, 255), anchor='ma')
    td.text((OUT_W / 2, 438), 'حوار موقف: اسمع وكرر بصوت عالي', font=afont(25),
            fill=(255, 226, 160, 255), anchor='ma', direction='rtl', language='ar')
    if a < 255:
        tmp.putalpha(tmp.getchannel('A').point(lambda v: v * a // 255))
    img.alpha_composite(tmp)
    return img.convert('RGB')

def outro_overlay(img, meta, f):
    img = img.convert('RGBA')
    dim = Image.new('RGBA', img.size, (8, 12, 28, int(168 * ease(f))))
    img.alpha_composite(dim)
    tmp = Image.new('RGBA', img.size, (0, 0, 0, 0))
    lg = logo_img(128)
    tmp.alpha_composite(lg, ((OUT_W - lg.width) // 2, 66))
    td = ImageDraw.Draw(tmp)
    td.text((OUT_W / 2, 222), 'Bravo !', font=font(46), fill=(255, 255, 255, 255), anchor='ma')
    td.text((OUT_W / 2, 286), 'أحسنت! كرر الحوار بصوت عالي', font=afont(34),
            fill=(255, 226, 160, 255), anchor='ma', direction='rtl', language='ar')
    td.text((OUT_W / 2, 348), f"MF · {meta['level']} · Unité {meta['unit']} · {meta['titleFr']}",
            font=font(23, bold=False), fill=(214, 224, 240, 255), anchor='ma')
    rule_w = int(360 * ease(f))
    td.rounded_rectangle([(OUT_W - rule_w) // 2, 398, (OUT_W + rule_w) // 2, 403], 3,
                         fill=(238, 196, 92, 255))
    a = int(255 * ease(min(1, f * 1.7)))
    if a < 255:
        tmp.putalpha(tmp.getchannel('A').point(lambda v: v * a // 255))
    img.alpha_composite(tmp)
    return img.convert('RGB')

# ---------------------------------------------------------------- montage
def emotion_gesture(fr, i, n, theme):
    low = fr.lower()
    if '?' in fr: emo = 'question'
    elif '!' in fr or any(w in low for w in ('merci', 'bravo', 'bonjour', 'bon appétit', 'super', 'parfait')):
        emo = 'happy'
    elif any(w in low for w in ('non', 'mais', 'pourtant', 'hélas', 'malheureusement')):
        emo = 'serious'
    else: emo = 'neutral'
    if i == 0 and any(w in low for w in ('bonjour', 'salut', 'bonsoir')): ges = 'wave'
    elif '?' in fr: ges = 'shrug' if i % 2 else 'palm'
    elif any(w in low for w in ('merci', 'bravo', 'parfait', 'excellent')) or i == n - 1: ges = 'thumb'
    elif theme == 'cafe' and i % 4 == 2: ges = 'cup'
    elif i % 4 == 1: ges = 'both'
    elif i % 4 == 3: ges = 'point'
    else: ges = 'explain'
    return emo, ges

def shot_plan(lines, durs, seed):
    """Return per-line shot kind. Classic dialogue coverage."""
    plan = []
    kinds_cycle = ['close', 'ots', 'close', 'two', 'close', 'react', 'ots', 'close']
    for i, l in enumerate(lines):
        if i == 0: plan.append('wide')
        elif i == 1: plan.append('two')
        elif i == len(lines) - 1: plan.append('two')
        else:
            k = kinds_cycle[(i + seed) % len(kinds_cycle)]
            if k == 'react' and durs[i] < 2.4: k = 'close'
            if plan and plan[-1] == k and k != 'close': k = 'close'
            plan.append(k)
    return plan

# camera keyframes per shot: (crop_w, cx, cy) start -> end
def camera(kind, speaker, f, seed):
    e = ease(f)
    drift = math.sin(f * math.pi) * 6
    if kind == 'wide':
        cw, cx, cy = lerp(1200, 1120, e), 600, lerp(344, 352, e)
    elif kind == 'two':
        cw, cx, cy = lerp(1010, 940, e), 600 + (18 if seed % 2 else -18) * e, 356
    elif kind == 'close':
        base = 448 if speaker == 'A' else 752
        cw = lerp(660, 606, e); cx = base + (14 if speaker == 'A' else -14) * e; cy = lerp(330, 338, e)
    elif kind == 'react':
        base = 752 if speaker == 'A' else 448   # listener
        cw = lerp(640, 596, e); cx = base; cy = 334
    else:  # ots
        base = 500 if speaker == 'A' else 700
        cw = lerp(800, 748, e); cx = base + (16 if speaker == 'A' else -16) * e; cy = 348
    ch = cw * 9 / 16
    x0 = clamp(cx - cw / 2 + drift * 0.4, 0, SW - cw)
    y0 = clamp(cy - ch / 2, 0, SH - ch)
    return (int(x0), int(y0), int(x0 + cw), int(y0 + ch))

def make_video(key):
    meta = DATA[key]
    lines = meta['lines']
    if any(not l['audio'] for l in lines):
        return key + ' MISSING AUDIO'
    theme = THEMES[(meta['unit'] - 1) % 6]
    outfit = OUTFITS[(meta['unit'] + meta['level'].__hash__()) % len(OUTFITS)] \
        if False else OUTFITS[(meta['unit'] - 1 + 'A1 A2 B1 B2 C1 C2'.split().index(meta['level'])) % len(OUTFITS)]
    tmp = WORK / 'atmp74'; tmp.mkdir(exist_ok=True)
    # --- audio: title silence + lines with gaps + outro silence
    inputs, fc = [], []
    for l in lines: inputs += ['-i', str(SITE / l['audio'])]
    n = len(lines)
    fc.append(f'aevalsrc=0:d={TITLE_T}:s=22050[pre];')
    for i in range(n):
        fc.append(f'[{i}:a]aresample=22050,apad=pad_dur={GAP}[a{i}];')
    fc.append(f'aevalsrc=0:d={OUTRO_T}:s=22050[post];')
    fc.append('[pre]' + ''.join(f'[a{i}]' for i in range(n)) +
              f'[post]concat=n={n + 2}:v=0:a=1,alimiter=limit=0.92[aout]')
    wav = tmp / f'{key}.wav'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex',
                    ''.join(fc), '-map', '[aout]', '-ac', '1', '-ar', '22050', str(wav)],
                   check=True)
    durs = [dur(SITE / l['audio']) for l in lines]
    starts, t = [], TITLE_T
    for dd in durs:
        starts.append(t); t += dd + GAP
    total = t + OUTRO_T
    # --- audio envelope per frame (mouth sync)
    with wave.open(str(wav)) as w:
        sr, nframes = w.getframerate(), w.getnframes()
        raw = w.readframes(nframes)
    import array
    pcm = array.array('h'); pcm.frombytes(raw)
    env = []
    per = sr // FPS
    for fi in range(int(total * FPS) + 2):
        seg = pcm[fi * per:(fi + 1) * per]
        if seg:
            rms = math.sqrt(sum(v * v for v in seg) / len(seg)) / 32768
        else:
            rms = 0.0
        env.append(clamp((rms - 0.012) * 7.5, 0, 1))
    env = [sum(env[max(0, i - 1):i + 2]) / len(env[max(0, i - 1):i + 2]) for i in range(len(env))]

    base = base_scene(theme, meta['level'])
    seed = meta['unit'] + 3 * 'A1 A2 B1 B2 C1 C2'.split().index(meta['level'])
    plan = shot_plan(lines, durs, seed)
    bars = [subtitle_bars(l['fr'], l['ar'], l['sp']) for l in lines]
    wtimes = [word_times(l['fr'], durs[i]) for i, l in enumerate(lines)]
    skin_a, hair_a = (243, 198, 160), (84, 52, 34)
    skin_b, hair_b = (216, 162, 120), (52, 40, 32)
    ots_a = ots_foreground(True, outfit, hair_a, skin_a, 'left')    # A foreground
    ots_b = ots_foreground(False, outfit, hair_b, skin_b, 'right')  # B foreground
    ground = 618
    # title backdrop: posed wide shot
    posed = base.copy(); pd = ImageDraw.Draw(posed, 'RGBA')
    draw_person(pd, 448, ground, True, outfit, skin_a, hair_a, t=1.2, phase=0, facing=1,
                speaking=False, mouth=0, gesture=None, emotion='happy', look=0.6, nod=0)
    draw_person(pd, 752, ground, False, outfit, skin_b, hair_b, t=1.2, phase=2.1, facing=-1,
                speaking=False, mouth=0, gesture=None, emotion='happy', look=-0.6, nod=0)
    title_bg = posed.crop(camera('wide', 'A', 0.4, seed)).resize((OUT_W, OUT_H), Image.BILINEAR)
    title_bg = ImageEnhance.Brightness(title_bg.filter(ImageFilter.GaussianBlur(5))).enhance(0.42)

    out = SITE / 'videos' / f'{key}.mp4'
    out_tmp = tmp / f'{key}.mp4'
    proc = subprocess.Popen(['ffmpeg', '-y', '-v', 'error',
        '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{OUT_W}x{OUT_H}', '-r', str(FPS), '-i', '-',
        '-i', str(wav), '-t', f'{total:.3f}',
        '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-tune', 'animation',
        '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', str(FPS),
        '-c:a', 'aac', '-b:a', '80k', '-af', 'afade=t=in:d=0.05',
        '-movflags', '+faststart', '-shortest', str(out_tmp)], stdin=subprocess.PIPE)

    frames = int(total * FPS)
    for fi in range(frames):
        tt = fi / FPS
        if tt < TITLE_T:
            frame = title_card(title_bg, meta, tt / TITLE_T)
            proc.stdin.write(frame.tobytes()); continue
        # which line / phase
        outro = tt >= starts[-1] + durs[-1] + GAP
        if outro:
            li = n - 1; lt = durs[li] + GAP; kind = 'two'
            shot_f = clamp((tt - (starts[-1] + durs[-1] + GAP)) / OUTRO_T, 0, 1)
        else:
            li = max(i for i, s in enumerate(starts) if s <= tt)
            lt = tt - starts[li]
            kind = plan[li]
            shot_f = clamp(lt / (durs[li] + GAP), 0, 1)
        sp = lines[li]['sp']
        emo, ges = emotion_gesture(lines[li]['fr'], li, n, theme)
        speaking = (not outro) and lt < durs[li]
        mouth = env[fi] if speaking else 0.0
        # walk-in during first line
        walk_f = ease(clamp((tt - TITLE_T) / 1.0, 0, 1)) if li == 0 and not outro else 1.0
        walk = (1 - walk_f) if li == 0 else 0.0
        ax = lerp(300, 448, walk_f); bx = lerp(900, 752, walk_f)
        # listener nod: nods when speaker pauses (envelope low after speech)
        nod_b = nod_a = 0.0
        if speaking and lt > 0.5:
            nod = max(0.0, math.sin((lt - 0.5) * 5.2)) * 3.4 * (1 - mouth * 0.6)
        else:
            nod = 0.0
        if sp == 'A': nod_b = nod
        else: nod_a = nod
        shake = 0.0
        if speaking and emo == 'serious':
            shake = math.sin(tt * 7.5) * 3.2 * clamp(lt / 0.4, 0, 1) * clamp((durs[li] - lt) / 0.4, 0, 1)
        shrug = 1.0 if (speaking and ges == 'shrug') else 0.0
        scene = base.copy()
        d = ImageDraw.Draw(scene, 'RGBA')
        # animated props
        if theme == 'cafe':
            for cupx in (548, 624):
                d.rectangle([cupx, 486, cupx + 26, 506], fill=(250, 250, 248), outline=(170, 170, 170), width=2)
                d.ellipse([cupx, 482, cupx + 26, 492], fill=(122, 80, 52))
                for k in range(2):
                    sx = cupx + 7 + k * 12
                    pts = [(sx + math.sin(tt * 3 + k * 1.7 + j * 0.9) * 3.4, 478 - j * 8) for j in range(4)]
                    d.line(pts, fill=(255, 255, 255, 165), width=3)
        elif theme == 'station':
            tx = ((tt * 130) % (SW + 760)) - 760
            if tx < SW:
                d.rounded_rectangle([tx, 372, tx + 620, 470], 16, fill=(54, 96, 172, 235))
                d.rectangle([tx, 438, tx + 620, 470], fill=(220, 72, 62, 235))
                for i in range(9):
                    d.rectangle([tx + 24 + i * 66, 390, tx + 70 + i * 66, 426], fill=(206, 232, 246, 235))
        elif theme == 'park':
            for i in range(12):
                lx = (i * 131 + tt * 26 * (1 + i % 3)) % SW
                ly = 300 + ((i * 83 + tt * 34) % 210)
                d.ellipse([lx, ly, lx + 11, ly + 7], fill=(96, 176, 86, 205))
            for i in range(3):  # birds
                bx2 = ((i * 420 + tt * 34) % (SW + 160)) - 80
                by2 = 84 + i * 34 + math.sin(tt * 2 + i) * 7
                flap = math.sin(tt * 9 + i * 2) * 6
                d.arc([bx2 - 16, by2 - 8 - flap, bx2, by2 + 8], 200, 340, fill=(70, 86, 110), width=3)
                d.arc([bx2, by2 - 8 - flap, bx2 + 16, by2 + 8], 200, 340, fill=(70, 86, 110), width=3)
        elif theme == 'market':
            ang = math.sin(tt * 2.2) * 0.05
            d.line([600, 196, 600 + math.sin(ang) * 10, 196], fill=(90, 70, 50), width=3)
        # characters (listener first so speaker overlaps naturally)
        a_speaks = speaking and sp == 'A'
        b_speaks = speaking and sp == 'B'
        look_a = 0.85 if not outro else 0.2
        look_b = -0.85 if not outro else -0.2
        if kind == 'react':
            if sp == 'A': look_b = -0.3
            else: look_a = 0.3
        wave_out = outro and shot_f > 0.12
        if not (kind == 'ots' and sp == 'B' and not outro):
            draw_person(d, ax, ground, True, outfit, skin_a, hair_a, t=tt, phase=0.0, facing=1,
                    speaking=a_speaks, mouth=mouth if a_speaks else 0,
                    gesture=ges if a_speaks else None,
                    emotion=emo if a_speaks else ('happy' if outro else 'neutral'),
                    look=look_a, nod=nod_a, walk=walk, wave=wave_out,
                    shrug=shrug if a_speaks else 0,
                    head_shake=shake if a_speaks else 0,
                    lean=7 if a_speaks else 0)
        if not (kind == 'ots' and sp == 'A' and not outro):
            draw_person(d, bx, ground, False, outfit, skin_b, hair_b, t=tt, phase=2.1, facing=-1,
                    speaking=b_speaks, mouth=mouth if b_speaks else 0,
                    gesture=ges if b_speaks else None,
                    emotion=emo if b_speaks else ('happy' if outro else 'neutral'),
                    look=look_b, nod=nod_b, walk=walk, wave=wave_out,
                    shrug=shrug if b_speaks else 0,
                    head_shake=shake if b_speaks else 0,
                    lean=7 if b_speaks else 0)
        frame = scene.crop(camera(kind, sp, shot_f, seed)).resize((OUT_W, OUT_H), Image.BILINEAR)
        if kind == 'ots' and not outro:
            frame = frame.convert('RGBA')
            frame.alpha_composite(ots_b if sp == 'A' else ots_a)
            frame = frame.convert('RGB')
        # crossfade from title into first shot
        if li == 0 and tt - TITLE_T < 0.34:
            f = ease((tt - TITLE_T) / 0.34)
            frame = Image.blend(title_card(title_bg, meta, 1.0), frame, f)
        if outro:
            frame = outro_overlay(frame, meta, shot_f)
        elif lt < durs[li] + 0.38:
            wi = -1
            for i, wt in enumerate(wtimes[li]):
                if lt >= wt: wi = i
            if lt >= durs[li]: wi = len(wtimes[li]) - 1
            bar = bars[li][wi + 1]
            # slide-up entrance in first 0.16s of the line
            slide = int((1 - ease(clamp(lt / 0.16, 0, 1))) * 26)
            frame = frame.convert('RGBA')
            frame.alpha_composite(bar, (0, OUT_H - bar.height + slide))
            frame = frame.convert('RGB')
        proc.stdin.write(frame.tobytes())
    proc.stdin.close(); proc.wait()
    if proc.returncode != 0:
        return key + ' FFMPEG FAIL'
    os.replace(out_tmp, out)
    return (f"{key} {theme} {total:.1f}s {out.stat().st_size // 1024}KB "
            f"shots={','.join(plan)}")

if __name__ == '__main__':
    keys = sys.argv[1:] or sorted(DATA.keys(), key=lambda k: (k.split('-')[0], int(k.split('-')[1])))
    if len(keys) == 1:
        print(make_video(keys[0]), flush=True)
    else:
        with Pool(4) as pool:
            for r in pool.imap_unordered(make_video, keys):
                print(r, flush=True)
    print('stage74 videos done')
