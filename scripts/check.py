#!/usr/bin/env python3
"""Bounded static checks for the public portfolio."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse,unquote
import json,re,subprocess,hashlib
ROOT=Path(__file__).resolve().parents[1]
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
class Page(HTMLParser):
 def __init__(self):super().__init__();self.stack=[];self.ids=[];self.links=[];self.headings=[];self.attrs=[];self.data=[]
 def handle_starttag(self,t,attrs):
  a=dict(attrs);self.attrs.append((t,a))
  if t not in VOID:self.stack.append(t)
  if 'id'in a:self.ids.append(a['id'])
  if t in ['h1','h2','h3','h4']:self.headings.append(t)
  for k in ['href','src']:
   if k in a:self.links.append(a[k])
 def handle_endtag(self,t):
  assert self.stack and self.stack.pop()==t,('mismatched tag',t)
 def handle_data(self,s):
  if not {'script','style'}.intersection(self.stack):self.data.append(s)
pages=[ROOT/'index.html']+sorted((ROOT/'projects').glob('*/index.html'))
parsed={}
for path in pages:
 p=Page();p.feed(path.read_text());p.close();assert not p.stack
 assert len(p.ids)==len(set(p.ids)),path
 assert p.headings.count('h1')==1,path
 assert 'certifications' not in p.ids
 assert not any('download' in a for _,a in p.attrs)
 assert not any(urlparse(u).path.lower().endswith('.pdf') for u in p.links)
 for _,a in p.attrs:
  if a.get('target')=='_blank':assert 'noopener' in a.get('rel','')
 parsed[path.resolve()]=p
for path,p in parsed.items():
 for link in p.links:
  u=urlparse(link)
  if u.scheme or u.netloc:continue
  target=(path.parent/unquote(u.path)).resolve() if u.path else path
  if target.is_dir():target=target/'index.html'
  assert target.exists(),(path,link)
  if u.fragment and target in parsed:assert u.fragment in parsed[target].ids,(path,link)
 for match in re.findall(r'<script type="application/ld\+json">(.*?)</script>',path.read_text(),re.S):json.loads(match)
 assert not re.search(r'@[A-Z]+@',path.read_text())
 assert not re.search(r'AIza[\w-]{30,}|gh[pousr]_[A-Za-z0-9]{25,}|sk-[\w-]{25,}',path.read_text())
 assert not any(x in path.read_text() for x in ['leads.csv','/Users/peter','libfile_','1BixWXLr','erica@','307-670'])
original='bbecc3ba6a4387f8ebc2b7de35448f00a4df5022'
old=subprocess.check_output(['git','show',original+':forgeflow-call.mp3'],cwd=ROOT)
import hashlib
voice=json.loads((ROOT/'src/voice-demo.json').read_text())
assert hashlib.sha256((ROOT/'forgeflow-call.mp3').read_bytes()).hexdigest()==voice['sha256']
home=(ROOT/'index.html').read_text()
assert home.count('id="timer"')==1 and 'id="total"' not in home
assert home.count('data-at=')==6 and 'preload="none"' in home and 'autoplay' not in home
assert 'id="wave"' in home and 'class="motion"' not in home
for term in ['Lilley Media','First Financial','2018','2019','2023','$80K','+25%','10+','AI Automation &amp; Digital Marketing Consultant']:
 assert term in home,term
assert 'AI Automation &amp; Digital Marketing Specialist' in home
assert not list(ROOT.rglob('*.pdf'))
assert len(pages)==5
print('PASS: 5 valid pages, all local links and anchors, JSON-LD, privacy scan, historical roles and metrics, approved-source MP3, one playback timer, no PDF links and no unearned credentials.')
print('Public document bytes:',sum(p.stat().st_size for p in pages))
