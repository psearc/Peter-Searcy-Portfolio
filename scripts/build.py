#!/usr/bin/env python3
"""Build the static portfolio from editable source. No third-party dependencies."""
from pathlib import Path
import html,json,re,sys
ROOT=Path(__file__).resolve().parents[1]
BASE='https://psearc.github.io/Peter-Searcy-Portfolio/'
E=lambda value:html.escape(str(value),quote=True)
projects=json.loads((ROOT/'src/projects.json').read_text())
credentials=json.loads((ROOT/'src/credentials.json').read_text())
credentials=[c for c in credentials if c.get('verified') is True]

def meta(title,description,path=''):
 url=BASE+path
 schema={'@context':'https://schema.org','@type':'ProfilePage' if not path else 'WebPage','name':title,'description':description,'url':url,'mainEntity':{'@type':'Person','name':'Peter Searcy','jobTitle':'AI Automation & Digital Marketing Specialist','url':BASE,'sameAs':['https://linkedin.com/in/peter-searcy','https://github.com/psearc']}}
 tags=f'<title>{E(title)}</title>\n<meta name="description" content="{E(description)}">\n<link rel="canonical" href="{url}">\n'
 for prop,value in [('og:type','website'),('og:url',url),('og:title',title),('og:description',description),('og:image',BASE+'og-image.png'),('og:image:width','1200'),('og:image:height','627'),('og:image:alt','Peter Searcy, AI Automation & Digital Marketing Specialist'),('twitter:card','summary_large_image'),('twitter:title',title),('twitter:description',description),('twitter:image',BASE+'og-image.png')]:
  tags+=f'<meta {"name" if prop.startswith("twitter:") else "property"}="{prop}" content="{E(value)}">\n'
 return tags+'<script type="application/ld+json">'+json.dumps(schema).replace('<','\\u003c')+'</script>'

def nav(prefix=''):
 return ''.join(f'<a href="{prefix}#{anchor}">{title}</a>' for anchor,title in [('top','Overview'),('work','Projects'),('experience','Experience'),('skills','Technical skills')]+([('certifications','Certifications')] if credentials else [])+[('contact','Contact')])

def diagram(p,mini=False):
 nodes=p['nodes']
 if mini:
  return '<div class="project-visual '+p['slug']+'" aria-hidden="true">'+''.join('<div class="visual-node"><span>'+E(x[0])+'</span><i></i></div>' for x in nodes)+'</div>'
 return '<figure class="architecture"><figcaption><strong>System architecture</strong><span>'+E(p['architectureNote'])+'</span></figcaption><ol class="architecture-flow">'+''.join('<li><strong>'+E(a)+'</strong><span>'+E(b)+'</span></li>' for a,b in nodes)+'</ol><p class="architecture-branch">'+E(p['branch'])+'</p></figure>'

def cards():
 items=[
  ('AI agent workspace','I organize specialized AI agents around shared notes, clear responsibilities and human-reviewed handoffs.','OpenClaw · Hermes · Shared workspaces'),
  ('Job research assistant','I built an assisted workflow to shortlist relevant jobs and check application history for duplicates. Daily scheduling is currently paused.','AI research · Application tracking'),
  ('Lead generation & CRM','I manage campaigns, organize prospect records and track follow-ups and performance for client work.','Meta Ads · Follow Up Boss · Reporting')
 ]
 return '<div class="project-summaries" aria-label="More project work">'+''.join('<div class="project-summary"><h3>'+E(title)+'</h3><p>'+E(description)+'</p><p class="summary-tools">'+E(stack)+'</p></div>' for title,description,stack in items)+'</div>'

def certs():
 if not credentials:return ''
 rows=[]
 for c in credentials:
  assert all(c.get(k) for k in ['name','issuer','date','url','kind'])
  assert c['url'].startswith('https://')
  extra=('<p>Credential ID '+E(c['credential_id'])+'</p>') if c.get('credential_id') else ''
  badge=('<img class="credential-badge" loading="lazy" src="'+E(c['badge'])+'" alt="'+E(c['issuer'])+' credential badge">') if c.get('badge') else ''
  rows.append('<li>'+badge+'<a href="'+E(c['url'])+'">'+E(c['name'])+'</a> · '+E(c['issuer'])+' · '+E(c['date'])+'<p>'+E(c['kind'])+'</p>'+extra+'</li>')
 return '<section id="certifications" class="wrap block"><div class="section-head"><h2>Certifications</h2><div class="rule"></div></div><ul>'+''.join(rows)+'</ul></section>'

