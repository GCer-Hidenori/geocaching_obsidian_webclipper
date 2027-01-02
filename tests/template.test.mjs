import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createEngine, standardFilters} from 'knap';
import {parseHTML, DOMParser} from 'linkedom';

const {window, document} = parseHTML('<html><head></head><body></body></html>');
Object.assign(globalThis, {window, document, DOMParser, Node:window.Node, HTMLElement:window.HTMLElement});
const {default: defuddle} = await import('defuddle/full');
const template = JSON.parse(readFileSync(new URL('../geocaching-clipper.json',import.meta.url),'utf8'));
const source = readFileSync(new URL('./fixtures/cache.html',import.meta.url),'utf8');
const url = 'https://www.geocaching.com/geocache/GCZZTEST_example';
const engine = createEngine({filters:{...standardFilters,markdown:(value,param,context)=>
  defuddle.createMarkdownContent(value,param || context?.context?.currentUrl || url)}});
function resolver(doc, name) {
  const m = name.match(/^(selector|selectorHtml):(.*?)(?:\?(.*))?$/);
  if (!m) return undefined;
  const nodes = [...doc.querySelectorAll(m[2])];
  if (!nodes.length) return '';
  return nodes.map(el => m[3] ? (el.getAttribute(m[3]) || '') : m[1]==='selectorHtml' ? el.outerHTML : (el.textContent || '').trim());
}
async function render(html=source, pageUrl=url) {
  const doc = new DOMParser().parseFromString(html,'text/html');
  const run = async text => {
    const result=await engine.render(text,{variables:{url:pageUrl},context:{currentUrl:pageUrl},resolveVariable:async name=>resolver(doc,name)});
    assert.deepEqual(result.errors,[],JSON.stringify(result.errors));
    return result.output;
  };
  const fields=Object.fromEntries(await Promise.all(template.properties.map(async p=>[p.name,await run(p.value)])));
  return {fields, name:await run(template.noteNameFormat), content:await run(template.noteContentFormat)};
}

test('one English schema, user-editable fields and URL triggers', () => {
  assert.equal(template.path,'Geocaching/cache');
  const keys=template.properties.map(p=>p.name);
  assert.equal(keys.length,17); assert.equal(new Set(keys).size,17);
  assert(keys.every(k=>/^[a-z_]+$/.test(k)));
  assert(!keys.includes('description'));
  assert(!keys.includes('location'));
  for(const k of ['found_date','solved_date','solve_started_date','final_coordinates','memo']) {
    assert.equal(template.properties.find(p=>p.name===k).value,'');
  }
  const matches=s=>template.triggers.some(t=>new RegExp(t.slice(1,-1)).test(s));
  assert(matches(url));
  assert(matches('https://geocaching.com/geocache/GCZZTEST'));
  assert(matches('https://www.geocaching.com/seek/cache_details.aspx?wp=GCZZTEST'));
  assert(!matches('https://www.geocaching.com/play/search'));
  assert(!matches('https://geocaching.com.example.invalid/geocache/GCZZTEST'));
});

test('all core fields and note name',async()=>{
  const {fields,name,content}=await render();
  assert.equal(name,'GCZZTEST_Example puzzle cache');
  assert.equal(fields.gc_code,'GCZZTEST');
  assert.equal(fields.name,'Example puzzle cache');
  assert.equal(fields.cache_type,'Mystery Cache');
  assert.equal(fields.difficulty,"3");
  assert.equal(fields.terrain,"1.5");
  assert.equal(fields.size,"Small");
  assert.equal(fields.owner,'Example owner');
  assert.equal(fields.url,url);
  assert.equal(fields.country,'Example Country');
  assert.equal(fields.region,'Example Region');
  assert.equal(fields.posted_coordinates,'N 40° 12.345 E 010° 23.456');
  assert.equal(fields.certitude_url,'https://www.certitudes.org/certitude?wp=GCZZTEST');
  assert(content.includes('Short description.'));
  assert(content.includes('Fictional puzzle description.'));
});

