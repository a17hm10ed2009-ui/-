import json,glob,base64,urllib.request,os,sys
tp=os.environ.get('TOKEN_FILE') or glob.glob('/home/sandbox/.vault/*github-push-token*/password')[0]
tok=open(tp).read().strip()
REPO='a17hm10ed2009-ui/-'
FILES=[
 ('index.html','/workspace/g/root_index.html'),
 ('sw.js','/workspace/g/root_sw.js'),
 ('games/index.html','/workspace/g/out89.html'),
 ('games/manifest.webmanifest','/workspace/g/manifest.webmanifest'),
 ('games/sw.js','/workspace/g/sw.js'),
 ('roznamah/index.html','/workspace/g/roznamah/index.html'),
 ('roznamah/tools.js','/workspace/g/roznamah/tools.js'),
 ('roznamah/games.js','/workspace/g/roznamah/games.js'),
 ('roznamah/settings.js','/workspace/g/roznamah/settings.js'),
 ('roznamah/settings2.js','/workspace/g/roznamah/settings2.js'),
 ('roznamah/num.js','/workspace/g/roznamah/num.js'),
 ('roznamah/merath.js','/workspace/g/roznamah/merath.js'),
 ('roznamah/tools2.js','/workspace/g/roznamah/tools2.js'),
 ('roznamah/mailan.js','/workspace/g/roznamah/mailan.js'),
 ('roznamah/shoplist.js','/workspace/g/roznamah/shoplist.js'),
 ('roznamah/weekplan.js','/workspace/g/roznamah/weekplan.js'),
 ('roznamah/borj.js','/workspace/g/roznamah/borj.js'),
 ('roznamah/ayahadith-data.js','/workspace/g/roznamah/ayahadith-data.js'),
 ('roznamah/ayahadith.js','/workspace/g/roznamah/ayahadith.js'),
 ('roznamah/worship.js','/workspace/g/roznamah/worship.js'),
 ('roznamah/hijrical.js','/workspace/g/roznamah/hijrical.js'),
 ('roznamah/farmcal.js','/workspace/g/roznamah/farmcal.js'),
 ('roznamah/steps.js','/workspace/g/roznamah/steps.js'),
 ('roznamah/firstaid.js','/workspace/g/roznamah/firstaid.js'),
 ('roznamah/barcode.js','/workspace/g/roznamah/barcode.js'),
 ('roznamah/jsbarcode.min.js','/workspace/g/roznamah/jsbarcode.min.js'),
 ('roznamah/cards.js','/workspace/g/roznamah/cards.js'),
 ('roznamah/gif.js','/workspace/g/roznamah/gif.js'),
 ('roznamah/quran.js','/workspace/g/roznamah/quran.js'),
 ('roznamah/duas.js','/workspace/g/roznamah/duas.js'),
 ('roznamah/adhan-rifaat.mp3','/workspace/g/roznamah/adhan-rifaat.mp3'),
 ('roznamah/adhan-makkah.mp3','/workspace/g/roznamah/adhan-makkah.mp3'),
 ('roznamah/adhan-madina.mp3','/workspace/g/roznamah/adhan-madina.mp3'),
 ('roznamah/adhan-afasy.mp3','/workspace/g/roznamah/adhan-afasy.mp3'),
 ('roznamah/names99.js','/workspace/g/roznamah/names99.js'),
 ('roznamah/manifest.webmanifest','/workspace/g/roznamah/manifest.webmanifest'),
 ('roznamah/sw.js','/workspace/g/roznamah/sw.js'),
 ('roznamah/chime.mp3','/workspace/g/roznamah/chime.mp3'),
 ('roznamah/og-cover.png','/workspace/g/roznamah/og-cover.png'),
 ('raqm/index.html','/workspace/g/raqm/index.html'),
 ('raqm/app.js','/workspace/g/raqm/app.js'),
 ('raqm/sw.js','/workspace/g/raqm/sw.js'),
 ('raqm/manifest.webmanifest','/workspace/g/raqm/manifest.webmanifest'),
 ('raqm/icon-192.png','/workspace/g/raqm/icon-192.png'),
 ('raqm/icon-512.png','/workspace/g/raqm/icon-512.png'),
 ('raqm/og-cover.png','/workspace/g/raqm/og-cover.png'),

 ('games/icon-192.png','/workspace/g/icon-192.png'),
 ('games/icon-512.png','/workspace/g/icon-512.png'),
 ('games/icon-maskable-512.png','/workspace/g/icon-maskable-512.png'),
 ('games/apple-touch-icon.png','/workspace/g/apple-touch-icon.png'),
 ('games/og-cover.png','/workspace/g/og-games.png'),
 ('og-cover.png','/workspace/g/og-root.png'),
 ('robots.txt','/workspace/g/robots.txt'),
 ('sitemap.xml','/workspace/g/sitemap.xml'),
 ('google1843f3c5dd5ff641.html','/workspace/g/google1843f3c5dd5ff641.html'),
 ('ATTRIBUTIONS.md','/workspace/g/ATTRIBUTIONS.md'),
 ('games/kw/animals.webp','/workspace/g/kw/animals.webp'),
 ('games/kw/cafe.webp','/workspace/g/kw/cafe.webp'),
 ('games/kw/desert.webp','/workspace/g/kw/desert.webp'),
 ('games/kw/fruit.webp','/workspace/g/kw/fruit.webp'),
 ('games/kw/hospital.webp','/workspace/g/kw/hospital.webp'),
 ('games/kw/house.webp','/workspace/g/kw/house.webp'),
 ('games/kw/kitchen.webp','/workspace/g/kw/kitchen.webp'),
 ('games/kw/lab.webp','/workspace/g/kw/lab.webp'),
 ('games/kw/library.webp','/workspace/g/kw/library.webp'),
 ('games/kw/market.webp','/workspace/g/kw/market.webp'),
 ('games/kw/party.webp','/workspace/g/kw/party.webp'),
 ('games/kw/pitch.webp','/workspace/g/kw/pitch.webp'),
 ('games/kw/restaurant.webp','/workspace/g/kw/restaurant.webp'),
 ('games/kw/school.webp','/workspace/g/kw/school.webp'),
 ('games/kw/sea.webp','/workspace/g/kw/sea.webp'),
 ('games/kw/work.webp','/workspace/g/kw/work.webp'),
 ('games/kw/w_worm.webp','/workspace/g/kw/w_worm.webp'),
 ('games/kw/w_swan.webp','/workspace/g/kw/w_swan.webp'),
 ('games/kw/w_stork.webp','/workspace/g/kw/w_stork.webp'),
 ('games/kw/w_sparrow.webp','/workspace/g/kw/w_sparrow.webp'),
 ('games/kw/w_snail.webp','/workspace/g/kw/w_snail.webp'),
 ('games/kw/w_chick.webp','/workspace/g/kw/w_chick.webp'),
 ('games/kw/w_sock.webp','/workspace/g/kw/w_sock.webp'),
 ('games/kw/w_scarf.webp','/workspace/g/kw/w_scarf.webp'),
 ('games/kw/w_nose.webp','/workspace/g/kw/w_nose.webp'),
 ('games/kw/w_knee.webp','/workspace/g/kw/w_knee.webp'),
 ('games/kw/w_foot.webp','/workspace/g/kw/w_foot.webp'),
 ('games/kw/w_ear.webp','/workspace/g/kw/w_ear.webp'),
 ('games/kw/w_dress.webp','/workspace/g/kw/w_dress.webp'),
 ('games/kw/w_belly.webp','/workspace/g/kw/w_belly.webp'),
 ('games/kw/w_wallet.webp','/workspace/g/kw/w_wallet.webp'),
 ('games/kw/w_spinach.webp','/workspace/g/kw/w_spinach.webp'),
 ('games/kw/w_shirt.webp','/workspace/g/kw/w_shirt.webp'),
 ('games/kw/w_salad.webp','/workspace/g/kw/w_salad.webp'),
 ('games/kw/w_rose.webp','/workspace/g/kw/w_rose.webp'),
 ('games/kw/w_root.webp','/workspace/g/kw/w_root.webp'),
 ('games/kw/w_ring.webp','/workspace/g/kw/w_ring.webp'),
 ('games/kw/w_rice.webp','/workspace/g/kw/w_rice.webp'),
 ('games/kw/w_parsley.webp','/workspace/g/kw/w_parsley.webp'),
 ('games/kw/w_orange.webp','/workspace/g/kw/w_orange.webp'),
 ('games/kw/w_moon.webp','/workspace/g/kw/w_moon.webp'),
 ('games/kw/w_lightning.webp','/workspace/g/kw/w_lightning.webp'),
 ('games/kw/w_kebab.webp','/workspace/g/kw/w_kebab.webp'),
 ('games/kw/w_ice.webp','/workspace/g/kw/w_ice.webp'),
 ('games/kw/w_honey.webp','/workspace/g/kw/w_honey.webp'),
 ('games/kw/w_ful.webp','/workspace/g/kw/w_ful.webp'),
 ('games/kw/w_flower.webp','/workspace/g/kw/w_flower.webp'),
 ('games/kw/w_eggplant.webp','/workspace/g/kw/w_eggplant.webp'),
 ('games/kw/w_coat.webp','/workspace/g/kw/w_coat.webp'),
 ('games/kw/w_cheese.webp','/workspace/g/kw/w_cheese.webp'),
 ('games/kw/w_beet.webp','/workspace/g/kw/w_beet.webp'),
 ('games/kw/an_duck.webp','/workspace/g/kw/an_duck.webp'),
 ('games/kw/an_eagle.webp','/workspace/g/kw/an_eagle.webp'),
 ('games/kw/an_parrot.webp','/workspace/g/kw/an_parrot.webp'),
 ('games/kw/an_bee.webp','/workspace/g/kw/an_bee.webp'),
 ('games/kw/an_butterfly.webp','/workspace/g/kw/an_butterfly.webp'),
 ('games/kw/an_kangaroo.webp','/workspace/g/kw/an_kangaroo.webp'),
 ('games/kw/an_rabbit.webp','/workspace/g/kw/an_rabbit.webp'),
 ('games/kw/an_fox.webp','/workspace/g/kw/an_fox.webp'),
 ('games/kw/an_wolf.webp','/workspace/g/kw/an_wolf.webp'),
 ('games/kw/an_giraffe.webp','/workspace/g/kw/an_giraffe.webp'),
 ('games/kw/an_hedgehog.webp','/workspace/g/kw/an_hedgehog.webp'),
 ('games/kw/an_squirrel.webp','/workspace/g/kw/an_squirrel.webp'),
 ('games/kw/an_penguin.webp','/workspace/g/kw/an_penguin.webp'),
 ('games/kw/an_ostrich.webp','/workspace/g/kw/an_ostrich.webp'),
 ('games/kw/an_frog.webp','/workspace/g/kw/an_frog.webp'),
 ('games/kw/an_bear.webp','/workspace/g/kw/an_bear.webp'),
 ('games/kw/an_elephant.webp','/workspace/g/kw/an_elephant.webp'),
 ('games/kw/an_tiger.webp','/workspace/g/kw/an_tiger.webp'),
 ('games/kw/an_lion.webp','/workspace/g/kw/an_lion.webp'),
 ('games/kw/castle.webp','/workspace/g/kw/castle.webp'),
 ('games/kw/sheep.webp','/workspace/g/kw/sheep.webp'),
 ('games/kw/stationery.webp','/workspace/g/kw/stationery.webp'),
 ('games/kw/wahab.webp','/workspace/g/kw/wahab.webp'),
 ('games/kw/shawqi.webp','/workspace/g/kw/shawqi.webp'),
 ('games/kw/funfair.webp','/workspace/g/kw/funfair.webp'),
 ('games/kw/tower.webp','/workspace/g/kw/tower.webp'),
 ('games/kw/press.webp','/workspace/g/kw/press.webp'),
 ('games/kw/tennis.webp','/workspace/g/kw/tennis.webp'),
 ('games/kw/post.webp','/workspace/g/kw/post.webp'),
 ('games/kw/mosque.webp','/workspace/g/kw/mosque.webp'),
 ('games/kw/gas.webp','/workspace/g/kw/gas.webp'),
 ('games/kw/greenhouse.webp','/workspace/g/kw/greenhouse.webp'),
 ('games/kw/garage.webp','/workspace/g/kw/garage.webp'),
 ('games/kw/carpenter.webp','/workspace/g/kw/carpenter.webp'),
 ('games/kw/tailor.webp','/workspace/g/kw/tailor.webp'),
 ('games/kw/cinema.webp','/workspace/g/kw/cinema.webp'),
 ('games/kw/bicycle.webp','/workspace/g/kw/bicycle.webp'),
 ('games/kw/factory.webp','/workspace/g/kw/factory.webp'),
 ('games/kw/pool.webp','/workspace/g/kw/pool.webp'),
 ('games/kw/cave.webp','/workspace/g/kw/cave.webp'),
 ('games/kw/island.webp','/workspace/g/kw/island.webp'),
 ('games/kw/waterfall.webp','/workspace/g/kw/waterfall.webp'),
 ('games/kw/forest.webp','/workspace/g/kw/forest.webp'),
 ('games/kw/river.webp','/workspace/g/kw/river.webp'),
 ('games/kw/mountain.webp','/workspace/g/kw/mountain.webp'),
 ('games/kw/playground.webp','/workspace/g/kw/playground.webp'),
 ('games/kw/port.webp','/workspace/g/kw/port.webp'),
 ('games/kw/bakery.webp','/workspace/g/kw/bakery.webp'),
 ('games/kw/barber.webp','/workspace/g/kw/barber.webp'),
 ('games/kw/airport.webp','/workspace/g/kw/airport.webp'),
 ('games/kw/pharmacy.webp','/workspace/g/kw/pharmacy.webp'),
 ('games/kw/beach.webp','/workspace/g/kw/beach.webp'),
 ('games/kw/train.webp','/workspace/g/kw/train.webp'),
 ('games/kw/farm.webp','/workspace/g/kw/farm.webp'),
 ('games/kw/museum.webp','/workspace/g/kw/museum.webp'),
 ('games/kw/transport.webp','/workspace/g/kw/transport.webp'),
 ('src/covers4.js','/workspace/g/covers4.js'),
 ('src/push2.py','/workspace/g/push2.py'),
]

