import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const src=readFileSync(process.argv[2] || new URL('./seo-report.mjs',import.meta.url),'utf8');
const row=(id,name,count)=>({dimensionValues:[{value:id},{value:name}],metricValues:[{value:String(count)}]});
const box=vm.createContext({
 ga:async req=>{
  if(req.dimensions?.[0].name!=='customEvent:form_id')return {};
  assert.equal(req.dimensionFilter.andGroup.expressions[0].filter.stringFilter.value,'Organic Search');
  assert.equal(req.dateRanges[0].startDate,'28daysAgo');
  return {rows:[row('contact_page','form_start',3),row('contact_page','form_submit',2),
    row('quote_modal','generate_lead',1),row('(not set)','generate_lead',2),row('homepage_contact','form_open',51)]};
 },
 gsc:async req=>{
   const f=req.dimensionFilterGroups[0].filters[0];assert.equal(f.operator,'excludingRegex');
   const re=new RegExp(f.expression.replace('(?i)',''),'i');
   assert.ok(re.test('WONLY X70') && re.test('王力') && !re.test('door manufacturer'));
   return {rows:[{clicks:0,impressions:1422}]};
 }
});
vm.runInContext(src.slice(src.indexOf('const tot ='),src.indexOf('async function getGsc'))+src.slice(src.indexOf('const R7 ='),src.indexOf('function advice(')),box);
const result=await vm.runInContext('getGa4()',box);
assert.deepEqual(JSON.parse(JSON.stringify(result.forms28)),{homepage_contact:[0,0,0],contact_page:[3,2,0],quote_modal:[0,0,1],unassigned:[0,0,2]});
assert.equal((await box.nonBrand('a','b')).impressions,1422);
box.ga=async req=>{if(req.dimensions?.[0].name==='customEvent:form_id')throw Error('no dimension');return {}};
assert.equal((await box.getGa4()).forms28,null);
console.log('PASS organic forms, unknown IDs, non-brand exclusion, unavailable dimension');
