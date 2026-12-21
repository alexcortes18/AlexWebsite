"""Build the web images for /work, /about and /photography into public/.

Usage:  python3 scripts/build-assets.py            (everything)
        python3 scripts/build-assets.py wallpapers (only the favourite photographs)
        python3 scripts/build-assets.py picks      (only the voted new photographs)
Needs:  pip install pillow

Work screenshots come from the portfolio's reviewed, de-identified set (elora logo already removed by
Portfolio/Build/v2/remove_logo.py and cpt_before_after.py). Never point this at Portfolio/Real Data.
"""
import shutil, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageOps

REPO = Path(__file__).resolve().parents[1]
PORT = Path.home() / 'Library/CloudStorage/GoogleDrive-alex.cortes.i10@gmail.com/My Drive/Job Applications — Work Cloud/Portfolio'
CLEAN = PORT / 'Build/v2/clean'
VOICE = PORT / 'Deidentified Data/Voice Agent'
ASSETS = REPO / 'src/assets'
PORTRAIT = Path.home() / 'Documents/Alex Documentos/Identity Documents/Alex Portraits/alex.jpeg'
PICS = Path.home() / 'Documents/Personal/Photos/Pictures Alex'
WALL = PICS / 'Wallpapers'  # Alex's favourite photographs
PUB = REPO / 'public'
RED = (209, 59, 47)

def save(im, out, long_edge=2000, q=82):
    out.parent.mkdir(parents=True, exist_ok=True)
    im = ImageOps.exif_transpose(im).convert('RGB')
    im.thumbnail((long_edge, long_edge), Image.LANCZOS)
    im.save(out, 'WEBP', quality=q, method=6)
    return im.size

def mark(im, box, scale=1.0):
    """Red highlight outline, like the deck (it highlights; it hides nothing)."""
    d = ImageDraw.Draw(im)
    w = max(3, round(4 * scale))
    d.rounded_rectangle(box, radius=round(10 * scale), outline=RED, width=w)
    return im

