from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
root=Path('dist');errors=[]
class Page(HTMLParser):
 def __init__(self):super().__init__();self.refs=[];self.ids=set();self.h1=0;self.noindex=False
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if t=='h1':self.h1+=1
  if a.get('id'):self.ids.add(a['id'])
  if t=='meta' and a.get('name')=='robots':self.noindex='noindex' in a.get('content','')
  for k in ['href','src']:
   if a.get(k):self.refs.append(a[k])
  for part in a.get('srcset','').split(','):
   if part.strip():self.refs.append(part.strip().split()[0])
pages={}
for file in root.rglob('*.html'):
 p=Page();p.feed(file.read_text());pages[file]=p
 if p.h1!=1 or not p.noindex:errors.append(str(file)+' heading or noindex')
for file,p in pages.items():
 for ref in p.refs:
  u=urlsplit(ref)
  if u.scheme or u.netloc:continue
  if u.path and not u.path.startswith('/piloto-react/'):errors.append(str(file)+' escapes pilot: '+ref);continue
  target=root/unquote(u.path.removeprefix('/piloto-react/')) if u.path else file
  if target.is_dir():target=target/'index.html'
  if not target.exists():errors.append(str(file)+' missing: '+str(target))
  elif u.fragment and target in pages and u.fragment not in pages[target].ids:errors.append(str(file)+' missing anchor: '+ref)
assert len(pages)==18,len(pages)
assert not errors,'\n'.join(errors)
print('PASS: 18 bilingual routes, one H1, noindex, all internal links, anchors, images, scripts, styles and PDFs resolve within pilot.')
