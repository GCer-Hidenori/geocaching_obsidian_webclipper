import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const template=JSON.parse(read('geocaching-clipper.json'));
const base=JSON.parse(read('Geocaching.base'));
for(const [file,other] of [['README.md','README.ja.md'],['README.ja.md','README.md']]){
  test(file+' documents installation and matches the distributed files',()=>{
    const doc=read(file);
    assert(doc.includes('('+other+')'));
    for(const item of ['geocaching-clipper.json','Geocaching.base',template.path,template.name,'https://obsidian.md/download','https://obsidian.md/clipper','https://obsidian.md/help/vault','https://community.obsidian.md/plugins/maps','https://obsidian.md/help/bases/views/map','MyNotes','Add to Obsidian','All caches','Cache map','Map coordinates (calculated)','CHECK_GC_CODE','Coordinate issues']) assert(doc.includes(item),item);
    for(const p of template.properties) {
      const line=doc.split('\n').find(l=>l.startsWith('| `'+p.name+'` |'));
      assert(line,p.name);
      assert.equal(/\*\*(Manual|手動)\*\*/.test(line),p.value==='',p.name);
    }
    for(const v of ['All caches','Cache map','Coordinate issues']) assert(base.views.some(view=>view.name===v));
    for(const link of doc.matchAll(/\]\(([^)]+)\)/g)){
      if(!link[1].includes('://')&&!link[1].startsWith('#')) assert(existsSync(new URL('../'+link[1],import.meta.url)),link[1]);
    }
  });
}
