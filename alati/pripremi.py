"""PRIPREMA STRANICE ZA KLUB. Pokrenuti nakon promjene naziva, godine, grba, boja ili adrese:

    python alati/pripremi.py

Čita js/club.js i css/style.css, pa složi:
  slike/ikona.png        grb u kartici preglednika
  slike/ikona-app.png    grb kad se stranica spremi na početni zaslon mobitela
  slike/dijeljenje.jpg   slika koja se pokaže kad netko pošalje link (WhatsApp, Facebook, Viber)
  dokumenti/*.pdf        obrasci s nazivom i adresom kluba
i u svaku .html stranicu upiše naslov, opis i podatke za dijeljenje.

Treba: Windows s Edgeom, Python i Pillow (pip install pillow). Internet je potreban zbog fonta.
"""
import base64, datetime, hashlib, html, os, pathlib, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8")
KOR = pathlib.Path(__file__).resolve().parent.parent
os.chdir(KOR)
EDGE = next((p for p in (os.path.join(os.environ.get(v, ""), r"Microsoft\Edge\Application\msedge.exe") for v in ("ProgramFiles(x86)", "ProgramFiles")) if os.path.exists(p)), None)
if not EDGE: sys.exit("Nije pronađen Microsoft Edge.")
citaj = lambda p: pathlib.Path(p).read_text(encoding="utf-8")
def pisi(p, t): pathlib.Path(p).write_text(t, encoding="utf-8", newline="\n")

# ---------- podaci iz js/club.js ----------
C = citaj("js/club.js")
def polje(k, obavezno=True):
    m = re.search(r'(?:^|[{,\s])' + k + r':(?:"((?:[^"\\]|\\.)*)"|(\d+))', C, re.M)
    if not m and obavezno: sys.exit(f"U js/club.js nema podatka {k}.")
    return (m.group(1) if m.group(1) is not None else m.group(2)).replace('\\"', '"') if m else ""
IME, GOD, GRB, ADR = polje("name"), int(polje("year")), polje("crest", False), polje("addr")
WEB = polje("site", False).rstrip("/")
if WEB and not re.match(r"https?://", WEB): sys.exit('site u js/club.js mora početi s "https://".')
if GRB and not pathlib.Path(GRB).exists(): sys.exit(f"Nema slike grba: {GRB}")
star = datetime.date.today().year - GOD
des = star if star < 10 else star // 10 * 10
r = IME.split()
K = {"ime": IME, "IME": IME.upper(), "prvi": r[0], "ostalo": " ".join(r[1:]), "godina": GOD, "od": f"{GOD}.", "starost": star, "desetljeca": des, "plus": f"{des}+", "adresa": ADR}

# ---------- slike ----------
pathlib.Path("slike").mkdir(exist_ok=True)
OKVIR = '<!doctype html><html lang="hr"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Manrope:wght@600&display=swap"><link rel="stylesheet" href="css/style.css"><style>html,body{margin:0;height:100%%;overflow:hidden}%s</style><body>%s<script src="js/club.js"></script><script src="js/layout.js"></script>%s'
def edge(*a):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
        subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--no-first-run", "--hide-scrollbars", "--allow-file-access-from-files", f"--user-data-dir={d}", *a], stderr=subprocess.DEVNULL, stdout=subprocess.DEVNULL, timeout=60)
def slikaj(css, tijelo, w, h, izlaz, js=""):
    izlaz.unlink(missing_ok=True)
    f = KOR / "_priprema.html"
    try:
        pisi(f, OKVIR % (css, tijelo, js))
        edge("--virtual-time-budget=8000", "--default-background-color=00000000", f"--window-size={w},{h}", f"--screenshot={izlaz}", f.as_uri())
    finally: f.unlink(missing_ok=True)
    if not izlaz.exists(): sys.exit("Edge nije složio sliku.")
    return Image.open(izlaz)