# --- guard: refuse to push a build that lost a module ---
MARKERS=['G.gameScreen=function','G.kwordsStart=function','window.__KW_THEMES=','window.__KW_LEVELS=',
         'G.dominoLocal=function','G.ludoLocal=function','G.guessPicRun=function','G.waslaRun=function',
         'G.fathlRun=function','rwStrip','games.kw.progress','window.__coverFor']
_build=open('/workspace/g/out89.html',encoding='utf-8').read()
_missing=[m for m in MARKERS if m not in _build]
if _missing:
    raise SystemExit('PUSH BLOCKED: build is missing '+', '.join(_missing))
print('guard ok: all', len(MARKERS), 'module markers present')

_known=set(p for p,_ in FILES)
for _f in sorted(glob.glob('/workspace/g/kw/*.webp')):
    _n='games/kw/'+os.path.basename(_f)
    if _n not in _known:
        FILES.append((_n,_f))
MSG=sys.argv[1] if len(sys.argv)>1 else 'update'
def req(u,m='GET',data=None):
    r=urllib.request.Request(u,method=m,data=json.dumps(data).encode() if data else None,
        headers={'Authorization':'Bearer '+tok,'Accept':'application/vnd.github+json','User-Agent':'games-bot','Content-Type':'application/json'})
    try:
        return json.load(urllib.request.urlopen(r))
    except urllib.error.HTTPError as e:
        if e.code==404: return None
        raise
