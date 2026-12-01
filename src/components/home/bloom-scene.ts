import * as T from "three";

// A repeatable limewash surface: broad brush marks underneath fine mineral grains.
function plaster() {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 512;
  const ctx = tile.getContext("2d")!;
  let seed = 197;
  const random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  ctx.fillStyle = "#dfdacb";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 34000; i++) {
    const broad = i < 520;
    ctx.fillStyle = random() > .48 ? "rgba(255,250,225,.13)" : "rgba(94,86,70,.10)";
    ctx.beginPath();
    ctx.ellipse(random()*512, random()*512, broad ? 3+random()*8 : .3+random()*1.2, broad ? 1+random()*4 : .35+random(), random()*Math.PI, 0, Math.PI*2);
    ctx.fill();
  }
  const map = new T.CanvasTexture(tile);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(3, 2);
  return map;
}

// The midrib rises above the margins and the serrated tip curls toward the sun.
function blade(leaf: boolean) {
  const xyz: number[] = [], colors: number[] = [], index: number[] = [];
  const steps = 32, across = 12;
  const base = new T.Color(leaf ? "#304a27" : "#343472");
  const tip = new T.Color(leaf ? "#8b9c4e" : "#9599f4");
  const color = new T.Color();
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    for (let j = 0; j <= across; j++) {
      const s = j / across * 2 - 1;
      const width = Math.sin(Math.PI * Math.pow(t,leaf ? .92 : 1.55)) ** .7;
      xyz.push(s * width * (leaf ? .21 : .22), t - (leaf ? 0 : .045 * t ** 4 * Math.cos(9*s)), .14*Math.sin(t*3.6) + .11*s*s*width + .045*Math.cos(10*s)*width*(leaf ? .12 : 1));
      color.copy(base).lerp(tip, .18 + .7*t - .12*Math.abs(s));
      colors.push(color.r,color.g,color.b);
      if (i<steps && j<across) {
        const k = i*(across+1)+j;
        index.push(k,k+1,k+across+1,k+1,k+across+2,k+across+1);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
  geo.setAttribute("color",new T.Float32BufferAttribute(colors,3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  return geo;
}

export function mountBloom(canvas: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({canvas,antialias:true,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.setClearColor(0xdbcca9);
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-2,2,2,-2,.1,30);
  camera.position.set(2.25,2.65,7);
  camera.lookAt(0,1.16,0);
  const map = plaster();
  const lime = new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:.009,roughness:1});
  const floor = new T.MeshStandardMaterial({map,color:0xab9778,roughness:1});
  const joint = new T.MeshStandardMaterial({color:0x877562,roughness:1});
  const box = new T.BoxGeometry();
  function block(x:number,y:number,z:number,w:number,h:number,d:number,mat:T.Material) {
    const m = new T.Mesh(box,mat);
    m.position.set(x,y,z); m.scale.set(w,h,d); m.receiveShadow = m.castShadow = true;
    scene.add(m);
  }
  // Two intersecting walls and a low stone sill frame the plant at their foot.
  block(0,2,-.62,16,8,.3,lime);
  block(2.32,2,1.55,.3,8,4.5,lime);
  block(0,-.25,2,16,.42,8,floor);
  block(0,.04,-.04,12,.16,.73,joint);
  for (let i=-4; i<5; i++) block(i*1.37+.66,.087,-.04,1.355,.16,.75,lime);
  const plant = new T.Group();
  plant.position.set(-.025,.162,.30);
  scene.add(plant);
  const green = new T.MeshStandardMaterial({color:0x526437,roughness:.92});
  const skin = new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86});
  const pollen = new T.MeshStandardMaterial({color:0xd49426,roughness:.95});
  const seed = new T.MeshStandardMaterial({color:0x654715,roughness:1});
  const sphere = new T.SphereGeometry(1,16,12);
  const petal = blade(false), leaf = blade(true);
  function part(parent:T.Object3D,geometry:T.BufferGeometry,material:T.Material) {
    const mesh = new T.Mesh(geometry,material);
    mesh.castShadow = true;
    parent.add(mesh); return mesh;
  }
  const point = (x:number,y:number,z:number) => new T.Vector3(x,y,z);
  function stalk(points:T.Vector3[],radius:number) {
    part(plant,new T.TubeGeometry(new T.CatmullRomCurve3(points),28,radius,7,false),green);
  }
  const top = point(.25,1.62,.12);
  stalk([point(0,0,0),point(-.12,.48,.04),point(.12,1.15,.08),top],.021);
  stalk([point(-.09,.58,.03),point(-.34,.78,.06),point(-.51,1.12,.09)],.014);
  const bud = part(plant,sphere,green);
  bud.position.set(-.51,1.13,.09); bud.scale.set(.067,.125,.065); bud.rotation.z=.35;
  for (const [x,y,angle,length] of [[-.08,.34,1.25,.64],[-.1,.5,-1.12,.76],[-.29,.77,1.05,.37],[.06,.98,.94,.53],[.13,1.16,-1.06,.37]]) {
    const m = part(plant,leaf,skin);
    m.position.set(x,y,.07); m.rotation.set(.27,.25,angle); m.scale.setScalar(length);
  }
  const flower = new T.Group();
  flower.position.copy(top); plant.add(flower);
  for (let i=0; i<25; i++) {
    const inner = i>=14;
    const m = part(flower,petal,skin);
    m.rotation.order="ZXY";
    m.rotation.z = (inner ? (i-14+.4)/11 : i/14)*Math.PI*2;
    m.rotation.x = (inner ? .26 : -.13) + .08*Math.sin(i*3.4);
    m.scale.setScalar((inner ? .42 : .58) + .038*Math.cos(i*6.1));
  }
  const heart = part(flower,sphere,seed);
  heart.scale.set(.121,.12,.068); heart.position.z=.034;
  for (let i=0;i<48;i++) {
    const r=.015*Math.sqrt(i), a=i*2.4;
    const dot=part(flower,sphere,pollen);
    dot.scale.setScalar(.016); dot.position.set(r*Math.cos(a),r*Math.sin(a),.111-r*.4);
  }
  scene.add(new T.HemisphereLight(0xfff5de,0xa9a399,1.23));
  const sun=new T.DirectionalLight(0xfff4e3,2.5);
  sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:.1,far:16});
  sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias=.006; sun.shadow.radius=4; sun.shadow.intensity=.78;
  sun.target.position.set(0,1,0); scene.add(sun,sun.target);

  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const target=new T.Vector2(-.32,.6), current=new T.Vector2(.28,.25);
  let frame=0, visible=false, previous=0;
  function render(now:number) {
    frame=0;
    if (!visible || document.hidden) return;
    const dt=previous ? Math.min(.05,(now-previous)/1000) : 1/60;
    previous=now;
    current.lerp(target,reduced.matches ? 1 : 1-Math.exp(-dt*7));
    flower.rotation.set(-.2-current.y*.65,.27+current.x*.97,-current.x*.12,"YXZ");
    sun.position.set(-1.5+current.x*4.5,3.3+current.y*2.1,3.6);
    renderer.render(scene,camera);
    canvas.dataset.ready="true";
    if (current.distanceToSquared(target)>.000003) frame=requestAnimationFrame(render);
  }
  function wake() {
    if (visible && !document.hidden && !frame) { previous=0; frame=requestAnimationFrame(render); }
  }
  function follow(e:PointerEvent) {
    if (!visible) return;
    const rect=canvas.getBoundingClientRect();
    // Use the projected flower centre, so the same sunlight works over the page copy.
    const centre=flower.getWorldPosition(new T.Vector3()).project(camera);
    const fx=rect.left+(.5+centre.x*.5)*rect.width, fy=rect.top+(.5-centre.y*.5)*rect.height;
    target.set(Math.tanh((e.clientX-fx)/(rect.width*.38)),Math.tanh((fy-e.clientY)/(rect.height*.4)));
    wake();
  }
  function resize() {
    const {width,height}=canvas.getBoundingClientRect();
    if (!width || !height) return;
    camera.top=Math.max(1.57,1.37*height/width); camera.bottom=-camera.top;
    camera.right=camera.top*width/height; camera.left=-camera.right;
    camera.updateProjectionMatrix(); renderer.setSize(width,height,false); wake();
  }
  const size=new ResizeObserver(resize);
  const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; wake();});
  size.observe(canvas); view.observe(canvas);
  window.addEventListener("pointermove",follow,{passive:true});
  window.addEventListener("pointerdown",follow,{passive:true});
  document.addEventListener("visibilitychange",wake);
  resize();
  return () => {
    cancelAnimationFrame(frame); size.disconnect(); view.disconnect();
    window.removeEventListener("pointermove",follow); window.removeEventListener("pointerdown",follow);
    document.removeEventListener("visibilitychange",wake);
    const geometries=new Set<T.BufferGeometry>();
    scene.traverse(o=>{if(o instanceof T.Mesh) geometries.add(o.geometry);});
    geometries.forEach(g=>g.dispose());
    [lime,floor,joint,green,skin,seed,pollen].forEach(m=>m.dispose());
    map.dispose(); sun.shadow.dispose(); renderer.dispose();
  };
}