sizes = {}
def rec(key, size): sizes[key] = size
def build_portfolio():
    """Work screenshots, voice demo, About photos and the older photo set."""
    # ---- Power BI (16 views, gallery order of the deck) ----
    PBI = [('operations/01-clinical-operations', 'clinical-operations'), ('operations/02-weekly-volume', 'weekly-volume'),
           ('operations/03-operations-report', 'operations-report'), ('operations/04-instability-screening', 'instability-review'),
           ('operations/05-instability-detail', 'instability-detail'), ('operations/06-forecasting-encounters', 'forecasting'),
           ('RPM/01-follow-up', 'follow-up-list'), ('RPM/02-vital-signs', 'vital-signs'), ('census/01-census-overview', 'census-overview'),
           ('census/02-provider-encounters', 'provider-encounters'), ('census/03-review-time', 'qa-hours'),
           ('census/04-encounter-detail', 'encounter-detail'), ('census/05-late-notes', 'late-notes'),
           ('Billing/02-revenue-kpis', 'revenue-kpis'), ('Finance/01-state-provider', 'state-provider'), ('Finance/02-encounter-map', 'encounter-map')]
    for i, (src, slug) in enumerate(PBI, 1):
        key = f'work/powerbi/{i:02d}-{slug}.webp'
        rec(key, save(Image.open(CLEAN / f'PowerBi/{src}.png'), PUB / key))

    # ---- CPT (before / after / too high / too low, with the deck's red boxes) ----
    c = CLEAN / 'CPT Classifier'
    im = Image.open(c / '00-before.png').convert('RGB'); mark(im, (57, 434, 331, 511), 1.6)
    rec('work/cpt/before.webp', save(im, PUB / 'work/cpt/before.webp'))
    im = Image.open(c / '01-after.png').convert('RGB').crop((0, 0, 913, 730)); mark(im, (27, 265, 823, 655))
    rec('work/cpt/after.webp', save(im, PUB / 'work/cpt/after.webp'))
    im = Image.open(c / '02-higher.png').convert('RGB').crop((0, 175, 913, 808)); mark(im, (34, 564 - 175 - 5, 820, 732 - 175 + 5))
    rec('work/cpt/too-high.webp', save(im, PUB / 'work/cpt/too-high.webp'))
    im = Image.open(c / '03-lower.png').convert('RGB').crop((0, 175, 910, 830)); mark(im, (34, 566 - 175 - 5, 820, 752 - 175 + 5))
    rec('work/cpt/too-low.webp', save(im, PUB / 'work/cpt/too-low.webp'))

    # ---- Clinical assistant ----
    for name in ['overview', 'data_agent1', 'data_agent2', 'data_agent3', 'rag1', 'rag2', 'out_of_scope']:
        key = f'work/assistant/{name.replace("_", "-")}.webp'
        rec(key, save(Image.open(CLEAN / f'RAG and Data Agent/{name}.png'), PUB / key))

    # ---- Voice ----
    (PUB / 'work/voice').mkdir(parents=True, exist_ok=True)
    shutil.copyfile(VOICE / 'Voice Agent.mp4', PUB / 'work/voice/demo.mp4')
    rec('work/voice/poster.webp', save(Image.open(VOICE / 'Preview.png'), PUB / 'work/voice/poster.webp'))

    # ---- About ----
    rec('about/portrait.webp', save(Image.open(PORTRAIT), PUB / 'about/portrait.webp', 1400, 86))
    for name in ['AlexHigh', 'green_jacket', 'choluteca_panel', 'speedVariators', 'green_meters', 'diploma', 'alex_suit',
                 'brain_class', 'taroko', 'alex_tainan', 'nthu_picnic', 'Oral_defense', 'nthu_library']:
        key = f'about/{name.lower()}.webp'
        rec(key, save(Image.open(ASSETS / f'{name}.png'), PUB / key, 1600, 80))

    # ---- More photographs ----
    for name in ['jiufen', 'yehliu', 'heping', 'xiaoliuqiu', 'taipei2', 'taipei3', 'taichung']:
        key = f'frames/{name}.webp'
        rec(key, save(Image.open(ASSETS / f'{name}.png'), PUB / key, 1800, 80))

# ---- Favourite photographs (Wallpapers folder). Saving to WebP drops EXIF, including GPS. ----
WALLPAPERS = {
    '100_0331.JPG': 'neon-ci', '100_2096.JPG': 'pier', 'IMG_3815.JPG': 'last-light', 'IMG_1016.HEIC': 'hsinchu-sunset',
    'P7262992.JPG': 'alishan-forest', 'P7263050.JPG': 'alishan-train',
    'IMG_5420.JPG': 'ny-lanterns', 'IMG_5526.JPG': 'ny-elevated', 'IMG_5559.JPG': 'ny-subway', 'IMG_5856.JPG': 'ny-looking-up',
    'IMG_5902.JPG': 'ny-dusk-street', 'IMG_5953.JPG': 'ny-skyline', 'IMG_5963.JPG': 'ny-skyline-2', 'IMG_5964.JPG': 'ny-plane',
    'IMG_6063.JPG': 'ny-manhattan-bridge', 'IMG_6093.JPG': 'ny-brooklyn-bridge', 'IMG_6213.JPG': 'ny-chinatown',
    'IMG_6253.JPG': 'ny-reservoir', 'IMG_6311.JPG': 'ny-spring',
}
def open_any(path):
    if path.suffix.upper() != '.HEIC':
        return Image.open(path)
    tmp = Path(tempfile.mkdtemp()) / (path.stem + '.jpg')  # macOS sips decodes HEIC
    subprocess.run(['sips', '-s', 'format', 'jpeg', str(path), '--out', str(tmp)], check=True, capture_output=True)
    return Image.open(tmp)
def build_wallpapers():
    for src, slug in WALLPAPERS.items():
        key = f'frames/fav/{slug}.webp'
        rec(key, save(open_any(WALL / src), PUB / key, 2000, 80))

