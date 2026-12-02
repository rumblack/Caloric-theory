const assert=require('node:assert/strict');
global.window=global;require('./config.js');
const E=require('./engine.js'),C=CONFIG;
let n=0;const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const heat=dist=>dist<C.heatFirst?0:1+Math.floor((dist-C.heatFirst)/C.heatDistance);
const ex=E.solve('MT','D2',['D1','H2']);
assert.ok(E.validSecondFire(ex.assign,ex.buff,ex.anchors));
assert.equal(heat(1.99),0);assert.equal(heat(2),1);assert.equal(heat(9.99),1);assert.equal(heat(10),2);assert.equal(heat(18),3);assert.equal(E.cases().length,128);
for(const s of E.cases()){
  assert.equal(s.middle.length,4);
  const used=new Set();
  for(const r of s.middle){const eligible=E.order(r).filter(l=>!used.has(l)&&s.buff[s.anchors[l]]!==s.buff[r]);const rank=l=>2*Number(E.isTH(s.anchors[l])!==E.isTH(r))+Number(E.mt.includes(s.anchors[l])!==E.mt.includes(r));const expected=eligible.slice().sort((a,b)=>rank(a)-rank(b))[0];assert.equal(s.assign[r],expected);used.add(expected);}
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
  for(const picks of E.finalOptions(s)){
    n++;
    assert.equal(picks.length,2);
    assert.equal(new Set(picks).size,2);assert.ok(picks.every(r=>s.buff[r]==='fire'));
    for(const r of E.roles){
      const l=s.spot[r],w=s.buff[r]==='wind',dist=(s.middle.includes(r)?d(C.origin,C.markers[l]):0)+(w?d(C.markers[l],C.outer[l]):d(C.markers[l],C.markers[E.finalSpot(l,s,picks)]));
      assert.ok(3+heat(dist)<5);
    }
    for(const l of 'BD'){const rs=E.roles.filter(r=>s.buff[r]==='fire'&&E.finalSpot(s.spot[r],s,picks)===l);assert.equal(rs.length,2);assert.equal(rs.filter(r=>picks.includes(r)).length,1);}
    for(const l of 'AC'){const cw=l==='A'?'B':'D';const active=k=>picks.some(r=>s.spot[r]===k);assert.equal(E.finalSpot(l,s,picks),active(l)!==active(cw)?cw:(l==='A'?'D':'B'));}
    for(const r of E.roles.filter(r=>s.buff[r]==='wind'))for(const q of E.roles.filter(r=>s.buff[r]==='fire'))assert.ok(d(C.outer[s.spot[r]],C.markers[E.finalSpot(s.spot[q],s,picks)])>=C.windRadius);
  }
}
console.log(`${n}/768 valid configuration × random final fire checks passed; second fire unrestricted`);

assert.deepEqual(E.solve('MT','D2',['D1','H2']).assign,{H1:'D',H2:'C',D3:'A',D4:'B'});
const report=E.solve('ST','D3',['H1','D2']);assert.equal(report.assign.D2,'A');assert.equal(report.anchors.A,'D4');
assert.deepEqual(report.assign,{H1:'C',H2:'D',D1:'B',D2:'A'});
// Given the two healer destinations reported by the player, the remaining DPS still select by full direction.
const used=new Set(['C','D']);for(const r of ['D1','D2']){const l=E.order(r).find(l=>!used.has(l)&&report.buff[report.anchors[l]]!==report.buff[r]);assert.equal(l,r==='D1'?'B':'A');used.add(l);}
for(const r of E.roles)for(const kind of ['pre','mate','brain','wind','fire'])assert.ok(E.cases().some(s=>kind==='pre'?[s.th,s.dps].includes(r):kind==='mate'?[s.anchors.A,s.anchors.C].includes(r):s.middle.includes(r)&&(kind==='brain'||s.buff[r]===kind)));
console.log('128/128 role-priority direction assignments; all role scenario filters nonempty');

for(const s of E.cases()){assert.ok(E.isTH(s.th));assert.ok(!E.isTH(s.dps));assert.equal(s.buff[s.th],"wind");assert.equal(s.buff[s.dps],"wind");}
assert.equal(new Set(E.cases().map(s=>s.th+"/"+s.dps)).size,16);
assert.equal(E.solve("MT","D2",["H1","D1"]).assign.H2,"D");

const counts={};for(const s of E.cases()){assert.equal(new Set(s.middle.map(r=>s.buff[r])).size,2);assert.equal(new Set(Object.values(s.anchors).map(r=>s.buff[r])).size,2);const k=s.th+"/"+s.dps;counts[k]=(counts[k]||0)+1;}assert.equal(Object.keys(counts).length,16);assert.ok(Object.values(counts).every(n=>n===8));console.log("128/128 mixed inner/outer; 16/16 equally sized opening groups");

for(const [pre,mate] of [[C.demoInitial,C.demoInitialMate],[C.practiceNpcDelay.initial,C.practiceNpcDelay.initialMate]]){assert.ok(pre<mate);assert.ok(mate-pre>4/C.speed);assert.ok(mate+4/C.speed<C.phaseSeconds[0]);}console.log('Opening delay order and arrival window passed (demo / practice)');

assert.equal(n,768);console.log("768/768 clockwise priority, one marked + one unmarked per stack, wind separation passed");

const patterns={};let cwCount=0,ccwCount=0;for(const s of E.cases()){const options=E.finalOptions(s);assert.equal(options.length,6);assert.equal(new Set(options.map(p=>p.join(','))).size,6);for(const picks of options){const k=picks.map(r=>s.spot[r]).sort().join('');patterns[k]=(patterns[k]||0)+1;if(E.finalSpot('A',s,picks)==='B')cwCount++;else ccwCount++;}}assert.deepEqual(Object.keys(patterns).sort(),['AB','AC','AD','BC','BD','CD']);assert.ok(Object.values(patterns).every(n=>n===128));assert.equal(cwCount,512);assert.equal(ccwCount,256);console.log('Final patterns',patterns,'CW',cwCount,'CCW',ccwCount);
for(const [d,h] of [[0,0],[1.999,0],[2,1],[2.001,1],[9.999,1],[10,2],[17.999,2],[18,3],[26,4]])assert.equal(E.movementHeat(d,C.heatFirst,C.heatDistance),h);console.log('Immediate cumulative movement heat threshold checks passed');
