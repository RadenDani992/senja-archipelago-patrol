// missions.js — three sorties with different goals, fuel and damage turning flight into decisions.
const MISSIONS=[
 {name:'Sortie 1 · Ring Runner',goal:'Fly through all 8 golden rings over the archipelago',type:'rings',target:8},
 {name:'Sortie 2 · Lighthouse Dash',goal:'Circle the lighthouse beam, then land on the runway',type:'land',target:1},
 {name:'Sortie 3 · Volcano Survey',goal:'Reach the volcano crater above 380 m and return to land',type:'volcano',target:1}];
function missionState(){return {index:0,ringsHit:0,score:0,done:false,message:'',messageUntil:0};}
function updateMission(ms,world,pos,altitude,speed,onGround,now){
  const m=MISSIONS[ms.index]; if(!m||ms.done)return;
  if(m.type==='rings'){
    const ring=world.rings[ms.ringsHit];
    if(ring&&pos.distanceTo(ring.position)<38){
      ring.material.color.set(0x7dff8a); ms.ringsHit++; ms.score+=250;
      ms.message='Ring '+ms.ringsHit+' / 8 ✓  +250'; ms.messageUntil=now+2.4;
      const next=world.rings[ms.ringsHit]; if(next)next.material.color.set(0xffd76a);
      if(ms.ringsHit>=8){ms.score+=1000;advanceMission(ms,now,'All rings cleared! +1000');}}
  }else if(m.type==='land'){
    if(onGround&&Math.abs(pos.x)<26&&pos.z>150&&pos.z<690&&speed<26){
      ms.score+=1200;advanceMission(ms,now,'Smooth landing, pilot! +1200');}
  }else if(m.type==='volcano'){
    if(!ms.reachedCrater&&Math.hypot(pos.x-60,pos.z+1750)<190&&altitude>380){
      ms.reachedCrater=true;ms.score+=800;ms.message='Crater surveyed ✓ Now land back home';ms.messageUntil=now+3;}
    if(ms.reachedCrater&&onGround&&Math.abs(pos.x)<26&&pos.z>150&&pos.z<690&&speed<26){
      ms.score+=1500;ms.done=true;ms.message='🏆 ARCHIPELAGO SECURED · Final score '+ms.score;ms.messageUntil=now+99;}
  }
}
function advanceMission(ms,now,text){
  ms.index++; ms.message=text+'\n'+(MISSIONS[ms.index]?MISSIONS[ms.index].name:''); ms.messageUntil=now+3.4;
}
