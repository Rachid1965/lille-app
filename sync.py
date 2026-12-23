"""Recopie l'appli Lille refabriquée 3 fois par jour dans le dépôt principal (dossier lille/ de Rachid1965/metropoleintheair-app)
et adapte les chemins pour l'adresse lille.metropoleintheair.com (23/12/2026)."""
import json, os, re, urllib.request
API = 'https://api.github.com/repos/Rachid1965/metropoleintheair-app/contents/lille?ref=main'
RAW = 'https://raw.githubusercontent.com/Rachid1965/metropoleintheair-app/main/lille/'
H = {'User-Agent': 'lille-app-sync'}
if os.environ.get('GITHUB_TOKEN'):
    H['Authorization'] = 'Bearer ' + os.environ['GITHUB_TOKEN']


def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers=H), timeout=60) as r:
        return r.read()


def adapter(t):
    t = t.replace('src="/data/', 'src="https://app.metropoleintheair.com/data/')
    t = t.replace("fetch('/data/", "fetch('https://app.metropoleintheair.com/data/")
    t = t.replace("s.src='/data/", "s.src='https://app.metropoleintheair.com/data/")
    t = t.replace("'/prevenez-moi?", "'https://www.metropoleintheair.com/prevenez-moi?")
    t = t.replace('src="natif.js"', 'src="https://app.metropoleintheair.com/natif.js"')
    t = re.sub(r'href="/(mentions-legales|abonnement-roubaixintheair)"', r'href="https://www.metropoleintheair.com/\1"', t)
    return t


noms = [f['name'] for f in json.loads(get(API)) if f['type'] == 'file']
for n in noms:
    b = get(RAW + n)
    if n.endswith(('.html', '.js')):
        b = adapter(b.decode('utf-8')).encode('utf-8')
    open(n, 'wb').write(b)
print(len(noms), 'fichiers recopiés')
