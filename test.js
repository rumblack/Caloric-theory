const assert=require('node:assert/strict');
global.window=global;require('./config.js');
const E=require('./engine.js'),C=CONFIG;
let n=0;const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const heat=dist=>dist<C.heatFirst?0:1+Math.floor((dist-C.heatFirst)/C.heatDistance);
const ex=E.solve('MT','D2',['D1','ST']);
assert.ok(E.validSecondFire(ex.assign,ex.buff,ex.anchors));
assert.equal(heat(1.99),0);assert.equal(heat(2),1);assert.equal(heat(9.99),1);assert.equal(heat(10),2);assert.equal(heat(18),3);assert.equal(E.cases().length,80);
for(const s of E.cases()){
  assert.equal(s.middle.length,4);
  const used=new Set();
  for(const r of s.middle){const expected=E.order(r).find(l=>(E.isTH(r)?'AD':'BC').includes(l)&&!used.has(l)&&s.buff[s.anchors[l]]!==s.buff[r]);assert.equal(s.assign[r],expected);assert.ok((E.isTH(r)?'AD':'BC').includes(s.assign[r]));used.add(expected);}
  assert.equal(new Set([s.assign[s.middle.filter(E.isTH)[0]],s.assign[s.middle.filter(E.isTH)[1]]]).size,2);
  assert.equal(new Set(Object.values(s.assign)).size,4);
  assert.ok(E.validSecondFire(s.assign,s.buff,s.anchors));
  for(const l of 'ABCD'){
    const rs=E.roles.filter(r=>s.spot[r]===l);assert.equal(rs.length,2);assert.notEqual(s.buff[rs[0]],s.buff[rs[1]]);
  }
  for(const r of [s.th,s.dps]){
    const l=s.spot[r];
    const hit=E.roles.filter(q=>d(C.markers[l],s.middle.includes(q)?C.origin:C.markers[s.spot[q]])<=C.initialRadius);
    assert.equal(hit.length,5);assert.ok(s.middle.every(q=>hit.includes(q)));
  }
  for(const branch of ['AC','BD']){
    n++;
    const picks=E.roles.filter(r=>s.buff[r]==='fire' && branch.includes(s.spot[r]));
    assert.equal(picks.length,2);
    assert.ok(E.isTH(picks[0])!==E.isTH(picks[1]));
    for(const r of E.roles){
      const l=s.spot[r],w=s.buff[r]==='wind',dist=(s.middle.includes(r)?d(C.origin,C.markers[l]):0)+(w?d(C.markers[l],C.outer[l]):d(C.markers[l],C.markers[E.finalSpot(l,branch)]));
      assert.ok(3+heat(dist)<5);
    }
    for(const l of 'BD') assert.equal(E.roles.filter(r=>s.buff[r]==='fire'&&E.finalSpot(s.spot[r],branch)===l).length,2);
  }
}
console.log(`${n}/160 valid configuration × final branch checks passed; second fire always 1TH+1D`);

assert.equal(E.solve('MT','D2',['D1','H2']),null);
for(const r of E.roles)for(const kind of ['pre','mate','brain','wind','fire'])assert.ok(E.cases().some(s=>kind==='pre'?[s.th,s.dps].includes(r):kind==='mate'?[s.anchors.A,s.anchors.C].includes(r):s.middle.includes(r)&&(kind==='brain'||s.buff[r]===kind)));
console.log('80/80 strict central TH A/D and DPS B/C assignments; all role scenario filters nonempty');
