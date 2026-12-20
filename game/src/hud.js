// hud.js — lit instruments: altitude, speed, heading compass, fuel, hull, mission card.
const hudEls={inst:document.getElementById('instruments'),mission:document.getElementById('mission'),center:document.getElementById('center')};
function compass(deg){const dirs=['N','NE','E','SE','S','SW','W','NW'];return dirs[Math.round(((deg%360)+360)%360/45)%8];}
function updateHud(s,ms,now){
  const heading=((s.heading*180/Math.PI)%360+360)%360;
  hudEls.inst.innerHTML=
   'ALT&nbsp;&nbsp;<b>'+Math.max(0,Math.round(s.pos.y))+' m</b><br>'+
   'SPD&nbsp;&nbsp;<b>'+Math.round(s.speed*3.6)+' km/h</b><br>'+
   'HDG&nbsp;&nbsp;<b>'+String(Math.round(heading)).padStart(3,'0')+'° '+compass(heading)+'</b><br>'+
   'FUEL<div class="bar" style="width:190px"><div class="fill" style="width:'+s.fuel+'%"></div></div>'+
   'HULL<div class="bar" style="width:190px"><div class="fill" style="width:'+s.hull+'%;background:linear-gradient(90deg,#3fae5a,#9fe870)"></div></div>';
  const m=MISSIONS[ms.index];
  hudEls.mission.innerHTML='<b>'+(m?m.name:'Patrol complete')+'</b><br>'+(m?m.goal:'Free flight over the Senja archipelago.')+
   '<br><br>⭐ Score <b>'+ms.score+'</b>'+(m&&m.type==='rings'?'<br>◎ Rings '+ms.ringsHit+' / 8':'');
  hudEls.center.textContent=(now<ms.messageUntil)?ms.message:(s.crashed?'💥 CRASHED — press R to restart':'');
}
