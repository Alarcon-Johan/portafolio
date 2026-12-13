"""Pull follower count and recent commenters from Instagram into
site/tienda/comunidad-data.json. Runs in the Pages workflow when the IG_TOKEN
secret exists (Instagram API with Instagram Login, long-lived token)."""
import json, os, sys, urllib.parse, urllib.request
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path

TOKEN = os.environ.get("IG_TOKEN", "").strip()
OWN = "johan_labs"
OUT = Path(__file__).resolve().parents[1] / "site/tienda/comunidad-data.json"
API = "https://graph.instagram.com/v22.0"
MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

def get(url, **params):
    params["access_token"] = TOKEN
    full = url if url.startswith("http") else f"{API}/{url}"
    full += ("&" if "?" in full else "?") + urllib.parse.urlencode(params)
    with urllib.request.urlopen(full, timeout=30) as r:
        return json.load(r)

def pages(path, **params):
    data = get(path, **params)
    while True:
        yield from data.get("data", [])
        nxt = data.get("paging", {}).get("next")
        if not nxt:
            return
        with urllib.request.urlopen(nxt, timeout=30) as r:
            data = json.load(r)

if not TOKEN:
    print("IG_TOKEN not set; keeping comunidad.js values.")
    sys.exit(0)
try:
    # Keep the long-lived token alive (valid 60 days from each refresh).
    try:
        get("https://graph.instagram.com/refresh_access_token", grant_type="ig_refresh_token")
    except Exception as e:
        print("token refresh skipped:", e)
    me = get("me", fields="username,followers_count")
    since = datetime.now(timezone.utc) - timedelta(days=30)
    counts, last = Counter(), {}
    for i, m in enumerate(pages("me/media", fields="id,timestamp", limit=50)):
        if datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z") < since - timedelta(days=60) or i > 60:
            break
        for c in pages(f"{m['id']}/comments", fields="username,timestamp", limit=100):
            u, ts = c.get("username"), c.get("timestamp", "")
            if not u or u == OWN:
                continue
            t = datetime.strptime(ts, "%Y-%m-%dT%H:%M:%S%z")
            if t < since:
                continue
            counts[u] += 1
            last[u] = max(last.get(u, ts), ts)
    top = sorted(counts, key=lambda u: (-counts[u], last[u]), reverse=False)[:15]
    nuevos = sorted(last, key=lambda u: last[u], reverse=True)[:16]
    now = datetime.now(timezone(timedelta(hours=-6)))
    OUT.write_text(json.dumps({
        "seguidores": me.get("followers_count"),
        "actualizado": f"{now.day} {MESES[now.month - 1]} {now.year}",
        "comentaristas": [{"user": u, "n": counts[u]} for u in top],
        "nuevos": nuevos,
    }, ensure_ascii=False))
    print(f"followers={me.get('followers_count')} commenters={len(counts)}")
except Exception as e:  # never break the deploy
    print("Instagram update failed, keeping previous values:", e)
