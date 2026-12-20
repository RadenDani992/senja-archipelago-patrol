// main.js — flight model, input, chase/cockpit cameras, collisions, landing and crash feel.
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,9000);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.body.appendChild(renderer.domElement);
const world=buildWorld(scene);
const {plane,prop,propDisc,exhaust}=buildAircraft(); scene.add(plane);
const ms=missionState();
const keys={}; let mouseX=0,mouseY=0,cameraMode=0;
addEventListener('keydown',e=>{keys[e.code]=true;
  if(e.code==='KeyC')cameraMode=(cameraMode+1)%2;
  if(e.code==='KeyR')resetFlight();});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('mousemove',e=>{mouseX=(e.clientX/innerWidth-.5)*2;mouseY=(e.clientY/innerHeight-.5)*2;});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
const s={pos:new THREE.Vector3(0,120,640),heading:Math.PI,pitch:0,roll:0,speed:42,throttle:.62,fuel:100,hull:100,crashed:false,onGround:false};
function resetFlight(){s.pos.set(0,120,640);s.heading=Math.PI;s.pitch=0;s.roll=0;s.speed=42;s.throttle=.62;
  s.fuel=Math.max(s.fuel,60);s.hull=100;s.crashed=false;}
// optional ?shot=1..4 poses for screenshots of the real game
const shot=new URLSearchParams(location.search).get('shot');
if(shot==='1'){s.pos.set(-90,190,-60);s.heading=Math.PI+.25;s.roll=-.35;s.pitch=.06;}
if(shot==='2'){s.pos.set(120,150,240);s.heading=Math.PI-.15;s.roll=.3;}
if(shot==='3'){s.pos.set(-300,300,-900);s.heading=Math.PI+.5;s.roll=-.5;s.pitch=.12;ms.ringsHit=3;ms.score=750;}
if(shot==='4'){s.pos.set(0,95,760);s.heading=Math.PI;s.pitch=-.08;}
let last=performance.now(),now=0;
function animate(){
  requestAnimationFrame(animate);
  const t=performance.now(); const dt=Math.min(.05,(t-last)/1000); last=t; now+=dt;
  if(!s.crashed){
    if(keys.ShiftLeft||keys.ShiftRight)s.throttle=Math.min(1,s.throttle+dt*.5);
    if(keys.ControlLeft||keys.ControlRight)s.throttle=Math.max(0,s.throttle-dt*.5);
    const boost=keys.Space&&s.fuel>0;
    const targetSpeed=16+s.throttle*66+(boost?26:0);
    s.speed+=(targetSpeed-s.speed)*dt*.55;
    s.fuel=Math.max(0,s.fuel-dt*(.32+s.throttle*.75+(boost?1.6:0)));
    if(s.fuel<=0)s.throttle=Math.max(0,s.throttle-dt*.3);
    const pitchIn=(keys.KeyW?1:0)-(keys.KeyS?1:0)-mouseY*.55;
    const rollIn=(keys.KeyA?1:0)-(keys.KeyD?1:0)-mouseX*.8;
    const authority=Math.min(1,s.speed/38);
    s.pitch=THREE.MathUtils.clamp(s.pitch+pitchIn*dt*.85*authority,-.85,.85);
    s.pitch*=Math.pow(.35,dt);
    s.roll=THREE.MathUtils.clamp(s.roll+rollIn*dt*2.1*authority,-1.25,1.25);
    s.roll*=Math.pow(.22,dt);
    s.heading-=Math.sin(s.roll)*dt*.92*authority;
    const fwd=new THREE.Vector3(Math.sin(s.heading)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.heading)*Math.cos(s.pitch));
    s.pos.addScaledVector(fwd,s.speed*dt);
    s.pos.y-=Math.max(0,26-s.speed)*dt*.55; // stall sink at low speed
    const ground=terrainHeightAt(world,s.pos.x,s.pos.z);
    s.onGround=false;
    if(s.pos.y<ground+6){
      const gentle=Math.abs(s.pitch)<.22&&Math.abs(s.roll)<.45&&s.speed<58;
      if(gentle){s.pos.y=ground+6;s.onGround=true;s.pitch*=.8;s.roll*=.8;
        s.speed=Math.max(0,s.speed-dt*14);}
      else{s.hull-=34;s.crashed=s.hull<=0||s.speed>70;s.pos.y=ground+6;s.speed*=.35;
        if(!s.crashed){ms.message='⚠ Hard impact! Hull '+Math.round(s.hull)+'%';ms.messageUntil=now+2.4;}}
    }
    if(s.pos.y<7){s.pos.y=7;s.onGround=true;} // floats skim the sea
    s.pos.y=Math.min(s.pos.y,900);
    const edge=Math.hypot(s.pos.x,s.pos.z);
    if(edge>2900){s.heading+=dt*1.4;ms.message='↩ Turn back, pilot — patrol boundary';ms.messageUntil=now+1.2;}
  }
  plane.position.copy(s.pos);
  plane.rotation.set(0,0,0);
  plane.rotateY(s.heading+Math.PI); plane.rotateX(-s.pitch); plane.rotateZ(s.roll);
  prop.rotation.z+=dt*(6+s.throttle*46);
  propDisc.material.opacity=.05+s.throttle*.1;
  exhaust.intensity=keys.Space?2.2:0;
  world.beamPivot.rotation.y=now*.55;
  world.rings.forEach((r,i)=>{r.rotation.y=Math.sin(now*.7+i)*.25;
    const sc=1+Math.sin(now*2.4+i)*.035;r.scale.set(sc,sc,sc);});
  world.clouds.forEach((c,i)=>{c.position.x+=dt*(2.2+i%3);if(c.position.x>2000)c.position.x=-2000;});
  world.boats.forEach((b,i)=>{b.position.y=2+Math.sin(now*1.3+i*2)*.7;b.rotation.z=Math.sin(now+i)*.05;});
  updateMission(ms,world,s.pos,s.pos.y,s.speed,s.onGround,now);
  // cameras: chase that never fights the pilot, or cockpit
  if(cameraMode===0){
    const back=new THREE.Vector3(Math.sin(s.heading),0,Math.cos(s.heading));
    const camPos=s.pos.clone().addScaledVector(back,-46); camPos.y+=15-Math.sin(s.pitch)*10;
    camera.position.lerp(camPos,1-Math.pow(.0015,dt));
    const look=s.pos.clone().addScaledVector(back,60); look.y+=2;
    camera.lookAt(look);
  }else{
    const fwd=new THREE.Vector3(Math.sin(s.heading)*Math.cos(s.pitch),Math.sin(s.pitch),Math.cos(s.heading)*Math.cos(s.pitch));
    camera.position.copy(s.pos).add(new THREE.Vector3(0,3.4,0)).addScaledVector(fwd,2);
    camera.lookAt(s.pos.clone().addScaledVector(fwd,120));
  }
  updateHud(s,ms,now);
  renderer.render(scene,camera);
}
animate();
// ---- polish: engine audio, boost particles, objective marker, title card ----
let audioCtx=null,engineOsc=null,engineGain=null;
function startAudio(){if(audioCtx)return;try{audioCtx=new (window.AudioContext||window.webkitAudioContext)();
  engineOsc=audioCtx.createOscillator();engineOsc.type='sawtooth';
  const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=420;
  engineGain=audioCtx.createGain();engineGain.gain.value=0;
  engineOsc.connect(filter).connect(engineGain).connect(audioCtx.destination);engineOsc.start();}catch(e){}}
