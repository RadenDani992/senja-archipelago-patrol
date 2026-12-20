// aircraft.js — the patrol plane: built fuselage, wings, spinning prop, lit cockpit, nav lights.
function buildAircraft(){
  const plane=new THREE.Group();
  const red=new THREE.MeshPhongMaterial({color:0xc23b2e,shininess:70});
  const cream=new THREE.MeshPhongMaterial({color:0xf3ead8,shininess:60});
  const dark=new THREE.MeshPhongMaterial({color:0x2c2f36,shininess:40});
  const body=new THREE.Mesh(new THREE.CylinderGeometry(2.1,1.1,17,14),red);
  body.rotation.x=Math.PI/2; plane.add(body);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(2.15,14,12),cream);
  nose.position.z=-8.4; nose.scale.z=.8; plane.add(nose);
  const canopy=new THREE.Mesh(new THREE.SphereGeometry(1.85,14,12),
    new THREE.MeshPhongMaterial({color:0x9fd8ff,shininess:160,transparent:true,opacity:.82}));
  canopy.position.set(0,1.7,-2.4); canopy.scale.set(.92,.78,1.7); plane.add(canopy);
  const pilotHead=new THREE.Mesh(new THREE.SphereGeometry(.78,10,8),new THREE.MeshLambertMaterial({color:0xe8b48c}));
  pilotHead.position.set(0,1.85,-2.2); plane.add(pilotHead);
  const helmet=new THREE.Mesh(new THREE.SphereGeometry(.86,10,8,0,6.3,0,1.7),new THREE.MeshLambertMaterial({color:0x7a4a21}));
  helmet.position.copy(pilotHead.position); plane.add(helmet);
  const wing=new THREE.Mesh(new THREE.BoxGeometry(27,.45,4.6),cream);
  wing.position.set(0,.4,-3.4); plane.add(wing);
  for(const sx of[-13.4,13.4]){const tip=new THREE.Mesh(new THREE.BoxGeometry(1.6,.55,4.6),red);
    tip.position.set(sx,.4,-3.4); plane.add(tip);
    const nav=new THREE.Mesh(new THREE.SphereGeometry(.55,8,8),
      new THREE.MeshBasicMaterial({color:sx<0?0xff4444:0x44ff88}));
    nav.position.set(sx*1.02,.4,-3.4); plane.add(nav);}
  const tailWing=new THREE.Mesh(new THREE.BoxGeometry(10,.4,3),cream);
  tailWing.position.set(0,1.1,7.8); plane.add(tailWing);
  const fin=new THREE.Mesh(new THREE.BoxGeometry(.45,5.2,3.6),red);
  fin.position.set(0,3,7.9); plane.add(fin);
  const stripe=new THREE.Mesh(new THREE.CylinderGeometry(2.16,2.16,2.2,14,1,true),cream);
  stripe.rotation.x=Math.PI/2; stripe.position.z=3.4; plane.add(stripe);
  const prop=new THREE.Group();
  for(let i=0;i<3;i++){const blade=new THREE.Mesh(new THREE.BoxGeometry(.85,7.6,.22),dark);
    blade.position.y=3.4; const holder=new THREE.Group(); holder.add(blade);
    holder.rotation.z=i*2.094; prop.add(holder);}
  const spinner=new THREE.Mesh(new THREE.ConeGeometry(1.1,2.6,12),red);
  spinner.rotation.x=-Math.PI/2; prop.add(spinner);
  prop.position.z=-10.4; plane.add(prop);
  const propDisc=new THREE.Mesh(new THREE.CircleGeometry(7.4,28),
    new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.10,side:THREE.DoubleSide,depthWrite:false}));
  propDisc.position.z=-10.2; plane.add(propDisc);
  for(const sx of[-3.4,3.4]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,3.4,6),dark);
    leg.position.set(sx,-2.6,-3); plane.add(leg);
    const wheel=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.8,12),dark);
    wheel.rotation.z=Math.PI/2; wheel.position.set(sx,-4.4,-3); plane.add(wheel);
    const float_=new THREE.Mesh(new THREE.CylinderGeometry(.9,.55,9,10),cream);
    float_.rotation.x=Math.PI/2; float_.position.set(sx,-5.6,-2.4); plane.add(float_);}
  const exhaust=new THREE.PointLight(0xffa040,0,40); exhaust.position.set(0,0,9); plane.add(exhaust);
  return {plane,prop,propDisc,exhaust};
}
