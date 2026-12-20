// world.js — golden-hour archipelago: sea, islands, volcano, runway, lighthouse, clouds, rings.
function buildWorld(scene){
  scene.fog=new THREE.Fog(0xf2a65e,300,2600);
  const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,24,16),new THREE.ShaderMaterial({side:THREE.BackSide,
    vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 v;void main(){float h=normalize(v).y;vec3 c=mix(vec3(1.,.55,.3),vec3(.25,.45,.85),smoothstep(-.05,.55,h));c=mix(vec3(1.,.8,.45),c,smoothstep(-.12,.08,h));gl_FragColor=vec4(c,1.);}'}));
  scene.add(sky);
  const sun=new THREE.DirectionalLight(0xffc37a,2.4); sun.position.set(-600,320,-900); scene.add(sun);
  scene.add(new THREE.HemisphereLight(0xbfd9ff,0x8a5a33,.85));
  const sunBall=new THREE.Mesh(new THREE.SphereGeometry(90,20,20),new THREE.MeshBasicMaterial({color:0xffe3a1}));
  sunBall.position.set(-1500,420,-2300); scene.add(sunBall);
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(7000,7000,48,48),
    new THREE.MeshPhongMaterial({color:0x14607e,shininess:140,specular:0xffb36a}));
  sea.rotation.x=-Math.PI/2; sea.position.y=-2; scene.add(sea);
  const islands=[];
  function island(x,z,r,h,seed){
    const geo=new THREE.ConeGeometry(r,h,26,6); const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++){const px=pos.getX(i),pz=pos.getZ(i);
      const n=Math.sin(px*.045+seed)*Math.cos(pz*.05+seed*2)*r*.14;
      pos.setY(i,pos.getY(i)+n*(1-Math.abs(pos.getY(i))/(h/2+1)));}
    geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:0x3f7d44}));
    m.position.set(x,h/2-14,z); scene.add(m); islands.push({x,z,r,h});
    const sand=new THREE.Mesh(new THREE.CylinderGeometry(r*1.04,r*1.12,7,26),new THREE.MeshLambertMaterial({color:0xe8cf96}));
    sand.position.set(x,0,z); scene.add(sand);
    for(let i=0;i<Math.floor(r/16);i++){const a=Math.random()*6.28,d=r*(.25+Math.random()*.55);
      const tx=x+Math.cos(a)*d,tz=z+Math.sin(a)*d,ty=h*(1-d/r)-8;
      const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.7,1,9,5),new THREE.MeshLambertMaterial({color:0x7a5230}));
      trunk.position.set(tx,ty+4,tz); trunk.rotation.z=.18; scene.add(trunk);
      const crown=new THREE.Mesh(new THREE.ConeGeometry(6,7,7),new THREE.MeshLambertMaterial({color:0x2e8b4f}));
      crown.position.set(tx+1.6,ty+11,tz); scene.add(crown);}
    return m;}
  island(-420,-520,300,150,3); island(520,-760,360,190,7); island(-80,-1250,430,250,11);
  island(760,180,280,120,5); island(-820,260,330,160,9); island(180,760,300,130,13); island(-560,980,380,180,17);
  // volcano with glowing crater
  const volc=island(60,-1750,560,430,23);
  const crater=new THREE.Mesh(new THREE.CylinderGeometry(58,80,26,20),new THREE.MeshBasicMaterial({color:0xff6a26}));
  crater.position.set(60,408,-1750); scene.add(crater);
  // runway island + strip + lights
  const strip=new THREE.Mesh(new THREE.BoxGeometry(46,3,560),new THREE.MeshLambertMaterial({color:0x2c2f36}));
  strip.position.set(0,42,420); scene.add(strip);
  for(let i=0;i<14;i++){const dash=new THREE.Mesh(new THREE.BoxGeometry(2.4,.4,20),new THREE.MeshBasicMaterial({color:0xffffff}));
    dash.position.set(0,44,170+i*38); scene.add(dash);
    for(const sx of[-26,26]){const lamp=new THREE.Mesh(new THREE.SphereGeometry(1.7,8,8),new THREE.MeshBasicMaterial({color:0xffd76a}));
      lamp.position.set(sx,46,160+i*40); scene.add(lamp);}}
  const base=new THREE.Mesh(new THREE.CylinderGeometry(150,190,46,22),new THREE.MeshLambertMaterial({color:0x4c8a52}));
  base.position.set(0,18,420); scene.add(base);
  // lighthouse with rotating beam
  const tower=new THREE.Mesh(new THREE.CylinderGeometry(7,10,64,12),new THREE.MeshLambertMaterial({color:0xf3ead8}));
  tower.position.set(150,74,180); scene.add(tower);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(8.4,9.2,14,12),new THREE.MeshLambertMaterial({color:0xc23b2e}));
  band.position.set(150,86,180); scene.add(band);
  const beam=new THREE.Mesh(new THREE.ConeGeometry(26,340,14,1,true),
    new THREE.MeshBasicMaterial({color:0xffe9a8,transparent:true,opacity:.28,depthWrite:false}));
  beam.rotation.z=Math.PI/2; const beamPivot=new THREE.Group(); beam.position.x=170;
  beamPivot.add(beam); beamPivot.position.set(150,108,180); scene.add(beamPivot);
  // village houses with lit windows
  for(let i=0;i<26;i++){const a=Math.random()*6.28,d=90+Math.random()*130;
    const hx=Math.cos(a)*d,hz=420+Math.sin(a)*d*.8;
    const house=new THREE.Mesh(new THREE.BoxGeometry(13,9,13),new THREE.MeshLambertMaterial({color:0xe8dcc4}));
    house.position.set(hx,48,hz); scene.add(house);
    const roof=new THREE.Mesh(new THREE.ConeGeometry(11,7,4),new THREE.MeshLambertMaterial({color:0xa84a32}));
    roof.position.set(hx,56,hz); roof.rotation.y=.78; scene.add(roof);
    const win=new THREE.Mesh(new THREE.BoxGeometry(3,3,.4),new THREE.MeshBasicMaterial({color:0xffd76a}));
    win.position.set(hx,48,hz+6.7); scene.add(win);}
  // clouds
  const clouds=[];
  const cloudMat=new THREE.MeshLambertMaterial({color:0xfff2df,transparent:true,opacity:.92});
  for(let i=0;i<34;i++){const g=new THREE.Group();
    for(let j=0;j<5;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(18+Math.random()*26,10,8),cloudMat);
      s.position.set(j*26-52,Math.random()*10,Math.random()*20-10); s.scale.y=.55; g.add(s);}
    g.position.set((Math.random()-.5)*3600,300+Math.random()*260,(Math.random()-.5)*3600);
    scene.add(g); clouds.push(g);}
  // target rings (mission gates)
  const rings=[];
  const ringDefs=[[0,150,-260],[-380,210,-620],[430,260,-900],[-60,330,-1350],[620,300,-420],[-700,260,120],[240,190,760],[0,120,300]];
  ringDefs.forEach((p,i)=>{
    const ring=new THREE.Mesh(new THREE.TorusGeometry(34,3.2,12,40),
      new THREE.MeshBasicMaterial({color:i===0?0xffd76a:0x59d8ff}));
    ring.position.set(p[0],p[1],p[2]); scene.add(ring); rings.push(ring);});
  // boats
  const boats=[];
  for(let i=0;i<7;i++){const b=new THREE.Group();
    const hull=new THREE.Mesh(new THREE.BoxGeometry(9,4,30),new THREE.MeshLambertMaterial({color:0x8a4a2e})); b.add(hull);
    const sail=new THREE.Mesh(new THREE.ConeGeometry(9,26,3),new THREE.MeshLambertMaterial({color:0xfff4e0}));
    sail.position.y=15; sail.scale.z=.18; b.add(sail);
    b.position.set((Math.random()-.5)*2400,2,(Math.random()-.5)*2400);
    b.rotation.y=Math.random()*6.28; scene.add(b); boats.push(b);}
  return {islands,rings,clouds,boats,beamPivot,sea};
}
function terrainHeightAt(world,x,z){
  let h=0;
  for(const isl of world.islands){const d=Math.hypot(x-isl.x,z-isl.z);
    if(d<isl.r) h=Math.max(h,isl.h*(1-d/isl.r)-10);}
  if(Math.abs(x)<170&&z>120&&z<720) h=Math.max(h,44);
  return h;
}
