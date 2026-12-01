(function(root){
const roles=['MT','ST','H1','H2','D1','D2','D3','D4'],mt=['MT','H1','D1','D3'],pairs=[['MT','ST'],['H1','H2'],['D1','D2'],['D3','D4']],letters=['A','B','C','D'];
const mate=r=>pairs.find(p=>p.includes(r)).find(x=>x!==r),isTH=r=>roles.indexOf(r)<4,order=r=>mt.includes(r)?['D','C','B','A']:['A','B','C','D'];
function validSecondFire(assign,buff,anchors){
  const spot={...Object.fromEntries(Object.entries(anchors).map(([k,r])=>[r,k])),...assign};
  const fireAt=l=>roles.filter(r=>spot[r]===l&&buff[r]==='fire')[0];
  const ac=[fireAt('A'),fireAt('C')], bd=[fireAt('B'),fireAt('D')];
  return ac.every(Boolean)&&bd.every(Boolean)&&isTH(ac[0])!==isTH(ac[1])&&isTH(bd[0])!==isTH(bd[1]);
}
function solve(th,dps,winds){
  const anchors={D:th,B:dps,C:mate(th),A:mate(dps)},middle=roles.filter(r=>!Object.values(anchors).includes(r)),wind=new Set([th,dps,...winds]),buff=Object.fromEntries(roles.map(r=>[r,wind.has(r)?'wind':'fire']));
  const ordered=[...middle.filter(isTH),...middle.filter(r=>!isTH(r))];
  const assign={},used=new Set();
  for(const r of ordered){
    const eligible=order(r).filter(k=>!used.has(k)&&buff[anchors[k]]!==buff[r]);
    const preferred=eligible.filter(k=>isTH(anchors[k])===isTH(r));
    const pool=preferred.length?preferred:eligible;
    const l=pool.find(k=>mt.includes(anchors[k])===mt.includes(r))||pool[0];
    if(!l)return null;
    assign[r]=l;used.add(l);
  }
  if(!validSecondFire(assign,buff,anchors))return null;
  const spot={...Object.fromEntries(Object.entries(anchors).map(([k,r])=>[r,k])),...assign};
  return {th,dps,anchors,middle,buff,assign,spot};
}
function cases(){const out=[];for(const th of roles.slice(0,4))for(const dps of roles.slice(4)){const rest=roles.filter(r=>r!==th&&r!==dps);for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){const s=solve(th,dps,[rest[i],rest[j]]);if(s&&new Set(s.middle.map(r=>s.buff[r])).size>1&&new Set(Object.values(s.anchors).map(r=>s.buff[r])).size>1)out.push(s);}}return out;}
function finalSpot(l,branch){return l==='A'?(branch==='AC'?'B':'D'):l==='C'?(branch==='AC'?'D':'B'):l;}
root.Caloric={roles,mt,pairs,isTH,order,solve,cases,finalSpot,validSecondFire};if(typeof module!=='undefined')module.exports=root.Caloric;
})(typeof window!=='undefined'?window:globalThis);
