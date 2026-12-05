"""Build zi-v2.css from zi-v2.src.css: inline the three woff2 fonts and minify."""
import re, base64, sys
F = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/496415798701/scratchpad/fonts/x/package/files/'
s = open('zi-v2.src.css').read()
for k, f in [('__PJS700__', 'plus-jakarta-sans-latin-700-normal.woff2'), ('__PJS800__', 'plus-jakarta-sans-latin-800-normal.woff2'), ('__JBM500__', 'jetbrains-mono-latin-500-normal.woff2')]:
    s = s.replace(k, 'data:font/woff2;base64,' + base64.b64encode(open(F + f, 'rb').read()).decode())
s = re.sub(r'/\*.*?\*/', '', s, flags=re.S); s = re.sub(r'\s+', ' ', s); s = re.sub(r'\s*([{};,>])\s*', r'\1', s)
open('zi-v2.css', 'w').write(s.strip()); print('zi-v2.css', len(s))