test('corrected coordinates must not overwrite original posted coordinates',async()=>{
  const {fields}=await render(source.replace('"isUserDefined":false','"isUserDefined":true').replace('N 40° 12.345 E 010° 23.456','S 11° 22.333 W 044° 55.666'));
  assert.equal(fields.posted_coordinates,'N 40° 12.345 E 010° 23.456');
  assert.equal(fields.final_coordinates,'');
});

test('legacy original coordinate assignment and southern/western hemispheres',async()=>{
  const {fields}=await render(source.replace('window.userDefinedCoords =','var userDefinedCoords =').replace("N 40° 12.345' E 010° 23.456'","S 12° 34.567' W 123° 45.678'"));
  assert.equal(fields.posted_coordinates,'S 12° 34.567 W 123° 45.678');
});

test('explicitly uncorrected: use displayed coordinates only as fallback',async()=>{
  const {fields}=await render(source.replace(/,"oldLatLngDisplay":"[^"]+"/,''));
  assert.equal(fields.posted_coordinates,'N 40° 12.345 E 010° 23.456');
});

test('unknown, malformed, or corrected without original: visible failure instead of wrong coordinate',async()=>{
  const invalid=[source.replace(/<script>[\s\S]*?<\/script>/,''),source.replace(/window.userDefinedCoords = .*?;/,'window.userDefinedCoords = invalid;'),source.replace('"isUserDefined":false','"isUserDefined":true').replace(/,"oldLatLngDisplay":"[^"]+"/,'')];
  for(const html of invalid) {
    const {fields}=await render(html);
    assert.equal(fields.posted_coordinates,'Extraction failed (check posted coordinates)');
  }
});

test('Japanese prefix, country-only and missing location',async()=>{
  const variants=[
    ['所在地：Example Region, Example Country','Example Country','Example Region'],
    ['所在地: Example Region, Example Country','Example Country','Example Region'],
    ['所在地 ： Example Region, Example Country','Example Country','Example Region'],
    ['所在地　：　Example Region, Example Country','Example Country','Example Region'],
    ['In Example Country','Example Country',''],
    ['In County, Region, Country','Country','County, Region'],
    ['','','']
  ];
  for(const [location,country,region] of variants){
    const {fields,content}=await render(source.replace('In Example Region, Example Country',location));
    assert.equal(fields.country,country);assert.equal(fields.region,region);
    if(country)assert.equal(content.split('\n').find(line=>line.startsWith('- Location on Geocaching.com:')), '- Location on Geocaching.com: '+[region,country].filter(Boolean).join(', '));
    else assert.match(content,/- Location on Geocaching\.com: *\n/);
  }
});

test('description preserves image link and Markdown table',async()=>{
  const {content}=await render();
  assert.match(content,/!\[Example image\]\(https:\/\/example\.invalid\/puzzle\.png\)/);
  assert.match(content,/\|\s*Letter\s*\|\s*Number\s*\|/);
  assert.match(content,/\|\s*A\s*\|\s*1\s*\|/);
});

test('no checker gives empty property',async()=>{
  const {fields}=await render(source.replace(/<a href="https:\/\/www\.certitudes\.org[^"]*">Checker<\/a>/,''));
  assert.equal(fields.certitude_url,'');
});

test('cache type: all 19 known numeric identifiers',async()=>{
  const expected = [
    [2,'Traditional Cache'],[3,'Multi-Cache'],[4,'Virtual Cache'],[5,'Letterbox Hybrid'],
    [6,'Event Cache'],[8,'Mystery Cache'],[9,'Project APE Cache'],[11,'Webcam Cache'],
    [12,'Locationless Cache'],[13,'Cache In Trash Out Event'],[137,'EarthCache'],
    [453,'Mega-Event Cache'],[1304,'GPS Adventures Exhibit'],[1858,'Wherigo Cache'],
    [3653,'Community Celebration Event'],[3773,'Geocaching HQ'],[3774,'Geocaching HQ Celebration'],
    [4738,'Geocaching HQ Block Party'],[7005,'Giga-Event Cache']
  ];
  for(const [id,label] of expected){
    const {fields}=await render(source.replace('window.cacheTypeId = 8;','window.cacheTypeId = '+id+';'));
    assert.equal(fields.cache_type,label);
  }
});

test('cache type: image fallback, authoritative ID, unknown and missing',async()=>{
  const missing=source.replace('window.cacheTypeId = 8; ','');
  const withImage=html=>html.replace('</head>','<meta property="og:image" content="https://www.geocaching.com/images/facebook/wpttypes/137.png"></head>');
  assert.equal((await render(withImage(missing))).fields.cache_type,'EarthCache');
  assert.equal((await render(withImage(source))).fields.cache_type,'Mystery Cache');
  assert.equal((await render(source.replace('window.cacheTypeId = 8;','window.cacheTypeId = 999999;'))).fields.cache_type,'Unknown cache type');
  assert.equal((await render(missing)).fields.cache_type,'Unknown cache type');
});

function withTitle(title, code='GCZZTEST'){
  const escaped=title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return source.replace('Example puzzle cache',()=>escaped).replace('>GCZZTEST</span>','>'+code+'</span>');
}

test('filename removes OS and Obsidian forbidden characters but preserves original property',async()=>{
  const raw='A<>:"/\\|?*#^[]\x01\x7f B 日本😀. ';
  const {name,fields}=await render(withTitle(raw));
  assert.equal(name,'GCZZTEST_A B 日本😀');
  assert.equal(fields.name,raw.trim());
  assert.equal((await render(withTitle('Example cache / Synthetic title'))).name,'GCZZTEST_Example cache Synthetic title');
  assert.equal((await render(withTitle('CON'))).name,'GCZZTEST_CON');
  assert.equal((await render(withTitle('??...'))).name,'GCZZTEST');
  assert.equal((await render(withTitle(''))).name,'GCZZTEST');
});
test('long filenames stay within 240 UTF-8 bytes including extension and preserve complete Unicode code points',async()=>{
  for(const title of ['a'.repeat(1000),'日本語'.repeat(200),'😀'.repeat(300),'a😀国'.repeat(200),'é'.repeat(300),'a'.repeat(218)+'...','%'.repeat(500)]){
    const {name,fields}=await render(withTitle(title,'GC123456789ABCDE'),'https://www.geocaching.com/geocache/GC123456789ABCDE');
    assert(name.startsWith('GC123456789ABCDE_'));
    assert(Buffer.byteLength(name+'.md','utf8')<=240, name);
    assert(name.length+3<=255);
    assert(name.isWellFormed());
    assert(!/[ .]$/.test(name));
    assert.equal(fields.name,title);
  }
  assert.equal((await render(withTitle('A'.repeat(200)))).name,'GCZZTEST_'+'A'.repeat(200));
});

test('difficulty and terrain: all nine rating values, localized labels, numeric properties',async()=>{
  for(const key of ['difficulty','terrain'])assert.equal(template.properties.find(p=>p.name===key).type,'number');
  for(let i=0;i<9;i++){
    const v=String(1+i/2), id=v.replace('.','_');
    const {fields}=await render(source.replaceAll('stars3.gif','stars'+id+'.gif').replaceAll('stars1_5.gif','stars'+id+'.gif').replace('3 out of 5','難易度').replace('1.5 out of 5','地形'));
    assert.equal(fields.difficulty,v);assert.equal(fields.terrain,v);
  }
});
test('rating: missing, out-of-range and malformed icons stay empty',async()=>{
  for(const id of ['0','5_5','6','3.5','3extra','']){
    const {fields}=await render(source.replace('stars3.gif','stars'+id+'.gif').replace('stars1_5.gif','stars'+id+'.gif'));
    assert.equal(fields.difficulty,'');assert.equal(fields.terrain,'');
  }
  const {fields}=await render(source.replace(/<span id="ctl00_ContentBody_(uxLegendScale|Localize12)">.*?<\/span>/g,''));
  assert.equal(fields.difficulty,'');assert.equal(fields.terrain,'');
});
test('size: recognized icon identifiers with localized labels; missing and unknown stay empty',async()=>{
  for(const [id,label] of Object.entries({micro:'Micro',small:'Small',regular:'Regular',large:'Large',other:'Other',not_chosen:'Not chosen',notchosen:'Not chosen',virtual:'Virtual',unknown:'',giant:''})){
    const {fields}=await render(source.replace('small.gif',id+'.gif').replace('Size: Small','サイズ: スモール'));
    assert.equal(fields.size,label);
  }
  assert.equal((await render(source.replace(/<div id="ctl00_ContentBody_size">.*?<\/div>/,''))).fields.size,'');
});

test('GC code fallback from listing URL and legacy wp query',async()=>{
  const html=source.replace(/<span id="ctl00_ContentBody_CoordInfoLinkControl1_uxCoordInfoCode">.*?<\/span>/,'');
  for(const page of [url,'https://geocaching.com/geocache/gczztest','https://www.geocaching.com/seek/cache_details.aspx?wp=GCZZTEST','https://www.geocaching.com/seek/cache_details.aspx?x=1&wp=gczztest&y=2']){
    const {fields,name,content}=await render(html,page);
    assert.equal(fields.gc_code,'GCZZTEST',page);
    assert.equal(name,'GCZZTEST_Example puzzle cache');
    assert(!content.includes('GC code extraction failed'));
  }
  const invalid=await render(source.replace('>GCZZTEST</span>','>not a code</span>'));
  assert.equal(invalid.fields.gc_code,'GCZZTEST');
});
test('missing or conflicting GC code fails visibly, not as a pretend code',async()=>{
  const html=source.replace('>GCZZTEST</span>','></span>');
  for(const [input,page] of [[html,'https://www.geocaching.com/seek/cache_details.aspx?guid=example'],[source,'https://www.geocaching.com/geocache/GCZZOTHER'],[html,'https://geocaching.com.example.invalid/geocache/GCZZTEST'],[html,'https://www.geocaching.com/seek/cache_details.aspx?x=1#wp=GCZZTEST']]){
    const {fields,name,content}=await render(input,page);
    assert.equal(fields.gc_code,'');
    assert.equal(name,'CHECK_GC_CODE_Example puzzle cache');
    assert(content.includes('GC code extraction failed'));
    assert.equal(fields.certitude_url,'');
  }
});
test('script assignments tolerate spacing, tabs and newlines without changing data',async()=>{
  for(const ws of ['', ' ', '\t', '\n  ']){
    const html=source.replace('window.cacheTypeId = ', 'window.cacheTypeId'+ws+'='+ws).replace('window.userDefinedCoords = ','window.userDefinedCoords'+ws+'='+ws);
    const {fields}=await render(html);
    assert.equal(fields.cache_type,'Mystery Cache');
    assert.equal(fields.posted_coordinates,'N 40° 12.345 E 010° 23.456');
    const legacy=await render(html.replace('window.userDefinedCoords','var\tuserDefinedCoords'));
    assert.equal(legacy.fields.posted_coordinates,fields.posted_coordinates);
  }
});
test('Certitude links must be HTTPS, exact host/path and matching GC code',async()=>{
  const original='https://www.certitudes.org/certitude?wp=GCZZTEST';
  for(const invalid of ['https://example.invalid/?next=certitudes.org/certitude?wp=GCZZTEST','https://www.certitudes.org.example.invalid/certitude?wp=GCZZTEST','http://www.certitudes.org/certitude?wp=GCZZTEST','https://www.certitudes.org/certitude-other?wp=GCZZTEST','https://www.certitudes.org/certitude?wp=GCZZOTHER','https://www.certitudes.org/certitude?x=1#wp=GCZZTEST']){
    assert.equal((await render(source.replace(original,invalid))).fields.certitude_url,'',invalid);
  }
  for(const valid of [original,'https://certitudes.org/certitude?wp=gczztest','https://www.certitudes.org/certitude?x=1&amp;wp=GCZZTEST']){
    assert.equal((await render(source.replace(original,valid))).fields.certitude_url,valid.replace('&amp;','&'),valid);
  }
});
