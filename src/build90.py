import re

VER = open('/workspace/g/version.txt').read().strip()

s = open('/workspace/g/out88.html', encoding='utf-8').read()
marker = "/* ================= طاولة (باكجامون) ================= */"
assert s.count(marker) == 1
s = s.replace(marker, open('/workspace/g/covers4.js', encoding='utf-8').read() + "\n" + marker)

# build stamp so the live page can be identified without guessing
meta = '<meta name="build" content="v%s">' % VER
if '<meta name="build"' in s:
    s = re.sub(r'<meta name="build" content="[^"]*">', meta, s)
else:
    assert '<head>' in s
    s = s.replace('<head>', '<head>\n' + meta, 1)

post = """
<script>
(function(){
  window.__BUILD='v%s';
(function(){try{
  if(!navigator.onLine)return;
  var last=0;try{last=parseInt(localStorage.getItem('gameya.warm')||'0',10)||0}catch(e){}
  if(Date.now()-last < 86400000)return;
  var f=document.createElement('iframe');
  f.setAttribute('aria-hidden','true');
  f.style.cssText='position:absolute;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none;border:0';
  f.src='../';
  f.onload=function(){try{localStorage.setItem('gameya.warm',String(Date.now()))}catch(e){}
    setTimeout(function(){try{f.parentNode.removeChild(f)}catch(e){}},5000)};
  document.body.appendChild(f);
}catch(e){}})();

  function bind(){
    if(!window.__coverFor)return false;
    var cards=document.querySelectorAll('[data-gid]');
    if(!cards.length)return false;
    Array.prototype.forEach.call(cards,function(c){
      var id=c.getAttribute('data-gid');
      var t=c.querySelector('.t');var name=t?t.textContent:id;
      var art=c.querySelector('.art');
      if(!art){art=document.createElement('div');art.className='art';c.insertBefore(art,c.firstChild);}
      art.innerHTML=window.__coverFor(id,name);
      var ico=c.querySelector('.ico');if(ico)ico.style.display='none';
      art.style.padding='0';art.style.overflow='hidden';art.style.display='block';
      var sv=art.querySelector('svg');
      if(sv){sv.setAttribute('width','100%%');sv.setAttribute('height','100%%');
        sv.setAttribute('preserveAspectRatio','xMidYMid slice');
        sv.style.display='block';sv.style.width='100%%';sv.style.height='100%%'}
    });
    return true;
  }
  var n=0;
  var iv=setInterval(function(){n++;if(bind()||n>60)clearInterval(iv);},200);
})();
</script>
""" % VER

assert '</body>' in s
s = s.replace('</body>', post + '</body>')
open('/workspace/g/out89.html', 'w', encoding='utf-8').write(s)
print('built v%s' % VER, len(s.encode()))