addEventListener('keydown',startAudio);addEventListener('pointerdown',startAudio);
function chime(freq){if(!audioCtx)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain();
  o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(.16,audioCtx.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.5);
  o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.55);}
const particleGeo=new THREE.BufferGeometry();
const P_COUNT=240,pPos=new Float32Array(P_COUNT*3),pLife=new Float32Array(P_COUNT);
particleGeo.setAttribute('position',new THREE.BufferAttribute(pPos,3));
const particles=new THREE.Points(particleGeo,new THREE.PointsMaterial({color:0xffc37a,size:2.6,transparent:true,opacity:.85}));
scene.add(particles);let pIndex=0;
const marker=document.createElement('div');
marker.style.cssText='position:fixed;pointer-events:none;color:#ffd76a;font-size:26px;font-weight:bold;text-shadow:0 2px 8px #000;transform:translate(-50%,-50%);z-index:5';
document.body.appendChild(marker);
const titleCard=document.createElement('div');
titleCard.innerHTML='<div style="font-size:44px;font-weight:bold;letter-spacing:3px">SENJA ARCHIPELAGO PATROL</div>'+
 '<div style="font-size:17px;margin-top:10px;line-height:1.7">Patrol the golden-hour archipelago: 8 rings, one runway landing, one volcano survey.<br>'+
 'W/S pitch · A/D bank · Shift/Ctrl throttle · Space boost · C camera · Mouse steer · Touch drag</div>'+
 '<div style="font-size:15px;margin-top:12px;color:#ffd76a">Press any key to fly</div>';
