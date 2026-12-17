import json, os, io, urllib.request, urllib.parse, time
from PIL import Image, ImageStat

OUT = '/workspace/g/kw'
UA = 'games-bot/1.0 (Arabic word game)'
BAD = ('ukraine', 'war', 'flag', 'logo', 'poster', 'map', 'diagram', 'chart', 'sign',
       'portrait of', 'clipart', 'drawing', 'engraving', 'painting', 'black and white')

TASKS = {
    'fruit': ['fruit stall market colorful', 'fruit shop display', 'apples oranges market'],
    'hospital': ['hospital room bed', 'modern hospital ward', 'clinic examination room'],
    'school': ['classroom desks blackboard', 'school classroom empty', 'classroom pupils desks'],
    'transport': ['cars traffic street city', 'road traffic cars', 'busy street cars'],
    'party': ['birthday cake candles table', 'birthday party table cake', 'party decorations balloons'],
    'restaurant': ['restaurant tables chairs interior', 'restaurant dining room', 'restaurant table setting'],
    'museum': ['museum hall exhibits', 'museum gallery visitors', 'museum display room'],
}


def api(q):
    u = ('https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search'
         '&gsrsearch=' + urllib.parse.quote('filetype:bitmap ' + q) +
         '&gsrnamespace=6&gsrlimit=30&prop=imageinfo&iiprop=url|size|extmetadata')
    r = urllib.request.Request(u, headers={'User-Agent': UA})
    with urllib.request.urlopen(r, timeout=30) as f:
        d = json.load(f)
    return list((d.get('query') or {}).get('pages', {}).values())


def candidates(pages):
    out = []
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]
        w, h = ii.get('width') or 0, ii.get('height') or 0
        if w < 1100 or h < 550:
            continue
        ar = w / h
        if not (1.2 <= ar <= 2.6):
            continue
        em = ii.get('extmetadata') or {}
        title = (em.get('ObjectName') or {}).get('value', '') or p.get('title', '')
        if any(b in title.lower() for b in BAD):
            continue
        lic = ((em.get('LicenseShortName') or {}).get('value') or '').lower()
        if not any(k in lic for k in ('cc0', 'public domain', 'cc by', 'pd')):
            continue
        out.append((min(w, 2600) / 2600.0 - abs(ar - 2.0) * 0.2, p, ii, em, lic, title))
    out.sort(key=lambda t: -t[0])
    return out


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


meta = json.load(open('/workspace/g/kw/meta.json'))
byid = {m['id']: m for m in meta}

for tid, queries in TASKS.items():
    done = False
    for q in queries:
        if done:
            break
        try:
            pages = api(q)
        except Exception as e:
            print(tid, 'api', str(e)[:60]); time.sleep(12); continue
        for score, p, ii, em, lic, title in candidates(pages)[:4]:
            try:
                r = urllib.request.Request(ii['url'], headers={'User-Agent': UA})
                with urllib.request.urlopen(r, timeout=45) as f:
                    raw = f.read()
                im = Image.open(io.BytesIO(raw)).convert('RGB')
                sat = ImageStat.Stat(im.resize((80, 40))).mean
                if max(sat) - min(sat) < 22:
                    print('  skip flat', title[:40]); continue
                im = crop21(im)
                im.save(os.path.join(OUT, tid + '.webp'), 'WEBP', quality=74, method=4)
                byid[tid] = {'id': tid, 'query': q, 'title': title[:120],
                             'creator': (em.get('Artist') or {}).get('value', '')[:160],
                             'license': lic,
                             'license_url': (em.get('LicenseUrl') or {}).get('value', ''),
                             'source': ii.get('descriptionurl', ''), 'image': ii['url'],
                             'w': ii.get('width'), 'h': ii.get('height')}
                print(tid, 'ok', lic, '|', title[:55])
                done = True
                break
            except Exception as e:
                print(tid, 'img', str(e)[:60])
        time.sleep(6)
    if not done:
        print(tid, 'STILL FAILED')
    time.sleep(5)

json.dump(list(byid.values()), open('/workspace/g/kw/meta.json', 'w'), ensure_ascii=False, indent=1)
print('have', len(os.listdir(OUT)) - 1)
