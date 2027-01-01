import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const base = JSON.parse(readFileSync(new URL('../Geocaching.base',import.meta.url),'utf8'));
// Small test adapter for the documented formula subset. Evaluates the actual
// shipped expressions, not a second coordinate conversion implementation.
// Obsidian's proprietary evaluator is not part of this test.
function evaluate(noteData){
 const ctx=vm.createContext({note:noteData,formula:{},file:{ext:'md'},choose:(c,a,b)=>c?a:b,
   list:v=>Array.isArray(v)?v:[v],number:v=>{const n=Number(v);assert(Number.isFinite(n));return n;}});
 vm.runInContext('RegExp.prototype.matches = RegExp.prototype.test;',ctx);
 for(const [name,expr] of Object.entries(base.formulas)){
   ctx.formula[name]=vm.runInContext(expr.replace(/\bif\(/g,'choose('),ctx);
 }
 return JSON.parse(JSON.stringify(ctx.formula));
}
function coords(note,lat,lng,source){
 const f=evaluate(note);
 assert.equal(f.coordinate_valid,true);
 assert.equal(f.coordinate_status,source);
 assert(Math.abs(f.map_coordinates[0]-lat)<1e-10,JSON.stringify(f));
 assert(Math.abs(f.map_coordinates[1]-lng)<1e-10,JSON.stringify(f));
 return f;
}
test('Base has table views and Maps coordinates from calculated formula',()=>{
 const view=base.views.find(v=>v.type==='map');
 assert.equal(view.coordinates,'formula.map_coordinates');
 assert.equal(view.markerColor,'formula.marker_color');
 assert.equal(view.markerIcon,'formula.marker_icon');
 assert(view.filters.and.includes('formula.coordinate_valid'));
 assert.equal(base.views.length,11);
 assert(base.filters.and.includes('note.gc_code'));
});
test('final DDM takes priority over stale legacy and posted coordinates',()=>{
 const f=coords({final_coordinates:"N 10° 12.345' E 020° 30.000'",location:'1,2',posted_coordinates:'N 10 20 E 030 40',cache_type:'Mystery Cache'},10+12.345/60,20+30/60,'Final');
 assert.equal(f.cache_status,'Ready');
});
test('DDM formats, hemispheres, zero and endpoints',()=>{
 for(const [s,lat,lng] of [
  ['n10°12.345 e020°30.000',10+12.345/60,20+30/60],
  ['S 12º 30.000′ W 123º 45.000’',-12.5,-123.75],
  [' N 00 00.000, E 000 00.000 ',0,0],
  ['N 90 0 W 180 0',90,-180],
  ['S 01 0 E 001 0',-1,1],
  ['N 15 12.345 E 025 23.456',15+12.345/60,25+23.456/60]
 ])coords({final_coordinates:s},lat,lng,'Final');
});
test('decimal degrees accepted; legacy text and lists work',()=>{
 coords({final_coordinates:'-33.5, +151.125'},-33.5,151.125,'Final');
 coords({location:'15.20575,25.390933333333333'},15.20575,25.390933333333333,'Legacy location');
 coords({location:[-33.5,151.125]},-33.5,151.125,'Legacy location');
});
test('unresolved uses posted, old Japanese keys also work',()=>{
 const f=coords({posted_coordinates:'N 35 30 E 139 15',cache_type:'Mystery Cache'},35.5,139.25,'Posted');
 assert.equal(f.cache_status,'Unsolved');
 assert.equal(coords({'最終座標':'N 35 30 E 139 15','発見日':'2001-01-01'},35.5,139.25,'Final').cache_status,'Found');
 coords({'公開座標':'S 10 30 W 020 45'},-10.5,-20.75,'Posted');
});
test('missing or invalid coordinates do not produce false pins or fallback',()=>{
 for(const invalid of ['N 35 60 E 139 0','N 90 0.1 E 139 0','N 35 0 E 180 0.01','S 91 0 W 180 0','N 35 -1 E 139 0','N 35 0 E 139 60','N 35 0 S 139 0','91,0','0,-181','1,2,3','bad','Extraction failed (check posted coordinates)']){
  const f=evaluate({final_coordinates:invalid,location:'1,2',posted_coordinates:'3,4'});
  assert.equal(f.coordinate_valid,false,invalid);
  assert.equal(f.map_coordinates,null,invalid);
  assert.equal(f.coordinate_status,'Invalid coordinates',invalid);
 }
 assert.equal(evaluate({}).coordinate_status,'Missing coordinates');
 assert.equal(evaluate({}).map_coordinates,null);
});
test('empty final text falls back but invalid legacy never silently uses posted',()=>{
 coords({final_coordinates:'  ',posted_coordinates:'1,2'},1,2,'Posted');
 const f=evaluate({location:'mistyped',posted_coordinates:'1,2'});
 assert.equal(f.coordinate_valid,false);
 assert.equal(f.map_coordinates,null);
});
test('statuses prefer found date and require a confirmed search location',()=>{
 assert.equal(evaluate({found_date:'2025-01-01',solved_date:'2024-12-31'}).cache_status,'Found');
 assert.equal(evaluate({solved_date:'2001-01-02',cache_type:'Mystery Cache'}).cache_status,'Not found');
 assert.equal(evaluate({location:'1,2',cache_type:'Mystery Cache'}).cache_status,'Unsolved');
 assert.equal(evaluate({cache_type:'Traditional Cache'}).cache_status,'Not found');
 assert.equal(evaluate({cache_type:'Mystery Cache',final_coordinates:'bad'}).cache_status,'Unsolved');
});

test('four specialized maps share coordinates and marker styles with the main map',()=>{
 const all=base.views.filter(v=>v.type==='map');
 assert.equal(all.length,5);
 for(const [tableName,mapName] of [
  ['Unsolved mysteries','Unsolved mysteries map'],
  ['Solved / not found','Solved / not found map'],
  ['Ready to find','Ready to find map'],
  ['Found','Found map']
 ]){
  const table=base.views.find(v=>v.name===tableName);
  const map=all.find(v=>v.name===mapName);
  assert(map);
  for(const key of ['coordinates','markerColor','markerIcon','order'])assert.deepEqual(map[key],all[0][key]);
  assert.deepEqual(map.filters.and,['formula.coordinate_valid',...table.filters.and,...(tableName==='Solved / not found'?['formula.has_final_coordinate']:[])]);
 }
});
test('maps select only their intended status and exclude invalid coordinates',()=>{
 const maps=base.views.filter(v=>v.type==='map');
 const matches=note=>{
  const formula=evaluate(note);
  return maps.filter(v=>v.filters.and.every(expr=>vm.runInNewContext(expr,{formula,note}))).map(v=>v.name);
 };
 const common={cache_type:'Mystery Cache',posted_coordinates:'1,2'};
 assert.deepEqual(matches(common),['Cache map','Unsolved mysteries map']);
 assert.deepEqual(matches({...common,final_coordinates:'3,4'}),['Cache map','Solved / not found map','Ready to find map']);
 assert.deepEqual(matches({...common,solved_date:'2001-01-02'}),['Cache map']);
 assert.deepEqual(matches({...common,found_date:'2001-01-03',final_coordinates:'3,4'}),['Cache map','Found map']);
 assert.deepEqual(matches({...common,'発見日':'2001-01-03'}),['Cache map','Found map']);
 assert.deepEqual(matches({...common,cache_type:'Traditional Cache'}),['Cache map','Ready to find map']);
 assert.deepEqual(matches({...common,final_coordinates:'bad',solved_date:'2001-01-02'}),[]);
 assert.deepEqual(matches({...common,posted_coordinates:'bad',found_date:'2001-01-03'}),[]);
 assert.deepEqual(matches({cache_type:'Mystery Cache'}),[]);
});

test('real-device compatibility: no upper() dependency and lowercase hemispheres preserve signs',()=>{
 assert(!Object.values(base.formulas).some(expr=>/\.upper\s*\(/.test(expr)));
 coords({final_coordinates:"s12°30.000' w123°45.000'"},-12.5,-123.75,'Final');
 coords({posted_coordinates:"n 10° 59.123 E 020° 20.000"},10+59.123/60,20+20/60,'Posted');
 coords({'最終座標':"s 12 30 W 123 45"},-12.5,-123.75,'Final');
 assert.equal(evaluate({}).map_coordinates,null);
});

test('Ready requires confirmed final coordinates, or valid published traditional coordinates',()=>{
 const posted={posted_coordinates:"10,20"};
 for(const kind of ["Mystery Cache","Multi-Cache","Wherigo Cache","Letterbox Hybrid"]){
  const note={...posted,cache_type:kind};
  assert.equal(evaluate(note).cache_status,kind==="Mystery Cache"?"Unsolved":"Not found");
  assert.equal(evaluate({...note,solved_date:"2001-01-02"}).cache_status,"Not found");
  assert.equal(evaluate({...note,location:"30,40"}).ready_for_search,false);
  assert.equal(evaluate({...note,final_coordinates:"not a coordinate"}).ready_for_search,false);
  for(const key of ["final_coordinates","最終座標"]){
   const data={...note,[key]:"30,40"};
   const f=evaluate(data);
   assert.equal(f.cache_status,"Ready");
   assert.deepEqual(f.map_coordinates,[30,40]);
   assert.equal(f.has_final_coordinate,true);
   assert.equal(evaluate({...data,found_date:"2001-01-03"}).cache_status,"Found");
  }
 }
 assert.equal(evaluate({...posted,cache_type:"Traditional Cache"}).cache_status,"Ready");
 assert.equal(evaluate({...posted,cache_type:"Traditional Cache",location:"30,40"}).cache_status,"Not found");
 assert.equal(evaluate({cache_type:"Traditional Cache",posted_coordinates:"bad"}).cache_status,"Not found");
 assert.equal(evaluate({...posted,cache_type:"Traditional Cache",final_coordinates:"bad"}).cache_status,"Not found");
 assert.equal(evaluate({...posted,cache_type:"EarthCache"}).cache_status,"Not found");
 assert.equal(evaluate({...posted,cache_type:"Unknown cache type"}).cache_status,"Not found");
 assert.equal(evaluate({...posted,"最終座標":"30,40"}).cache_status,"Ready");
});
test('solved date without final remains in solved table but excluded from both destination maps',()=>{
 const note={cache_type:"Mystery Cache",posted_coordinates:"10,20",solved_date:"2001-01-02"};
 const formula=evaluate(note);
 const matches=v=>v.filters.and.every(expr=>vm.runInNewContext(expr,{formula,note}));
 for(const [name,expected] of [["Solved / not found",true],["Solved / not found map",false],["Ready to find",false],["Ready to find map",false],["Unsolved mysteries",false]]){
  assert.equal(matches(base.views.find(v=>v.name===name)),expected,name);
 }
});
