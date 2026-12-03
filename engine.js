(function(root){
const roles=['MT','ST','H1','H2','D1','D2','D3','D4'],mt=['MT','H1','D1','D3'],pairs=[['MT','ST'],['H1','H2'],['D1','D2'],['D3','D4']],letters=['A','B','C','D'];
const mate=r=>pairs.find(p=>p.includes(r)).find(x=>x!==r),isTH=r=>roles.indexOf(r)<4,order=r=>mt.includes(r)?['D','C','B','A']:['A','B','C','D'];
function validSecondFire(assign,buff,anchors){
  return roles.filter(r=>buff[r]==='fire'&&isTH(r)).length===2 && roles.filter(r=>buff[r]==='fire'&&!isTH(r)).length===2;
}
function finalOptions(s){
  const fire=roles.filter(r=>s.buff[r]==='fire');
  return fire.flatMap((r,i)=>fire.slice(i+1).map(q=>[r,q]));
}
// Cumulative movement since heat activation; first threshold 2, then every 8 yalms.
function movementHeat(distance,first,step){return distance+1e-8<first?0:1+Math.floor((distance-first+1e-8)/step);}
function finalSpot(l,s,picks){
  if(l==='B'||l==='D')return l;
  const active=k=>picks.some(r=>s.spot[r]===k);
  const cw=l==='A'?'B':'D', ccw=l==='A'?'D':'B';
  if(active(l)!==active(cw))return cw;
  if(active(l)!==active(ccw))return ccw;
  throw Error('最後分攤無合法方向');
}
function solve(th,dps,winds){
  const anchors={D:th,B:dps,C:mate(th),A:mate(dps)},middle=roles.filter(r=>!Object.values(anchors).includes(r)),wind=new Set([th,dps,...winds]),buff=Object.fromEntries(roles.map(r=>[r,wind.has(r)?'wind':'fire']));
  const ordered=[...middle.filter(isTH),...middle.filter(r=>!isTH(r))];
  const assign={},used=new Set();
  for(const r of ordered){
    const eligible=order(r).filter(k=>!used.has(k)&&buff[anchors[k]]!==buff[r]);
    // Priority: direction, same MT/ST group, then same TH/DD category.
    const direction=order(r);
    const sameGroup=k=>mt.includes(anchors[k])===mt.includes(r);
    const sameRole=k=>isTH(anchors[k])===isTH(r);
    eligible.sort((a,b)=>direction.indexOf(a)-direction.indexOf(b)||Number(sameGroup(b))-Number(sameGroup(a))||Number(sameRole(b))-Number(sameRole(a)));
    const l=eligible[0]; // Unique marker direction makes the secondary tie-breakers inactive.
    if(!l)return null;
    assign[r]=l;used.add(l);
  }
  if(!validSecondFire(assign,buff,anchors))return null;
  const spot={...Object.fromEntries(Object.entries(anchors).map(([k,r])=>[r,k])),...assign};
  return {th,dps,anchors,middle,buff,assign,spot};
}
function cases(){const out=[];for(const th of roles.slice(0,4))for(const dps of roles.slice(4)){const rest=roles.filter(r=>r!==th&&r!==dps);for(let i=0;i<rest.length;i++)for(let j=i+1;j<rest.length;j++){const s=solve(th,dps,[rest[i],rest[j]]);if(s&&new Set(s.middle.map(r=>s.buff[r])).size>1&&new Set(Object.values(s.anchors).map(r=>s.buff[r])).size>1)out.push(s);}}return out;}
root.Caloric={roles,mt,pairs,isTH,order,solve,cases,finalSpot,finalOptions,validSecondFire,movementHeat};if(typeof module!=='undefined')module.exports=root.Caloric;
})(typeof window!=='undefined'?window:globalThis);