def build():
 home=(ROOT/'src/home.html').read_text().replace('@META@',meta('Peter Searcy | AI Automation & Digital Marketing Specialist','Peter Searcy builds AI agents, n8n workflows and business integrations with AI-assisted tools. Explore technical case studies and a simulated voice demo.'))
 home=home.replace('@NAV@',nav()).replace('@PROJECTS@',cards()).replace('@CERTIFICATIONS@',certs())
 (ROOT/'index.html').write_text(home)
 symbols=(ROOT/'src/symbols.html').read_text()
 for p in projects:
  slug=p['slug'];url='projects/'+slug+'/'
  steps=''.join('<li><h3>'+E(a)+'</h3><p>'+E(b)+'</p></li>' for a,b in p['steps'])
  implementation=''.join('<div><h3>'+E(a)+'</h3><p>'+E(b)+'</p></div>' for a,b in p['implementation'])
  evidence=''.join('<figure class="authentic-evidence"><img loading="lazy" src="../../'+E(x['src'])+'" alt="'+E(x['alt'])+'"><figcaption>'+E(x['caption'])+'</figcaption></figure>' for x in p.get('evidence',[]) if x.get('src') and (ROOT/x['src']).is_file())
  links=''.join('<a class="link" href="'+E(u)+'"'+(' target="_blank" rel="noopener"' if u.startswith('https://') else '')+'>'+E(t)+' <svg aria-hidden="true"><use href="#arrow"/></svg></a>' for t,u in p['links'])
  others=''.join('<a href="../'+x['slug']+'/">'+E(x['title'])+' <svg aria-hidden="true"><use href="#arrow"/></svg></a>' for x in projects if x!=p)
  body=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#060910">{meta(p['title']+' | Peter Searcy',p['summary'],url)}<link rel="stylesheet" href="../../assets/site.css"><script src="../../assets/site.js" defer></script></head>
<body id="top" class="case-page">{symbols}<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar"><a href="../../" class="brand" aria-label="Peter Searcy home"><svg aria-hidden="true"><use href="#mark"/></svg></a><nav id="nav" aria-label="Main">{nav('../../')}</nav><a class="touch" href="../../#contact">Get in touch <svg aria-hidden="true"><use href="#arrow"/></svg></a><button class="menu" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button></div><div id="progress"></div></header>
<main id="main"><div class="wrap case-intro"><a class="back-link" href="../../#work">Back to projects</a><h1>{E(p['title'])}<span>.</span></h1><p class="case-subtitle">{E(p['subtitle'])}</p><p class="project-status">{E(p['status'])}</p><p class="case-lead">{E(p['summary'])}</p><ul class="stack-list" aria-label="Technologies used">{''.join('<li>'+E(t)+'</li>' for t in p['stack'])}</ul><div class="case-actions">{links}</div></div>
<div class="wrap case-body"><nav class="case-toc" aria-label="Case study sections"><a href="#overview">Overview</a><a href="#architecture">Architecture</a><a href="#implementation">Implementation</a><a href="#validation">Validation</a></nav>
<div class="case-content"><section id="overview"><h2>From problem to workflow</h2><div class="case-pair"><div><h3>The problem</h3><p>{E(p['problem'])}</p></div><div><h3>The solution</h3><p>{E(p['solution'])}</p></div></div><div class="my-role"><h3>My role</h3><p>{E(p['role'])}</p></div></section>
<section id="architecture">{diagram(p)}<h2>How the workflow fits together</h2><ol class="workflow-detail">{steps}</ol></section>
<section id="implementation"><h2>Inside the implementation</h2><div class="implementation-list">{implementation}</div><div class="challenge"><h3>{E(p['challenge'][0])}</h3><p>{E(p['challenge'][1])}</p></div></section>
<section id="validation">{evidence}<h2>What is demonstrated</h2><p>{E(p['validation'])}</p><div class="case-result"><h3>Outcome</h3><p>{E(p['result'])}</p></div><details class="evidence-note"><summary>Limitations &amp; next improvements <svg aria-hidden="true"><use href="#down"/></svg></summary><p>{E(p['next'])}</p></details></section>
</div></div><section class="wrap related"><h2>Explore another system</h2><div>{others}</div></section></main>
<footer><div class="wrap case-footer"><p>Peter Searcy · AI Automation &amp; Digital Marketing Specialist</p><a href="../../#contact">Let’s build smarter systems <svg aria-hidden="true"><use href="#arrow"/></svg></a></div></footer></body></html>'''
  target=ROOT/'projects'/slug;target.mkdir(exist_ok=True,parents=True);(target/'index.html').write_text(body)
 urls=['']+[f'projects/{p["slug"]}/' for p in projects]
 (ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join('<url><loc>'+BASE+u+'</loc></url>' for u in urls)+'</urlset>\n')
 (ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n')
 print('Built homepage and',len(projects),'case studies;',len(credentials),'verified credentials published.')
if __name__=='__main__':build()
