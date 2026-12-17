import json, os, io, urllib.request, urllib.parse, sys
from PIL import Image

OUT = '/workspace/g/kw'
os.makedirs(OUT, exist_ok=True)

QUERIES = [
    ('school', ['classroom students desks', 'school classroom']),
    ('kitchen', ['kitchen pots pans stove', 'kitchen counter cooking']),
    ('sea', ['beach sea sand waves', 'sea shore']),
    ('market', ['vegetable market stall', 'fruit market']),
    ('hospital', ['hospital corridor', 'hospital bed room']),
    ('animals', ['farm animals sheep', 'animals field cows']),
    ('fruit', ['fruits and vegetables market', 'fresh vegetables']),
    ('transport', ['city traffic cars road', 'street cars']),
    ('house', ['living room sofa', 'home interior living room']),
    ('work', ['office desk computer work', 'office workspace']),
    ('desert', ['desert sand dunes', 'sahara desert']),
    ('party', ['birthday party balloons', 'party balloons cake']),
    ('cafe', ['coffee cup cafe table', 'coffee shop']),
    ('library', ['library bookshelves books', 'library shelves']),
    ('restaurant', ['restaurant table food', 'restaurant interior']),
    ('pitch', ['football pitch stadium', 'soccer field']),
    ('lab', ['science laboratory', 'chemistry lab glassware']),
    ('museum', ['museum exhibition hall', 'museum statue']),
]

UA = 'games-bot/1.0 (educational word game)'


def api(q):
    u = ('https://api.openverse.org/v1/images/?q=' + urllib.parse.quote(q) +
         '&license=cc0,pdm&page_size=20&mature=false')
    r = urllib.request.Request(u, headers={'User-Agent': UA})
    with urllib.request.urlopen(r, timeout=25) as f:
        return json.load(f).get('results', [])


def pick(results):
    best = None
    for it in results:
        w = it.get('width') or 0
        h = it.get('height') or 0
        if w < 1000 or h < 500:
            continue
        ar = w / h
        if not (1.15 <= ar <= 2.8):
            continue
        score = min(w, 2400) / 2400.0 - abs(ar - 2.0) * 0.25
        if best is None or score > best[0]:
            best = (score, it)
    return best[1] if best else None


def grab(url):
    r = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(r, timeout=40) as f:
        return f.read()


def crop21(im):
    w, h = im.size
    target = 2.0
    if w / h > target:
        nw = int(h * target)
        x = (w - nw) // 2
        im = im.crop((x, 0, x + nw, h))
    else:
        nh = int(w / target)
        y = max(0, int((h - nh) * 0.42))
        im = im.crop((0, y, w, y + nh))
    return im.resize((900, 450), Image.LANCZOS)


meta = []
try: meta = json.load(open('/workspace/g/kw/meta.json'))
except Exception: meta = []
done_ids = {m['id'] for m in meta}
import time
for tid, queries in QUERIES:
    if tid in done_ids or os.path.exists(os.path.join(OUT, tid + '.webp')):
        continue
    time.sleep(9)
    got = None
    for q in queries:
        try:
            res = api(q)
        except Exception as e:
            print(tid, 'api error', e)
            if '429' in str(e):
                time.sleep(20)
            continue
        cand = pick(res)
        if not cand:
            continue
        try:
            raw = grab(cand['url'])
            im = Image.open(io.BytesIO(raw)).convert('RGB')
            im = crop21(im)
            im.save(os.path.join(OUT, tid + '.webp'), 'WEBP', quality=74, method=4)
            got = (q, cand)
            break
        except Exception as e:
            print(tid, 'img error', str(e)[:80])
    if not got:
        print(tid, 'FAILED')
        continue
    q, c = got
    meta.append({
        'id': tid, 'query': q, 'title': c.get('title', '')[:120],
        'creator': c.get('creator', ''), 'license': c.get('license', ''),
        'license_version': c.get('license_version', ''),
        'source': c.get('foreign_landing_url', ''), 'image': c.get('url', ''),
        'w': c.get('width'), 'h': c.get('height')
    })
    print(tid, 'ok', c.get('license'), c.get('width'), 'x', c.get('height'), '|', (c.get('title') or '')[:60])

json.dump(meta, open('/workspace/g/kw/meta.json', 'w'), ensure_ascii=False, indent=1)
print('done', len(meta), 'of', len(QUERIES))
