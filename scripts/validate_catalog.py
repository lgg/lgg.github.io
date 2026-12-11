#!/usr/bin/env python3
"""Verify the explicit public catalog before publishing; never authenticate."""
import json,re,urllib.request,urllib.parse,sys
from pathlib import Path
data=json.loads(Path("catalog.json").read_text())
projects=data["projects"]
assert len({p["slug"] for p in projects})==len(projects)
assert all(p.get("icon") for p in projects), "Missing project artwork"
repos=set()
gists=set()
accounts=set()
for p in projects:
    if p.get("repo"):
        assert re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+",p["repo"])
        repos.add(p["repo"])
    for u in [p["url"],p["icon"],*[l["url"] for l in p["links"]],*p["screenshots"]]:
        if not u: continue
        # Explicit project artwork exceptions; never allow arbitrary local paths or external hosts.
        local_icons={"wasl-bot":"icons/wasl.jpg","fermata-auto":"icons/fermata.svg","msstoredownloader":"icons/msstore-downloader.svg"}
        external_icons={"happ":"https://happ.info/imgs/logo_small.svg","incy":"https://incy.cc/favicon.svg","spacedesk":"https://www.spacedesk.net/favicon.ico","cider":"https://taproom.cider.sh/cider-assets/primary/512.png","shadowrocket":"https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/31/7f/d3/317fd3f2-1c45-703c-7c72-28be07d12d91/Placeholder.mill/200x200Icon.ApSiOS01-75.webp"}
        if u==p["icon"] and u==local_icons.get(p["slug"]):
            assert Path(u).is_file(), "Missing local project artwork"
            continue
        if u==p["icon"] and u==external_icons.get(p["slug"]):
            continue
        a=urllib.parse.urlparse(u)
        assert a.scheme=="https" and not a.username and not a.password, "Unexpected URL"
        parts=a.path.strip("/").split("/")
        if a.hostname in {"github.com","raw.githubusercontent.com"}:
            if len(parts)==1 and a.hostname=="github.com":
                accounts.add(parts[0])
            else:
                assert len(parts)>=2
                repos.add("/".join(parts[:2]))
        elif a.hostname=="gist.github.com":
            assert len(parts)==2
            gists.add(parts[-1])
        elif u in ["https://altstore.io/","https://ashellyou.com/","https://chidiwilliams.github.io/buzz/","https://cider.sh/","https://docs.browseros.com/","https://flameshot.org/","https://flowlauncher.com/","https://handy.computer/","https://happ.info/","https://keymapper.app/","https://localsend.org/","https://meetily.ai/","https://obtainium.imranr.dev/","https://openwhispr.com/","https://picklehik3.github.io/termux-launcher-site/","https://rainmeter.net/","https://rustdesk.com/","https://shizuku.rikka.app/","https://syncthing.net/","https://tabear.app/","https://thewh1teagle.github.io/vibe/","https://webtorrent.io/desktop","https://woxlauncher.com/","https://www.videolan.org/vlc/","https://ytmdesktop.github.io/"] and any(l["url"]==u and l["label"]=="Website" for l in p["links"]):
            assert a.port is None and not a.username and not a.password and not a.query and not a.fragment
        elif a.hostname=="lgg.github.io":
            assert parts[0]
            repos.add("lgg/"+parts[0])
        elif p["slug"] == "wasl-bot" and u == "https://t.me/WASL_VPN" and any(l["url"] == u and l["label"] == "Telegram channel" for l in p["links"]):
            assert a.port is None and not a.query and not a.fragment
        elif u in {"https://t.me/wasl_vpn_bot", "https://apps.apple.com/us/app/shadowrocket/id932747118", "https://tabear.app/", "https://www.spacedesk.net/", "https://cider.sh/", "https://altstore.io/"} and u == p["url"]:
            # Explicitly approved official product links; not a wildcard origin rule.
            assert a.port is None and not a.query and not a.fragment
        else:
            raise ValueError("Unapproved URL origin")
from html.parser import HTMLParser
from concurrent.futures import ThreadPoolExecutor

class PublicPage(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta={}
        self.links=set()
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=="meta" and "name" in a:
            self.meta[a["name"]]=a.get("content","")
        if tag=="a" and "href" in a:
            self.links.add(a["href"])

def page(url):
    # Anonymous GitHub HTML uses a separate public surface from the
    # heavily rate-limited unauthenticated REST API on shared CI runners.
    req=urllib.request.Request(url,headers={"User-Agent":"Mozilla/5.0 (compatible; LGG-public-catalog/1.0)","Accept":"text/html"})
    with urllib.request.urlopen(req,timeout=25) as res:
        assert res.status==200 and res.geturl().startswith(("https://github.com/","https://gist.github.com/"))
        parser=PublicPage()
        parser.feed(res.read().decode("utf-8"))
        return parser

def check_repo(repo):
    meta=page("https://github.com/"+repo).meta
    assert meta.get("octolytics-dimension-repository_public")=="true" and meta.get("octolytics-dimension-repository_nwo","").lower()==repo.lower(), "Repository not confirmed public"

with ThreadPoolExecutor(max_workers=4) as executor:
    list(executor.map(check_repo,sorted(repos)))
for account in sorted(accounts):
    page("https://github.com/"+account)
# A secret gist can be reachable by its direct URL. Require inclusion in
# its owner's anonymous public listing instead of merely a successful GET.
owners={}
for p in projects:
    u=urllib.parse.urlparse(p["url"])
    if u.hostname=="gist.github.com":
        owner,gist=u.path.strip("/").split("/")
        owners.setdefault(owner,set()).add(gist)
for owner,remaining in owners.items():
    for index in range(1,21):
        listing=page("https://gist.github.com/"+owner+"?page="+str(index))
        remaining={g for g in remaining if "/"+owner+"/"+g not in listing.links}
        if not remaining: break
    assert not remaining, "Gist not confirmed in public listing"
print(f"Verified {len(projects)} public catalog entries")