import hashlib
def blobsha(b):
    return hashlib.sha1(b'blob %d\x00'%len(b)+b).hexdigest()
# --- build stamp: every push versions the changed roznamah modules with the sw CACHE number ---
import re as _re
_sw=open('/workspace/g/roznamah/sw.js',encoding='utf-8').read()
_m=_re.search(r"const CACHE='roznamah-v(\d+)'",_sw)
if not _m: raise SystemExit('PUSH BLOCKED: cannot read CACHE version from roznamah/sw.js')
BUILD=_m.group(1)
CHANGED=[]
for _p,_l in FILES:
    if not (_p.startswith('roznamah/') and _p.endswith('.js')): continue
    if _p=='roznamah/sw.js': continue
    _b=open(_l,'rb').read()
    _cur=req('https://api.github.com/repos/%s/contents/%s'%(REPO,_p))
    if not _cur or _cur.get('sha')!=blobsha(_b): CHANGED.append(os.path.basename(_p))
STAMP=set(CHANGED)|{'shoplist.js'}
print('build v'+BUILD,'| versioned modules:',', '.join(sorted(STAMP)))

TEXT=('.html','.js','.json','.webmanifest','.md','.txt','.xml','.css','.svg')
def stamp(path,body):
    if not path.lower().endswith(TEXT): return body
    t=body.decode('utf-8')
    if path.endswith('roznamah/index.html'):
        for _n in STAMP:
            t=_re.sub(r'src="\./%s(\?v=[^"]*)?"'%_re.escape(_n),'src="./%s?v=%s"'%(_n,BUILD),t)
    if '__BUILD__' in t:
        t=t.replace('__BUILD__',BUILD)
    if path.endswith('roznamah/index.html'):
        if '__BUILD__' in t: raise SystemExit('PUSH BLOCKED: __BUILD__ left in index.html')
        if 'shoplist.js?v='+BUILD not in t: raise SystemExit('PUSH BLOCKED: shoplist.js not versioned in index.html')
    return t.encode('utf-8')

for path,local in FILES:
    url='https://api.github.com/repos/%s/contents/%s'%(REPO,path)
    cur=req(url)
    body=stamp(path,open(local,'rb').read())
    if cur and cur.get('sha')==blobsha(body):
        print(path,'-> unchanged'); continue
    data={'message':MSG,'content':base64.b64encode(body).decode(),'branch':'main'}
    if cur: data['sha']=cur['sha']
    res=req(url,'PUT',data)
    print(path,'->',res['commit']['sha'][:10],res['content']['size'])