with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as d:
    d = pathlib.Path(d)
    g = slikaj("body{background:transparent}svg.g{width:1000px;height:1200px;display:block}", '<svg class="g" viewBox="0 0 100 120"><use href="#crest"/></svg>', 1000, 1200, d / "g.png").convert("RGBA")
    g = g.crop(g.getbbox())
    def ikona(vel, rub, pod, naziv):
        s = Image.new("RGBA", (vel, vel), pod); m = vel - 2 * rub; k = min(m / g.width, m / g.height)
        x = g.resize((round(g.width * k), round(g.height * k)), Image.LANCZOS); s.alpha_composite(x, ((vel - x.width) // 2, (vel - x.height) // 2)); s.save(naziv, optimize=True)
    ikona(96, 0, (0, 0, 0, 0), "slike/ikona.png")
    ikona(180, 20, (255, 255, 255, 255), "slike/ikona-app.png")

    css = """body{background:var(--brand)}.p{width:1200px;height:630px;display:flex;align-items:center;gap:64px;padding:0 70px 34px 84px}
.p .lines{opacity:.2}.p>svg.g{flex:none;width:330px;height:396px;filter:drop-shadow(0 18px 40px rgba(0,0,0,.4))}
.t{flex:1;min-width:0}h1{font-weight:900;line-height:.92;font-size:170px;overflow-wrap:normal}.t p{font:600 36px/1.3 var(--f-b);margin-top:24px}
.c{position:absolute;inset:auto 0 0;height:74px;background:var(--accent);clip-path:polygon(0 74%,100% 0,100% 100%,0 100%)}"""
    tij = '<div class="p pitch"><svg class="lines"><use href="#lines"/></svg><svg class="g" viewBox="0 0 100 120"><use href="#crest"/></svg><div class="t"><h1 data-k="ime"></h1><p>Nogometni klub od <span data-k="od"></span></p></div><span class="c"></span></div>'
    # naziv se smanjuje dok ne stane u najviše dva retka
    js = '<script>document.fonts.load("900 170px \\"Big Shoulders Display\\"").then(function(){var h=document.querySelector("h1"),v=170;while(v>50&&(h.scrollWidth>h.clientWidth||h.offsetHeight>v*.92*2+4)){v-=4;h.style.fontSize=v+"px"}})</script>'
    slikaj(css, tij, 1200, 630, d / "d.png", js).convert("RGB").crop((0, 0, 1200, 630)).save("slike/dijeljenje.jpg", quality=86, optimize=True)

# ---------- tekst u stranicama ----------
def popuni(t):
    """zapiši vrijednosti u [data-k], da ih vide i tražilice koje ne pokreću skripte"""
    def z(m):
        k = re.search(r'data-k="(\w+)"', m.group(1)).group(1)
        v = html.escape(str(K[k]), quote=False); a = m.group(1)
        if "data-count" in a: a = re.sub(r'data-count="\d*"', f'data-count="{re.sub(chr(92) + "D", "", v)}"', a)
        return a + v + m.group(3)
    return re.sub(r'(<(\w+)[^<>]*\bdata-k="\w+"[^<>]*>)[^<]*(</\2>)', z, t)
boja = re.search(r"--brand:(#[0-9a-fA-F]+)", citaj("css/style.css")).group(1)
q = lambda s: html.escape(s, quote=True)
# oznaka iz sadržaja slike: kad se slika promijeni, preglednik ne prikazuje staru zapamćenu
ver = lambda p: f"{p}?v={hashlib.md5(pathlib.Path(p).read_bytes()).hexdigest()[:8]}"
for f in sorted(KOR.glob("*.html")):
    t = citaj(f); m = re.search(r'<meta property="og:site_name" content="([^"]*)">', t); staro = html.unescape(m.group(1)) if m else "NK Standard"
    nas = html.unescape(re.search(r"<title>(.*?)</title>", t).group(1)).replace(staro, IME)
    o = re.search(r'<meta name="description" content="([^"]*)">', t); op = html.unescape(o.group(1)).replace(staro, IME) if o else ""
    t = re.sub(r"<title>.*?</title>", lambda _: f"<title>{html.escape(nas, quote=False)}</title>", t, count=1)
    if o: t = t.replace(o.group(0), f'<meta name="description" content="{q(op)}">')
    t = re.sub(r'(<meta name="theme-color" content=")[^"]*', lambda x: x.group(1) + boja, t)
    p = WEB + "/" if WEB else ""; adr = p + ("" if f.name == "index.html" else f.name)
    L = [f'<link rel="icon" type="image/png" href="{ver("slike/ikona.png")}">', f'<link rel="apple-touch-icon" href="{ver("slike/ikona-app.png")}">',
         '<meta property="og:type" content="website">', '<meta property="og:locale" content="hr_HR">', f'<meta property="og:site_name" content="{q(IME)}">', f'<meta property="og:title" content="{q(nas)}">']
    if op: L.append(f'<meta property="og:description" content="{q(op)}">')
    if WEB: L += [f'<meta property="og:url" content="{q(adr)}">', f'<link rel="canonical" href="{q(adr)}">']
    L += [f'<meta property="og:image" content="{q(p)}{ver("slike/dijeljenje.jpg")}">', '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">', '<meta name="twitter:card" content="summary_large_image">']
    t, n = re.subn(r"(<!-- dijeljenje[^>]*-->\n).*?(<!-- /dijeljenje -->)", lambda x: x.group(1) + "\n".join(L) + "\n" + x.group(2), t, flags=re.S)
    if n != 1: sys.exit(f"{f.name}: nema oznake <!-- dijeljenje -->")
    pisi(f, popuni(t))

# ---------- obrasci ----------
def obrazac(f):
    t = citaj(f); n = popuni(t); pdf = f.with_suffix(".pdf")
    if n == t and pdf.exists(): return
    pisi(f, n); pdf.unlink(missing_ok=True); edge("--no-pdf-header-footer", f"--print-to-pdf={pdf}", f.as_uri())
    if not pdf.exists():
        pisi(f, t); raise RuntimeError(f"Edge nije složio {pdf.name}. Pokrenite ponovno.")
    print("obrazac:", pdf.name)
with ThreadPoolExecutor(4) as x: list(x.map(obrazac, sorted((KOR / "dokumenti").glob("*.html"))))

print(f"Gotovo: {IME}, od {GOD}.")
if not WEB: print("Napomena: kad stranica bude objavljena, upišite site u js/club.js i pokrenite ovo ponovno. Bez toga se slika pri dijeljenju linka ne prikazuje.")
