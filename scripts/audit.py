"""Audit SEO du site construit. Usage : npm run build && npx next start -p 3111, puis python3 scripts/audit.py [http://localhost:3111]"""
import html, json, re, sys, urllib.request, urllib.error
from collections import Counter, defaultdict, deque
from concurrent.futures import ThreadPoolExecutor

B = (sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3111").rstrip("/")
def get(u):
    try:
        with urllib.request.urlopen(B + u, timeout=60) as r: return r.status, r.read().decode("utf8", "replace"), dict(r.headers)
    except urllib.error.HTTPError as e: return e.code, "", {}
txt = lambda h: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"<(script|style|svg)\b.*?</\1>", " ", h, flags=re.S)))).strip()
arbo = {m[0]: m[1] for m in re.findall(r'chemin: "([^"]+)", nom: "[^"]*", motCle: "([^"]*)"', open("src/content/arborescence.ts").read())}
arbo["/"] = "entreprise rénovation paris"
vus, prof, q = {}, {"/": 0}, deque(["/"])
with ThreadPoolExecutor(8) as ex:
    front = ["/"]
    while front:
        res = dict(zip(front, ex.map(get, front))); suiv = []
        for u, r in res.items():
            vus[u] = r
            for l in re.findall(r'<a\b[^>]*\bhref="(/[^"#?]*)', r[1]):
                if l not in prof: prof[l] = prof[u] + 1; suiv.append(l)
        front = suiv
err = defaultdict(list); T, D, H = Counter(), Counter(), Counter(); entr = Counter(); corps = {}; blocs = {}; imgs = set()
import unicodedata
norm = lambda s: re.sub(r"[^a-z0-9 ]+", " ", unicodedata.normalize("NFD", re.sub("[’'œ]", lambda m: "oe" if m[0] == "œ" else " ", s.lower())).encode("ascii", "ignore").decode())
racine = lambda s: {w[:5] for w in norm(s).split() if len(w) > 2 and w not in {"les", "des", "pour", "par", "sur"}}
for u, (st, h, hd) in vus.items():
    if st != 200: err["statut"].append((u, st)); continue
    if "html" not in hd.get("Content-Type", hd.get("content-type", "")): continue
    g = lambda p: (re.findall(p, h, flags=re.S) or [""])[0]
    t = html.unescape(g(r"<title>(.*?)</title>")); d = html.unescape(g(r'<meta name="description" content="([^"]*)"'))
    T[t] += 1; D[d] += 1
    if not 25 <= len(t) <= 65: err["titre"].append((u, len(t), t))
    if not 100 <= len(d) <= 165: err["description"].append((u, len(d)))
    can = g(r'<link rel="canonical" href="([^"]+)"')
    if not can.endswith(u): err["canonique"].append((u, can))
    for k in ("og:title", "og:description", "og:image", "og:url", "og:locale", "og:site_name"):
        if f'property="{k}"' not in h: err[k].append(u)
    main = g(r"<main\b[^>]*>(.*)</main>"); h1 = [txt(x) for x in re.findall(r"<h1\b.*?</h1>", h, flags=re.S)]
    if len(h1) != 1: err["h1"].append((u, len(h1)))
    H[h1[0] if h1 else ""] += 1
    niv = [int(x) for x in re.findall(r"<h([1-6])\b", main)]
    if any(b - a > 1 for a, b in zip(niv, niv[1:])): err["saut de titres"].append(u)
    for x in re.findall(r"<img\b[^>]*>", h):
        if "alt=" not in x: err["alt"].append(u)
    ids = Counter(re.findall(r'\sid="([^"]+)"', h)); dup = [k for k, v in ids.items() if v > 1]
    if dup: err["id double"].append((u, dup))
    for a in re.findall(r'href="#([^"]+)"', h):
        if a not in ids: err["ancre"].append((u, a))
    types = set()
    for s in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, flags=re.S):
        o = json.loads(html.unescape(s) if "&quot;" in s else s)
        types |= {x.get("@type") for x in o.get("@graph", [o])}
    if u != "/" and "BreadcrumbList" not in types: err["sans fil"].append(u)
    if "FAQPage" not in types: err["sans FAQPage"].append(u)
    k = arbo.get(u)
    if k is None: err["hors arborescence"].append(u)
    elif k:
        m = racine(k); debut = racine(" ".join(txt(main).split()[:140]))
        for nom, z in (("titre", racine(t)), ("h1", racine(h1[0] if h1 else "")), ("intro", debut)):
            if m - z: err[f"mot-clé absent {nom}"].append((u, k, sorted(m - z)))
    corps[u] = txt(main); blocs[u] = {txt(x) for x in re.findall(r"<(?:p|li|dd|h2|h3|td)\b[^>]*>.*?</(?:p|li|dd|h2|h3|td)>", main, flags=re.S)}
    if "—" in corps[u] or "–" in corps[u]: err["tiret long"].append(u)
    if re.search(r"en cours de rédaction", corps[u]): err["page d'attente"].append(u)
    for l in set(re.findall(r'<a\b[^>]*\bhref="(/[^"#?]*)', re.sub(r"<nav\b.*?</nav>", "", main, flags=re.S))) - {u}: entr[l] += 1
    imgs |= set(re.findall(r'<meta property="og:image" content="https?://[^/]+([^"]+)"', h))
    if len(corps[u].split()) < 500: err["court"].append((u, len(corps[u].split())))
for n, c in (("titre", T), ("description", D), ("h1", H)):
    for k, v in c.items():
        if v > 1: err[f"{n} en double"].append((k, v))
for u in arbo:
    if u not in vus: err["orpheline"].append(u)
    elif entr[u] < 2: err["peu de liens entrants"].append((u, entr[u]))
sm = re.findall(r"<loc>https?://[^/]+([^<]+)</loc>", get("/sitemap.xml")[1])
if set(sm) != set(arbo): err["sitemap"].append(sorted(set(sm) ^ set(arbo)))
for i in imgs:
    if get(html.unescape(i))[0] != 200: err["og:image cassée"].append(i)
# ressemblance des textes, par suites de 6 mots
sh = {u: {tuple(w[i:i+6]) for i in range(len(w) - 5)} for u, w in ((u, norm(c).split()) for u, c in corps.items())}
freq = Counter(s for x in sh.values() for s in x); propre = {u: {s for s in x if freq[s] <= len(sh) * .25} for u, x in sh.items()}
L = sorted(propre); paires = []
for i, a in enumerate(L):
    for b in L[i+1:]:
        m = min(len(propre[a]), len(propre[b])) or 1; r = len(propre[a] & propre[b]) / m
        if r > .25: paires.append((round(r, 2), a, b))
print(f"{len(vus)} adresses, profondeur max {max(prof.values())}, {len(sm)} au sitemap, llms.txt {len(get('/llms.txt')[1])} car.")
for k, v in sorted(err.items()): print(f"\n[{k}] {len(v)}"); [print("  ", x) for x in v[:int(sys.argv[2]) if len(sys.argv) > 2 else 12]]
print(f"\n[textes proches > 25 %] {len(paires)}"); [print("  ", x) for x in sorted(paires, reverse=True)[:25]]

zones = [u for u in blocs if u.startswith("/zones-intervention/") and u.count("/") > 3]
c = Counter(b for u in zones for b in blocs[u] if len(b) > 60)
print(f"\n[phrases communes aux {len(zones)} pages de zone]"); [print("  ", n, b[:170]) for b, n in c.most_common(45) if n > 3]
