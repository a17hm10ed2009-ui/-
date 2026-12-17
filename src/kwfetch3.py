import json, os, io, urllib.request, urllib.parse, time
from PIL import Image

OUT = '/workspace/g/kw'
os.makedirs(OUT, exist_ok=True)
UA = 'games-bot/1.0 (Arabic word game; contact local)'

QUERIES = [
    ('house', ['living room interior sofa', 'living room']),
    ('work', ['office desk computer', 'office workspace desk']),
    ('party', ['birthday party balloons', 'balloons party']),
    ('cafe', ['coffee cup cafe', 'cafe interior coffee']),
    ('library', ['library shelves books', 'library reading room']),
    ('restaurant', ['restaurant interior tables', 'restaurant table food']),
    ('pitch', ['football pitch stadium grass', 'soccer field']),
    ('lab', ['chemistry laboratory glassware', 'science laboratory']),
    ('museum', ['museum exhibition hall', 'museum gallery statues']),
]

OK_LIC = ('cc0', 'public domain', 'cc by', 'cc-by', 'pd', 'no restrictions')


def api(q):
    u = ('https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search'
         '&gsrsearch=' + urllib.parse.quote('filetype:bitmap ' + q) +
         '&gsrnamespace=6&gsrlimit=25&prop=imageinfo&iiprop=url|size|extmetadata')
    r = urllib.request.Request(u, headers={'User-Agent': UA})
    with urllib.request.urlopen(r, timeout=30) as f:
        d = json.load(f)
    return list((d.get('query') or {}).get('pages', {}).values())


def pick(pages):
    best = None
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]
        w, h = ii.get('width') or 0, ii.get('height') or 0
        if w < 1000 or h < 500:
            continue
        ar = w / h
        if not (1.15 <= ar <= 2.8):
            continue
        em = ii.get('extmetadata') or {}
        lic = ((em.get('LicenseShortName') or {}).get('value') or '').lower()
        if not any(k in lic for k in OK_LIC):
            continue
        if 'sa' in lic and 'cc' in lic:
            pass  # allowed with attribution
        score = min(w, 2600) / 2600.0 - abs(ar - 2.0) * 0.2
        if best is None or score > best[0]:
            best = (score, p, ii, em, lic)
    return best


def crop21(im):
    w, h = im.size
    if w / h > 2.0:
        nw = int(h * 2.0)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / 2.0)
        y = max(0, int((h - nh) * 0.42))
        im = im.crop((0, y, w, y + nh))
    return im.resize((900, 450), Image.LANCZOS)


try:
    meta = json.load(open('/workspace/g/kw/meta.json'))
except Exception:
    meta = []
have = {m['id'] for m in meta}

for tid, queries in QUERIES:
    if tid in have or os.path.exists(os.path.join(OUT, tid + '.webp')):
        continue
    done = False
    for q in queries:
        try:
            pages = api(q)
        except Exception as e:
            print(tid, 'api error', str(e)[:70]); time.sleep(2); continue
        b = pick(pages)
        if not b:
            continue
        _, p, ii, em, lic = b
        try:
            r = urllib.request.Request(ii['url'], headers={'User-Agent': UA})
            with urllib.request.urlopen(r, timeout=45) as f:
                raw = f.read()
            im = crop21(Image.open(io.BytesIO(raw)).convert('RGB'))
            im.save(os.path.join(OUT, tid + '.webp'), 'WEBP', quality=74, method=4)
            meta.append({
                'id': tid, 'query': q,
                'title': (em.get('ObjectName') or {}).get('value', '')[:120],
                'creator': (em.get('Artist') or {}).get('value', '')[:160],
                'license': lic,
                'license_url': (em.get('LicenseUrl') or {}).get('value', ''),
                'source': ii.get('descriptionurl', ''),
                'image': ii['url'], 'w': ii.get('width'), 'h': ii.get('height')
            })
            print(tid, 'ok', lic, '|', (em.get('ObjectName') or {}).get('value', '')[:50])
            done = True
            break
        except Exception as e:
            print(tid, 'img error', str(e)[:70])
        time.sleep(1.5)
    if not done:
        print(tid, 'FAILED')
    time.sleep(1.2)

json.dump(meta, open('/workspace/g/kw/meta.json', 'w'), ensure_ascii=False, indent=1)
print('total', len(meta))