# ---- New picks voted by ten review agents from the Pictures Alex folders (2026-12-20) ----
PICKS = {
    'rainbow-in-the-falls': '700D EOS/Pulhapanzak 2026/IMG_5286.JPG',
    'arcade-light-and-shadow': 'Kodak PixPro FZ55/26_10 Spain/100_6685.JPG',
    'sagrada-familia-through-the-trees': 'Kodak PixPro FZ55/26_10 Spain/100_6769.JPG',
    'liberty-under-clouds': '700D EOS/NY 2026/IMG_5633.JPG',
    'hieroglyphic-stairway-in-gold': '700D EOS/Rica and Copan/IMG_5112.JPG',
    'metropolis-on-gran-via': 'Kodak PixPro FZ55/26_10 Spain/100_6542.JPG',
    'stilt-elephants-at-sea': "Olympus Camera/Rica's Dad Vietnam Trip/P9133290.JPG",
    'osaka-castle-in-autumn': 'Film Pics/Film Pics Japan/000019400024.jpg',
    'golden-hour-over-jakarta': '700D EOS/Indonesia Trip/IMG_3633.JPG',
    'inside-the-oculus': '700D EOS/NY 2026/IMG_5874.JPG',
    'forest-railway-in-mist': 'Olympus Camera/Alishan/P7262965.JPG',
    'sun-sinking-into-the-strait': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08500.jpg',
    'a-tanker-in-the-miraflores-locks': '700D EOS/Panama 2026/IMG_4206.JPG',
    'red-cube-downtown': '700D EOS/NY 2026/IMG_5857.JPG',
    'panama-city-towers': '700D EOS/Panama 2026/IMG_4142.JPG',
    'chandelier-in-a-jewelled-dome': 'Kodak PixPro FZ55/26_10 Spain/100_6669.JPG',
    'red-flag-on-the-beach': 'Olympus Camera/Yilan/PA103367.JPG',
    'cliffs-and-breaking-surf': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08156.jpg',
    'deer-in-nara-park': 'Film Pics/Film Pics Japan/000019400031.jpg',
    'tunnel-of-stars': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08136.jpg',
    'kaohsiung-through-the-arch': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08077.jpg',
    'corridor-of-red-lanterns': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0241.JPG',
    'arches-facing-the-sea': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08300.jpg',
    'taipei-101-in-the-clouds': '700D EOS/象山 2026/IMG_6508.JPG',
    'the-great-tree-of-copan': '700D EOS/Rica and Copan/IMG_5149.JPG',
    'dragon-lantern-at-night': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0249.JPG',
    'pink-bikes-of-kota-tua': '700D EOS/Indonesia Trip/IMG_3762.JPG',
    'light-rays-over-nanliao': '700D EOS/Nanliao/IMG_2872.JPG',
    'hammocks-under-the-palms': '700D EOS/Playa Hn 2026/IMG_6530.JPG',
    'manhattan-bridge-from-below': '700D EOS/NY 2026/IMG_6108.JPG',
}
def build_picks():
    for slug, rel in PICKS.items():
        key = f'frames/picks/{slug}.webp'
        rec(key, save(open_any(PICS / rel), PUB / key, 2000, 80))

# sizes for layout (width/height) so images reserve space before loading: every web image under public/
def write_sizes():
    found = {}
    for f in sorted(PUB.glob('*/**/*.webp')):
        with Image.open(f) as im:
            found['/' + f.relative_to(PUB).as_posix()] = im.size
    out = REPO / 'src/data/imageSizes.js'
    out.write_text('// Generated by scripts/build-assets.py\nexport default ' +
                   '{\n' + ',\n'.join(f"  '{k}': [{w}, {h}]" for k, (w, h) in found.items()) + '\n}\n')
    return len(found)

if __name__ == '__main__':
    only = sys.argv[1:]  # `wallpapers` or `picks` rebuilds just that set
    if not only:
        build_portfolio()
    if not only or 'wallpapers' in only:
        build_wallpapers()
    if not only or 'picks' in only:
        build_picks()
    print(write_sizes(), 'image sizes; built', len(sizes), 'images ->', PUB)
