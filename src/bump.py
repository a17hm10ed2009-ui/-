import re, sys
ver = open('/workspace/g/version.txt').read().strip()
# 1) sw.js cache name follows the version
sw = open('/workspace/g/sw.js', encoding='utf-8').read()
sw2 = re.sub(r"const CACHE='playgames-v\d+';", "const CACHE='playgames-v%s';" % ver, sw)
assert sw2 != sw or ("playgames-v%s" % ver) in sw, 'sw cache not set'
open('/workspace/g/sw.js', 'w', encoding='utf-8').write(sw2)
print('sw cache -> playgames-v%s' % ver)