titleCard.style.cssText='position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#ffe9b0;background:rgba(10,18,38,.38);pointer-events:none;z-index:6;text-align:center;font-family:Verdana,sans-serif';
if(!shot)document.body.appendChild(titleCard);
addEventListener('keydown',()=>titleCard.remove(),{once:true});
let lastRings=0,lastScore=0;
setInterval(()=>{
  if(audioCtx&&engineOsc){engineOsc.frequency.value=52+s.throttle*88+(keys.Space?26:0);
    engineGain.gain.value=s.crashed?0:.028+s.throttle*.05;}
  if(ms.ringsHit>lastRings){chime(880);lastRings=ms.ringsHit;}
  if(ms.score>lastScore&&ms.ringsHit===lastRings)chime(660);
  lastScore=ms.score;
  // objective marker projected to screen
  const m=MISSIONS[ms.index];let target=null;
  if(m&&m.type==='rings')target=world.rings[ms.ringsHit]?.position;
  else if(m&&m.type==='volcano'&&!ms.reachedCrater)target=new THREE.Vector3(60,410,-1750);
  else if(m)target=new THREE.Vector3(0,60,420);
  if(target){const v=target.clone().project(camera);
    const dist=Math.round(s.pos.distanceTo(target));
    if(v.z<1){marker.style.display='block';
      marker.style.left=((v.x*.5+.5)*innerWidth)+'px';
      marker.style.top=((-v.y*.5+.5)*innerHeight)+'px';
      marker.textContent='◎ '+dist+'m';}
    else marker.style.display='none';}
  else marker.style.display='none';
  // boost / exhaust particles
  if(keys.Space||s.throttle>.85){for(let k=0;k<3;k++){const i=pIndex++%P_COUNT;
    pPos[i*3]=s.pos.x+(Math.random()-.5)*3;pPos[i*3+1]=s.pos.y+(Math.random()-.5)*3;pPos[i*3+2]=s.pos.z+(Math.random()-.5)*3;
    pLife[i]=1;}}
  for(let i=0;i<P_COUNT;i++){if(pLife[i]>0){pLife[i]-=.03;pPos[i*3+1]-=.35;
    if(pLife[i]<=0)pPos[i*3+1]=-999;}}
  particleGeo.attributes.position.needsUpdate=true;
},50);
// touch steering: drag to bank/pitch, two-finger tap boost
let touchStart=null;
addEventListener('touchstart',e=>{touchStart=e.touches[0];startAudio();titleCard.remove();},{passive:true});
addEventListener('touchmove',e=>{if(!touchStart)return;const t=e.touches[0];
  mouseX=THREE.MathUtils.clamp((t.clientX-touchStart.clientX)/160,-1,1);
  mouseY=THREE.MathUtils.clamp((t.clientY-touchStart.clientY)/160,-1,1);},{passive:true});
addEventListener('touchend',()=>{mouseX=0;mouseY=0;touchStart=null;});
