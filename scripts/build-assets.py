"""Build the web images for /work, /about and /photography into public/.

Usage:  python3 scripts/build-assets.py            (everything)
        python3 scripts/build-assets.py wallpapers (only the favourite photographs)
        python3 scripts/build-assets.py picks      (only the voted new photographs; also picks2, picks3)
        python3 scripts/build-assets.py small      (only the ~1000 px gallery copies)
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

# ---- Round two: 115 more, chosen by a 20-agent nomination and vote (2026-12-20) ----
PICKS2 = {
    'harbour-sunset': 'Kodak PixPro FZ55/25_09_27 Zhuwei Harbour/100_2383.JPG',
    'taipei-101-under-grey-skies': '700D EOS/象山 2026/IMG_6442.JPG',
    'rainbow-frame-in-water': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08329.jpg',
    'confucius-temple-courtyard': 'Olympus Camera/Tainan/P7273175.JPG',
    'jakarta-skyline-with-monas': '700D EOS/Indonesia Trip/IMG_3807.JPG',
    'fatahillah-clock-tower': '700D EOS/Indonesia Trip/IMG_3680.JPG',
    'lone-tree-by-the-sea': '700D EOS/Omoa & Others/IMG_4006.JPG',
    'ceiba-over-mayan-pyramid': '700D EOS/Rica and Copan/IMG_5188.JPG',
    'taipei-101-lit-at-night': '700D EOS/Taipei F1 Austin Martin/IMG_3430.JPG',
    'temple-lights-at-night': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0223.JPG',
    'museum-dome-from-below': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2304.JPG',
    'lighthouse-above-the-sea': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2123.JPG',
    'red-container-sculpture': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08564.jpg',
    'waves-over-mossy-rocks': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08170.jpg',
    'grand-corner-building': 'Kodak PixPro FZ55/26_10 Spain/100_6547.JPG',
    'chandelier-in-the-throne-hall': 'Kodak PixPro FZ55/26_10 Spain/100_6663.JPG',
    'palace-chapel-altar': 'Kodak PixPro FZ55/26_10 Spain/100_6676.JPG',
    'j-train-arriving': '700D EOS/NY 2026/IMG_5512.JPG',
    'empire-state-at-night': '700D EOS/NY 2026/IMG_5981.JPG',
    'mossy-root-arch-in-fog': 'Olympus Camera/Alishan/P7262975.JPG',
    'red-carriages-in-the-rail-yard': 'Olympus Camera/Alishan/P7263060.JPG',
    'turtle-island-at-dusk': 'Kodak PixPro FZ55/25_10_10 Yilan/100_2448.JPG',
    'royal-palace-of-aranjuez': 'Kodak PixPro FZ55/26_10 Spain/100_6657.JPG',
    'walkers-at-sunset': '700D EOS/Nanliao/IMG_2756.JPG',
    'ferry-before-the-skyline': '700D EOS/NY 2026/IMG_5688.JPG',
    'moody-northeast-coastline': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_2033.JPG',
    'copan-ballcourt-among-trees': '700D EOS/Rica and Copan/IMG_5126.JPG',
    'miraflores-locks': '700D EOS/Panama 2026/IMG_4214.JPG',
    'carved-stone-head': '700D EOS/Rica and Copan/IMG_5195.JPG',
    'river-gorge-below-the-hills': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0152.JPG',
    'lantern-tree-at-dusk': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0209.JPG',
    'forest-waterfall': 'Kodak PixPro FZ55/25_08_23 Fengxiang Waterfall/100_2353.JPG',
    'starlit-light-tunnel': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08188.jpg',
    'hercules-fountain-under-clouds': 'Kodak PixPro FZ55/26_10 Spain/100_6689.JPG',
    'san-jeronimo-el-real': 'Kodak PixPro FZ55/26_10 Spain/100_6717.JPG',
    'broadway-subway-sign': '700D EOS/NY 2026/IMG_5555.JPG',
    'pink-ice-cream-truck': '700D EOS/NY 2026/IMG_5835.JPG',
    'skybridges-over-dumbo-street': '700D EOS/NY 2026/IMG_6143.JPG',
    'red-doors-white-facade': '700D EOS/NY 2026/IMG_6337.JPG',
    'lucky-cats': 'Olympus Camera/Tainan/P7273245.JPG',
    'tidal-channel-at-dusk': '700D EOS/Nanliao/IMG_2816.JPG',
    'driftwood-on-a-quiet-beach': '700D EOS/Omoa & Others/IMG_3970.JPG',
    'neon-jungle-mural': '700D EOS/Indonesia Trip/IMG_3631.JPG',
    'tree-of-fairy-lights': '700D EOS/Indonesia Trip/IMG_3599.JPG',
    'palms-on-the-beach': '700D EOS/Playa Hn 2026/IMG_6512.JPG',
    'tree-framing-the-plaza': '700D EOS/Rica and Copan/IMG_5121.JPG',
    'path-to-fugui-lighthouse': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2115.JPG',
    'misty-mountain-railway-platform': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2233.JPG',
    'harbour-light-show': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08612.jpg',
    'bronze-lion-of-congress': 'Kodak PixPro FZ55/26_10 Spain/100_6612.JPG',
    'tree-lined-garden-path': 'Kodak PixPro FZ55/26_10 Spain/100_6695.JPG',
    'memorial-pool-at-dusk': '700D EOS/NY 2026/IMG_5931.JPG',
    'guishan-island-on-grey-sea': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_2037.JPG',
    'glass-pyramid-and-sunburst': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08393.jpg',
    'old-iron-bridge-crossing': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0169.JPG',
    'colonial-facade-and-palms': '700D EOS/Indonesia Trip/IMG_3666.JPG',
    'green-peak-above-fulong': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_1969.JPG',
    'chimei-museum-facade': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2311.JPG',
    'red-facade-in-madrid': 'Kodak PixPro FZ55/26_10 Spain/100_6553.JPG',
    'brooklyn-bridge-tower-view': '700D EOS/NY 2026/IMG_6072.JPG',
    'iron-bridge-in-spring': '700D EOS/NY 2026/IMG_6237.JPG',
    'sun-setting-behind-the-dunes': '700D EOS/Nanliao/IMG_2732.JPG',
    'feet-in-the-foam': '700D EOS/Omoa & Others/IMG_3982.JPG',
    'white-water-dark-cliff': '700D EOS/Pulhapanzak 2026/IMG_5303.JPG',
    'taipei-101-framed-by-branches': '700D EOS/象山 2026/IMG_6408.JPG',
    'red-lighthouse-silhouette': 'Kodak PixPro FZ55/24_11_16 Nanliao/100_0056.JPG',
    'plant-silhouette-by-the-sea': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2111.JPG',
    'golden-seashell-pavilion': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08383.jpg',
    'mansard-roof-under-clouds': 'Kodak PixPro FZ55/26_10 Spain/100_6614.JPG',
    'manhattan-bridge-colonnade': '700D EOS/NY 2026/IMG_6215.JPG',
    'lake-sunset-silhouettes': '700D EOS/Taoyuan Lake/IMG_3812.JPG',
    'golden-hour-shoreline': '700D EOS/Nanliao/IMG_2857.JPG',
    'red-ginger-in-the-forest': '700D EOS/象山 2026/IMG_6461.JPG',
    'geese-by-the-museum-pond': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2285.JPG',
    'oculus-wings-and-towers': '700D EOS/NY 2026/IMG_5892.JPG',
    'red-train-under-the-canopy': 'Olympus Camera/Alishan/P7263063.JPG',
    'temple-garden-path': 'Olympus Camera/Tainan/P7273172.JPG',
    'above-the-clouds': '700D EOS/Indonesia Trip/IMG_3539.JPG',
    'pine-branches-over-the-sea': '700D EOS/Playa Hn 2026/IMG_6520.JPG',
    'cascades-through-the-jungle': '700D EOS/Pulhapanzak 2026/IMG_5291.JPG',
    'path-to-the-sea': 'Kodak PixPro FZ55/25_10_10 Yilan/100_2463.JPG',
    'winding-path-through-cedars': 'Olympus Camera/Alishan/P7262980.JPG',
    'red-gate-under-banyans': 'Olympus Camera/Tainan/P7273167.JPG',
    'paraglider-taking-off': 'Olympus Camera/Yilan/PA103362.JPG',
    'valley-view-from-the-acropolis': '700D EOS/Rica and Copan/IMG_5135.JPG',
    'copan-ballcourt-under-clouds': '700D EOS/Rica and Copan/IMG_5143.JPG',
    'city-lights-at-night': '700D EOS/Ikea and Randoms/IMG_3009.JPG',
    'fatahillah-square-from-above': '700D EOS/Indonesia Trip/IMG_3721.JPG',
    'mist-and-a-rainbow': '700D EOS/Pulhapanzak 2026/IMG_5294.JPG',
    'coffee-by-the-window': 'Kodak PixPro FZ55/24_11_19 Zhubei/100_0075.JPG',
    'colonnade-shadows': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08307.jpg',
    'narrow-alley-on-film': 'Film Pics/Taipei w:Rica, and other pics/000030870039.jpg',
    'vintage-camera-shop': 'Olympus Camera/Tainan/P7273255.JPG',
    'ducks-on-the-park-pond': 'Olympus Camera/Tainan/P7273270.JPG',
    'tanker-in-the-lock': '700D EOS/Panama 2026/IMG_4191.JPG',
    'tour-boat-in-the-lock': '700D EOS/Panama 2026/IMG_4210.JPG',
    'jungle-stairs-uphill': '700D EOS/象山 2026/IMG_6382.JPG',
    'forest-stairs-on-film': 'Film Pics/Alishan & Others/000345650008.jpg',
    'green-lit-stage': 'S2O/IMG_4563.HEIC',
    'rocky-riverbed-and-mountains': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0148.JPG',
    'silhouette-at-sunset': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08448.jpg',
    'osaka-skyline-light-leak': 'Film Pics/Film Pics Japan/000019400016.jpg',
    'mountain-tea-set': 'Olympus Camera/Alishan/P7252907.JPG',
    'tall-trunks-in-the-fog': 'Olympus Camera/Alishan/P7262988.JPG',
    'old-japanese-era-hall': 'Olympus Camera/Tainan/P7273178.JPG',
    'paraglider-over-the-ridge': 'Olympus Camera/Yilan/PA103366.JPG',
    'stage-mirrored-in-rain': 'S2O/IMG_4496.HEIC',
    'sunset-crowd-on-the-beach': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08418.jpg',
    'film-sunset-over-rooftops': 'Film Pics/Taipei w:Rica, and other pics/000030870032.jpg',
    'stepped-stone-plaza': '700D EOS/Rica and Copan/IMG_5115.JPG',
    'dusk-over-the-fields': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0214.JPG',
    'looking-up-the-cedars': 'Olympus Camera/Alishan/P7262971.JPG',
    'temple-across-the-lagoon': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_2030.JPG',
    'waves-on-black-sand': 'Olympus Camera/Yilan/PA113453.JPG',
    'black-sand-and-mountains': 'Olympus Camera/Yilan/PA103365.JPG',
}
def build_picks2():
    for slug, rel in PICKS2.items():
        key = f'frames/picks/{slug}.webp'
        rec(key, save(open_any(PICS / rel), PUB / key, 2000, 80))

# ---- Round three: ten scouts nominated twice, seven judges voted, 4+ of 7 kept (2026-12-26) ----
PICKS3 = {
    'orange-carriage-at-the-platform': '700D EOS/Ikea and Randoms/IMG_3182.JPG',
    'taiwan-traced-in-light': '700D EOS/Indonesia Trip/IMG_3493.JPG',
    'hermes-before-the-white-facade': '700D EOS/Indonesia Trip/IMG_3752.JPG',
    'long-shadows-at-golden-hour': '700D EOS/NY 2026/IMG_5407.JPG',
    'pub-sign-and-fire-escapes': '700D EOS/NY 2026/IMG_5424.JPG',
    'times-square-after-dark': '700D EOS/NY 2026/IMG_5453.JPG',
    'art-deco-under-blue-sky': '700D EOS/NY 2026/IMG_5533.JPG',
    'subway-train-in-motion': '700D EOS/NY 2026/IMG_5538.JPG',
    'ferry-framed-in-the-doorway': '700D EOS/NY 2026/IMG_5585.JPG',
    'lower-manhattan-from-the-ferry': '700D EOS/NY 2026/IMG_5618.JPG',
    'barge-on-a-silver-harbor': '700D EOS/NY 2026/IMG_5677.JPG',
    'maritime-building-in-golden-light': '700D EOS/NY 2026/IMG_5795.JPG',
    'canyon-of-broadway': '700D EOS/NY 2026/IMG_5847.JPG',
    'food-carts-on-broadway': '700D EOS/NY 2026/IMG_5859.JPG',
    'towers-closing-overhead': '700D EOS/NY 2026/IMG_5866.JPG',
    'last-light-on-the-towers': '700D EOS/NY 2026/IMG_5903.JPG',
    'fire-escapes-and-glass': '700D EOS/NY 2026/IMG_6130.JPG',
    'wall-of-painted-hearts': '700D EOS/NY 2026/IMG_6136.JPG',
    'stickers-on-the-bridge-walkway': '700D EOS/NY 2026/IMG_6138.JPG',
    'skyline-through-a-broken-fence': '700D EOS/NY 2026/IMG_6147.JPG',
    'are-you-loving-yourself': '700D EOS/NY 2026/IMG_6150.JPG',
    'ferry-wake-toward-manhattan': '700D EOS/NY 2026/IMG_6170.JPG',
    'ballfield-beside-the-highway': '700D EOS/NY 2026/IMG_6183.JPG',
    'scaffolding-tunnel-on-the-sidewalk': '700D EOS/NY 2026/IMG_6313.JPG',
    'flags-over-madison-avenue': '700D EOS/NY 2026/IMG_6323.JPG',
    'breakwater-at-blue-hour': '700D EOS/Nanliao/IMG_2740.JPG',
    'signpost-to-faraway-places': '700D EOS/Omoa & Others/IMG_3927.JPG',
    'sailboat-stranded-on-the-lawn': '700D EOS/Omoa & Others/IMG_3931.JPG',
    'neon-bowling-lanes': '700D EOS/Panama 2026/IMG_4302.JPG',
    'sunlit-courtyard-at-copan': '700D EOS/Rica and Copan/IMG_5171.JPG',
    'neon-and-taxis-in-xinyi': '700D EOS/Taipei F1 Austin Martin/IMG_3435.JPG',
    'wave-balcony-tower': '700D EOS/Taoyuan Park/IMG_3231.JPG',
    'curved-glass-among-the-trees': '700D EOS/象山 2026/IMG_6380.JPG',
    'curious-deer-on-film': 'Film Pics/Film Pics Japan/000019400035.jpg',
    'curving-steps-to-the-sea': 'Kodak PixPro FZ55/24_11_16 Nanliao/100_0010.JPG',
    'shop-of-hanging-bulbs': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0172.JPG',
    'wall-of-vintage-coke-bottles': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0191.JPG',
    'blue-and-green-streamers': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0210.JPG',
    'temple-facade-in-lights': 'Kodak PixPro FZ55/24_11_23 Fengyuan/100_0233.JPG',
    'paddleboards-on-jade-water': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_1970.JPG',
    'dalmatians-carved-in-sand': 'Kodak PixPro FZ55/25_06_21 Fulong Beach Trip/100_2012.JPG',
    'lone-fisherman-on-the-rocks': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2102.JPG',
    'fishing-boat-on-still-water': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2150.JPG',
    'mural-in-a-village-lane': 'Kodak PixPro FZ55/25_06_28 Nothernmost Point/100_2165.JPG',
    'fenchihu-station-sign': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2224.JPG',
    'marble-statue-against-clouds': 'Kodak PixPro FZ55/25_07 Alishan & Tainan/100_2319.JPG',
    'ferris-wheel-under-summer-clouds': "Kodak PixPro FZ55/25_09_28 Taipei Children's Amusement Park/100_2395.JPG",
    'marina-in-still-water': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08012.jpg',
    'boat-leaving-the-harbour': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08025.jpg',
    'lane-below-the-lighthouse': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08045.jpg',
    'lighthouse-lantern-in-deep-blue': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08061.jpg',
    'window-in-a-dark-room': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08071.jpg',
    'curved-white-railings': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08081.jpg',
    'cliff-framing-the-sea': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08147.jpg',
    'jetty-into-deep-blue': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08175.jpg',
    'wooden-pod-on-the-beach': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08200.jpg',
    'foam-patterns-on-sand': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08226.jpg',
    'surf-below-the-headland': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08230.jpg',
    'sandbar-before-the-skyline': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08269.jpg',
    'pavilion-by-the-glittering-sea': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08315.jpg',
    'palms-and-a-sunburst': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08414.jpg',
    'white-tower-at-night': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08616.jpg',
    'glowing-statues-on-a-bench': 'Kodak PixPro FZ55/25_2_14:15 Kaohsiung w:Cesar/DSC08658.jpg',
    'quiet-street-of-red-facades': 'Kodak PixPro FZ55/26_10 Spain/100_6555.JPG',
    'congress-of-deputies': 'Kodak PixPro FZ55/26_10 Spain/100_6601.JPG',
    'gallery-of-marble-busts': 'Kodak PixPro FZ55/26_10 Spain/100_6661.JPG',
    'tagus-river-at-aranjuez': 'Kodak PixPro FZ55/26_10 Spain/100_6690.JPG',
    'fountain-mirroring-autumn-trees': 'Kodak PixPro FZ55/26_10 Spain/100_6692.JPG',
    'blue-locomotive-in-the-mist': 'Olympus Camera/Alishan/P7252924.JPG',
    'red-signal-in-the-cedars': 'Olympus Camera/Alishan/P7262995.JPG',
    'gear-clock-at-taipei-station': 'Olympus Camera/Random/P5012774.JPG',
    'exit-sign-underground': 'Olympus Camera/Random/P5012778.JPG',
    'yellow-umbrella-in-the-rain': 'Olympus Camera/Random/P5242812.JPG',
    'old-temple-gate': 'Olympus Camera/Tainan/P7273156.JPG',
    'red-pillars-and-lattice': 'Olympus Camera/Tainan/P7273183.JPG',
    'tainan-art-museum-geometry': 'Olympus Camera/Tainan/P7273196.JPG',
    'shadow-on-the-sand': 'Olympus Camera/Yilan/PA103369.JPG',
    'vintage-red-car': 'Olympus Camera/Yilan/PA113417.JPG',
    'sheep-with-a-red-scarf': 'Olympus Camera/Yilan/PA113463.JPG',
    'sunset-clouds-over-the-crossing': 'Posts/#2 This is Taiwan/IMG_4134.HEIC',
    'traffic-light-at-dusk': 'Posts/#2 This is Taiwan/IMG_0150.HEIC',
    'lasers-over-the-crowd': 'S2O/IMG_4666.HEIC',
    'kota-tua-post-office': '700D EOS/Indonesia Trip/IMG_3729.JPG',
    'sun-between-the-trees': '700D EOS/NY 2026/IMG_5980.JPG',
    'chinatown-rooftops-to-one-wtc': '700D EOS/NY 2026/IMG_6199.JPG',
    'tower-lit-at-blue-hour': 'Kodak PixPro FZ55/24_11_24 Zhubei/100_0286.JPG',
    'keep-out-area-51': 'Kodak PixPro FZ55/25_10_10 Yilan/100_2456.JPG',
    'poodle-on-the-stall-table': 'Olympus Camera/Tainan/P7263085.JPG',
    'red-doors-say-thank-you': 'Olympus Camera/Tainan/P7273263.JPG',
    'long-shore-under-blue-sky': 'Olympus Camera/Yilan/PA113425.JPG',
    'paper-planes-for-sale': '700D EOS/Taoyuan Park/IMG_3235.JPG',
    'giant-bear-in-the-park': '700D EOS/Taoyuan Park/IMG_3241.JPG',
    'red-seal-on-bark': '700D EOS/象山 2026/IMG_6406.JPG',
    'row-of-beach-umbrellas': 'Olympus Camera/Yilan/PA103371.JPG',
    'pizza-sign-on-the-sidewalk': '700D EOS/NY 2026/IMG_5867.JPG',
    'national-day-banners': 'Kodak PixPro FZ55/26_10 Spain/100_6579.JPG',
    'red-lanterns-down-the-avenue': 'Olympus Camera/Tainan/P7273111.JPG',
    'yilan-express-locomotive': 'Olympus Camera/Yilan/PA113412.JPG',
    'pedestrian-crossing-sign': 'Kodak PixPro FZ55/26_10 Spain/100_6613.JPG',
    'charging-bull-on-broadway': '700D EOS/NY 2026/IMG_5842.JPG',
}
def build_picks3():
    for slug, rel in PICKS3.items():
        key = f'frames/more/{slug}.webp'
        rec(key, save(open_any(PICS / rel), PUB / key, 2000, 80))

# ---- ~1000 px "-sm" copies for the gallery grid; <Img sizes=…> offers them via srcset ----
def build_small():
    n = 0
    for folder in ['frames', 'frames/fav', 'frames/picks', 'frames/more']:
        for f in sorted((PUB / folder).glob('*.webp')):
            if f.stem.endswith('-sm'):
                continue
            with Image.open(f) as im:
                if im.mode in ('RGBA', 'LA') or 'transparency' in im.info or max(im.size) <= 1100:
                    continue  # cut-outs and small images keep one copy
                im = im.convert('RGB'); im.thumbnail((1000, 1000), Image.LANCZOS)
                im.save(f.with_name(f.stem + '-sm.webp'), 'WEBP', quality=78, method=6)
                n += 1
    return n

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
    only = sys.argv[1:]  # e.g. `picks3 small` rebuilds just those sets
    if not only:
        build_portfolio()
    if not only or 'wallpapers' in only:
        build_wallpapers()
    if not only or 'picks' in only:
        build_picks()
    if not only or 'picks2' in only:
        build_picks2()
    if not only or 'picks3' in only:
        build_picks3()
    if not only or 'small' in only:
        print(build_small(), 'small gallery copies')
    print(write_sizes(), 'image sizes; built', len(sizes), 'images ->', PUB)
