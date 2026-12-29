(() => {
const clamp = n => Math.min(1, Math.max(0, n));
function smooth(a,b,x) {
  const t = clamp((x-a)/(b-a));
  return t*t*(3-2*t);
}
const tau = 2*Math.PI;
const assets = new URL(".",document.currentScript.src);

// Poses are evaluated directly from travelled distance, including in reverse.
// Both legs solve against a planted ankle instead of rotating around the pelvis.
function bend(x,y,u,v,a,b,side) {
  const dx=u-x, dy=v-y;
  const d=Math.max(.01,Math.hypot(dx,dy));
  const along=(a*a-b*b+d*d)/(2*d);
  const offset=side*Math.sqrt(Math.max(0,a*a-along*along));
  return [x+(dx*along+dy*offset)/d,y+(dy*along-dx*offset)/d];
}

// World coordinates use the trail as y=0. The three paintings are in pixels
// on step-hiker.webp. Keep each rigid and rotate it about its real joint.
const stride = 265.38;
function prepareHiker(sheet) {
  const part = (x,y,w,h,clip,shadow=false,blendKnee=false) => {
    const c=document.createElement("canvas");
    c.width=w;c.height=h;
    const ctx=c.getContext("2d");
    ctx.translate(-x,-y);
    if(clip)ctx.clip(new Path2D(clip));
    if(shadow)ctx.filter="brightness(.72) saturate(.88)";
    ctx.drawImage(sheet,0,0);
    if(blendKnee) {
      // Fade just the overlapping skin, leaving the outside silhouette crisp.
      const mask=ctx.createRadialGradient(1005,822,15,1005,822,53);
      mask.addColorStop(0,"#0000");mask.addColorStop(1,"#000");
      ctx.globalCompositeOperation="destination-in";
      ctx.fillStyle=mask;ctx.fillRect(x,y,w,h);
    }
    return (g,ax,ay)=>g.drawImage(c,x-ax,y-ay);
  };
  // The two sides overlap inside a fold; the grip stays on the same piece
  // as the wrist, cuff and fingers throughout the pole's recovery.
  const torso=part(24,0,676,924,"M0 0H700V545L569 612Q564 731 516 726L556 740L668 940H0Z");
  const sleeve=part(424,544,390,210,"M450 660Q470 594 547 595L569 616L650 542H820V760H510Q450 729 450 660Z");
  // Round the overlap at the knee and tuck the sock inside the collar.
  const legs = [true,false].map(shadow=>({
    thigh:part(844,218,308,641,"M850 210H1160V750L1080 774C1081 845 971 847 958 785L944 738H850Z",shadow,true),
    shin:part(1245,244,212,505,"M1240 235H1440L1384 697L1292 749H1240Z",shadow),
    boot:part(1244,673,367,256,"M1240 743L1335 727L1385 682H1620V940H1240Z",shadow)
  }));
  return {torso,sleeve,legs};
}

function paintHiker(g,art,steps,grade,arrival) {
  const phase=steps*tau;
  const hip=-238-7*Math.sin(phase)**2;
  const lean=.016+grade*.38+.041*Math.cos(phase)-.078*arrival;
  function joint(x,y,angle,scale,paint,ax,ay) {
    g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,scale);
    paint(g,ax,ay);g.restore();
  }
  function leg(near) {
    const p=(steps+(near ? .5 : 0))%1;
    const legArt=art.legs[near?1:0];
    const swing=clamp((p-.52)/.48);
    const lift=Math.sin(Math.PI*swing);
    const x=67-stride*(p-smooth(0,1,swing));
    // Roll from heel to toe. The lowest point on the outsole determines
    // the ankle's height on the ground; the toe clears it during recovery.
    const roll=.28*Math.exp(-(((p-.57)/.119)**2))-.085*Math.cos(tau*p);
    const sole=28+Math.max(-11*roll,38*roll);
    const y=-sole+(near?3:0)-lift*(29+9*Math.cos(Math.PI*swing));
    const dx=near?-3:3;
    const [kx,ky]=bend(dx,hip,x,y,111,110,1);
    const upper=Math.atan2(dx-kx,ky-hip)+.051;
    const lower=Math.atan2(kx-x,y-ky)-.039;
    g.save();
    g.translate(x+12,0);g.scale(1,.11);
    const shade=g.createRadialGradient(0,0,0,0,0,52);
    shade.addColorStop(0,"#111c2b9c");shade.addColorStop(1,"#111c2b00");
    g.globalAlpha=1-lift;g.fillStyle=shade;g.fillRect(-52,-52,104,104);g.restore();
    joint(kx,ky,lower,.238,legArt.shin,1356,320);
    joint(x,y,roll,.238,legArt.boot,1338,782);
    joint(dx,hip,upper,.284,legArt.thigh,994,383);
  }
  leg(false);
  leg(true);

  // One pole plant per stride, opposite the near leg. Solve the painted
  // forearm angle from the fixed shaft length instead of stretching the arm.
  const p=steps%1;
  const tipX=160-stride*(p-smooth(.52,1,p));
  const tipY=-20*Math.sin(Math.PI*clamp((p-.52)/.48))**2;
  const scale=.275;
  const ex=scale*(126*Math.cos(lean)+172*Math.sin(lean));
  const ey=hip+scale*(126*Math.sin(lean)-172*Math.cos(lean));
  const length=284;
  const reach=scale*242;
  const wristY=tipY-Math.sqrt(length**2-(tipX-ex-reach)**2);
  const angle=Math.asin(Math.max(-.39,Math.min(.32,(wristY-ey)/reach)));
  const hx=ex+reach*Math.cos(angle), hy=ey+reach*Math.sin(angle);
  joint(0,hip,lean,scale,art.torso,384,835);
  g.save();
  g.translate(hx,hy);g.rotate(Math.atan2(hx-tipX,tipY-hy));
  const shaft=g.createLinearGradient(-2,0,2,0);
  shaft.addColorStop(0,"#152434");shaft.addColorStop(.6,"#364045");shaft.addColorStop(.8,"#c79a5b");shaft.addColorStop(1,"#161c29");
  g.fillStyle=shaft;
  g.fillRect(-2,0,4,length*.6);g.fillRect(-1.5,length*.6,3,length*.4);
  g.fillStyle="#242730";
  g.fillRect(-2.6,length*.6,5.2,8);g.fillRect(-6,length-11,12,2.5);
  g.restore();
  joint(ex,ey,angle,scale,art.sleeve,510,663);
}

// Warm flashes follow the bends of the stream in the source painting.
// Scroll supplies the phase, so stopping or reversing never restarts a loop.
function valley(g, image, w, h, t, alpha) {
  const zoom = Math.max(w / image.width, h / image.height) * (1.43 - .06 * t);
  const width = image.width * zoom;
  const x = (w-width) * (w<=h ? .707 + t*.07 : .55 + t*.17);
  const y = (h-image.height*zoom) * .14;
  g.save();
  g.translate(x,y);
  g.scale(zoom,zoom);
  g.globalAlpha=alpha;
  g.drawImage(image,0,0);
  g.fillStyle="#fff4bc";
  for(const [sx,sy] of [[1050,294],[1092,311],[1176,308],[1123,475],[1090,500],[1120,527],[1222,590],[1308,635]]){
    for(let i=0;i<5;i++){
      const glow = .5+.5*Math.sin(i*13+sx+t*15);
      g.globalAlpha=alpha*glow*.88;
      g.fillRect(sx+15*Math.cos(i*9),sy+i*3,1+glow*7,1.4);
    }
  }
  g.restore();
}

function eveningSky(g,w,h,t,alpha) {
  const sky=g.createLinearGradient(0,0,0,h*.83);
  sky.addColorStop(0,"#061638ef");
  sky.addColorStop(.34,"#0b2b61dc");
  sky.addColorStop(.62,"#333e8096");
  sky.addColorStop(.86,"#ff87643b");
  sky.addColorStop(1,"#ff9e5100");
  g.save();
  g.globalAlpha=alpha;
  g.fillStyle=sky;
  g.fillRect(0,0,w,h);
  g.fillStyle="#fff7db";
  for(let i=0;i<145;i++){
    const x=((i*.618034+.1)%1)*w;
    const y=((i*i*.2777+.035)%1)*h*.49;
    const size=.35+((i*17)%19)*.037;
    g.globalAlpha=alpha*(.58+.35*Math.sin(i*3+t*7));
    g.beginPath();
    g.arc(x,y,size,0,tau);
    g.fill();
  }
  g.restore();
}

// The ground and bridge are expressed in the same world units as the gait.
// Parallax layers are drawn back to front, with one shared camera and horizon.
function landscape(g,images,w,h,t,passage,pull,end) {
  const portrait=w<=h;
  const intro=smooth(.04,.96,t), sunset=smooth(end-.8,end-.02,t);
  const travel=Math.min(end,t);
  // Land at double support on every section marker, in either direction.
  const span=1.75*travel+.125*(1-Math.cos(travel*Math.PI));
  const distance=span*stride;
  const scale=(portrait?Math.min(h*.397,w*.96):h*.607)/470 *
    (1-.16*Math.sin(Math.PI*t/(end+.3))-.038*Math.sin(t*3.5));
  const x=w*(portrait?.646-.065*intro:.742-.026*intro)-w*.105*sunset;
  const y=h*(portrait?.855-.227*intro:.817)-h*.035*Math.sin(.82*t) + h*smooth(.04,.84,passage);
  const grade=-.06+.055*Math.sin(t*1.8);
  const shade=smooth(2.32,2.82,t)*(1-smooth(3.12,3.79,t));
  const scene=(img,anchor,alpha,offset)=>{
    if(alpha<=0)return;
    const zoom=Math.max(w/img.width,h/img.height)*1.11;
    const a=img.width*zoom,b=img.height*zoom;
    const shift=(w-a)*clamp(anchor+offset*(portrait?.1:.28));
    g.globalAlpha=alpha;
    g.drawImage(img,shift,(h-b)*(.5-.28*Math.sin(t*1.44)),a,b);
    g.globalAlpha=1;
  };
  const a=smooth(.17,.88,t),b=smooth(1.14,1.92,t);
  if(a<1)scene(images.blue,portrait?.44:.63,1,t);
  if(b<1)scene(images.wood,.59,a,t-1);
  const river=smooth(3.12,3.87,t), stars=smooth(4.12,4.91,t);
  if(river<1)scene(images.water,.52,b,t-2.12);
  if(shade>0)scene(images.wood,.66,shade,t-3);
  if(river>0 && stars<1)valley(g,images.vista,w,h,t-4,river);
  if(stars>0 && sunset<1){
    scene(images.blue,portrait?.36:.12,stars,t-5);
    eveningSky(g,w,h,t-5,stars);
  }
  const vista=smooth(.12,.74,passage);
  if(vista<1)scene(images.gold,portrait?.595:.24,sunset,t-end);
  if(vista>0){
    const img=images.vista;
    const zoom=Math.max(w/img.width,h/img.height)*(1+.37*(1-smooth(0,1,pull)));
    const a=img.width*zoom,b=img.height*zoom;
    g.globalAlpha=vista;
    g.drawImage(img,(w-a)*(portrait?.65:.62),(h-b)*.5,a,b);
    g.globalAlpha=1;
    if(passage>=.84)return;
  }

  g.save();
  g.translate(x,y);g.scale(scale,scale);g.rotate(grade);
  const width=w/scale;
  // Two passes of nearby firs occlude the change of valley without cutting the shot.
  function fir(pos,height,opacity) {
    const size=height*images.pine.width/images.pine.height;
    if(pos+size*.5 < -x/scale || pos-size*.5>(w-x)/scale || opacity<=0)return;
    g.globalAlpha=opacity;
    g.drawImage(images.pine,pos-size*.5,-height+34,size,height);
    g.globalAlpha=1;
  }
  fir(65-distance*.99,950,smooth(.05,.48,t)*(1-smooth(1.1,1.83,t)));
  fir(687-distance*.79,535,smooth(.4,1,t)*(1-smooth(1.35,1.97,t)));
  fir(1680-distance*.89,890,shade);
  fir(910-distance*.84,710,shade);
  const bridge=smooth(2.23,2.81,t)*(1-smooth(3.14,3.74,t));
  if(bridge<1){
    g.globalAlpha=1-bridge;
    g.fillStyle="#18384a";
    g.fillRect(-width,125,2*width,2*h/scale);
    const strip=images.grass;
    const length=2400, rise=length*strip.height/strip.width;
    for(let start=-((distance+1300)%length)-Math.ceil(width/length)*length;start<width;start+=length){
      const odd=Math.round((start+distance+1300)/length)%2;
      g.save();
      g.translate(start+(odd?length:0),-rise*.796);
      if(odd)g.scale(-1,1);
      g.drawImage(strip,0,0,length+.7,rise);
      g.restore();
    }
    g.globalAlpha=1;
  }
  if(bridge>0){
    const beam=(x1,y1,x2,y2,col,thick)=>{
      g.strokeStyle=col;g.lineWidth=thick;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();
    };
    g.globalAlpha=bridge;
    g.fillStyle="#1f2837";g.fillRect(-width,-8,width*2,92);
    for(let k=-Math.ceil(width/385)-1;k<=width/385+1;k++){
      const i=k*385-distance%385;
      beam(i,-216,i,50,"#442c27",21);beam(i+5,-216,i+5,40,"#c37e42",5);
      for(const j of [-200,-117]){
        g.beginPath();g.moveTo(i,j);g.quadraticCurveTo(i+192,j+42,i+385,j);
        g.strokeStyle="#392329";g.lineWidth=10;g.stroke();
        g.strokeStyle="#e2aa68";g.lineWidth=4;g.stroke();
      }
    }
    for(let i=-Math.ceil(width/55)*55-distance%55;i<width;i+=55){
      g.fillStyle="#d39857";g.fillRect(i,-14,54,36);
      g.fillStyle="#835337";g.fillRect(i,22,54,15);
      beam(i+4,2,i+40,1,"#b36c39",2);beam(i,20,i+51,20,"#ffda85",3);
      beam(i+39,11,i+41,11,"#533f30",4);
    }
    g.globalAlpha=1;
  }
  const shadow=g.createRadialGradient(-24,0,1,-24,0,170);
  shadow.addColorStop(0,"#0d182bc9");shadow.addColorStop(1,"#07183000");
  g.save();g.scale(1,.09);g.fillStyle=shadow;g.fillRect(-210,-160,330,320);g.restore();
  paintHiker(g,images.hiker,span,grade,sunset);
  // A few foreground blades overlap the boots so the soles sit in the grass.
  g.globalAlpha=1-bridge;
  for(let i=Math.floor(distance/8)-38;i<Math.floor(distance/8)+38;i++){
    const bladeX=i*8-distance+4*Math.sin(i*15);
    g.beginPath();g.moveTo(bladeX,12);
    g.lineTo(bladeX+6,1+6*Math.sin(i*3.96));
    g.strokeStyle=i%3 ? "#677c29" : "#a8ad3d";g.lineWidth=1.5;g.stroke();
  }
  g.globalAlpha=1;
  g.restore();
  if(sunset>0){
    const light=g.createLinearGradient(0,h*.52,0,h);
    light.addColorStop(0,"#fda14c00");light.addColorStop(.36,"#eb77372c");light.addColorStop(1,"#120d30ec");
    g.fillStyle=light;g.globalAlpha=sunset*(1-smooth(.25,.8,passage));g.fillRect(0,0,w,h);g.globalAlpha=1;
  }
}

function createWalk(hero, schedule, signal, reduce, end) {
  const images={};
  const canvas=document.createElement("canvas");
  canvas.setAttribute("aria-hidden","true");
  canvas.className="trail-reel";
  const g=canvas.getContext("2d",{alpha:false});
  let loading=false, ready=false, previous=-1, previousPull=-1;
  let width=0,height=0;
  function load() {
    loading=true;
    Promise.all(["blue","wood","water","gold","grass","pine","hiker","vista"].map(async name=>{
      const img=new Image();
      img.src=new URL(name==="vista" ? "wild-vista.webp" : "step-"+name+".webp",assets).href;
      await img.decode();
      images[name]=name==="hiker" ? prepareHiker(img) : img;
    })).then(()=>{
      if(signal.aborted)return;
      ready=true;
      hero.querySelector(".wild-still").after(canvas);
      schedule();
    }).catch(()=>{ /* Keep the illustrated scenes if any image failed to decode. */ });
  }
  return {
    render(t, moving, resize, passage, pull) {
      if(!moving || !g || reduce.matches)return false;
      if(!loading)load();
      if(!ready)return false;
      if(resize || !width){
        width=hero.clientWidth;height=hero.clientHeight;
        const ratio=Math.min(devicePixelRatio,1.6,2100/Math.max(width,height));
        canvas.width=width*ratio;canvas.height=height*ratio;
        g.setTransform(ratio,0,0,ratio,0,0);
      }
      if(resize || previous!==t || previousPull!==pull)landscape(g,images,width,height,t,passage,pull,end);
      previousPull=pull;
      previous=t;
      return true;
    },
    dispose:()=>canvas.remove()
  };
}


class HikeTour extends HTMLElement {
  connectedCallback() {
    this.frame = requestAnimationFrame(() => this.start());
  }

  disconnectedCallback() {
    cancelAnimationFrame(this.frame);
    this.cleanup?.();
  }

  start() {
    this.frame = 0;
    const route = this.parentElement;
    const hero = route.previousElementSibling;
    const album = document.getElementById("life");
    const atlas = document.getElementById("work-atlas");
    const art = [...this.querySelectorAll(".trail-art i")];
    const stops = [...this.querySelectorAll(".hike-stations article")];
    const bar = this.querySelector(".hike-console");
    const steps = [...bar.querySelectorAll("[data-stop]")];
    const next = bar.querySelector("[data-next]");
    const back = bar.querySelector("[data-back]");
    const toggle = this.querySelector(".trail-view");
    const overview = this.querySelector(".trail-overview");
    const events = new AbortController();
    const listen = (el, type, fn) => el.addEventListener(type, fn, {signal:events.signal});
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const last = stops.length - 1;
    const skyStop = stops.findIndex(stop => stop.id === "stop-ai");
    route.style.setProperty("--travel", (100 + (last + .3)*86) + "svh");
    let current = -1;
    const markers = stops.map((stop,i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.pin = i;
      button.setAttribute("aria-label",stop.dataset.place + " · " + stop.querySelector(".hike-sign").firstChild.textContent.trim());
      const num = document.createElement("small");
      num.textContent = steps[i].textContent;
      button.append(num, stop.dataset.place);
      overview.querySelector("nav").append(button);
      listen(button, "click", () => {
        toggle.click();
        toggle.focus({preventScroll:true});
        go(i, true);
      });
      return button;
    });

    function select(index) {
      if (index === current) return;
      current = index;
      stops.forEach((stop,i) => {
        stop.hidden = i !== index;
        if (i === index) steps[i].setAttribute("aria-current", "step");
        else steps[i].removeAttribute("aria-current");
        markers[i].setAttribute("aria-pressed", String(i === index));
      });
      back.disabled = index === 0;
      next.firstChild.textContent = index === last ? "生活碎片 " : "继续前进 ";
      next.setAttribute("aria-label", index === last ? "生活碎片" : "继续前进，到" + stops[index+1].dataset.place);
    }

    // The page remains a native scroller. Only the camera playhead has inertia.
    let progress = 0, velocity = 0, lastTime = 0, needsLayout = true;
    const schedule = () => {
      if (!this.frame) this.frame = requestAnimationFrame(draw);
    };
    let lastPull = -1;
    const walk = createWalk(hero, schedule, events.signal, reduce, stops.length);
    const draw = now => {
      this.frame = 0;
      const bounds = route.getBoundingClientRect();
      const height = this.offsetHeight;
      const length = bounds.height - height;
      const moving = length > 0 && !reduce.matches;
      const target = !moving ? Math.max(1,current+1) : bounds.top >= 0 ?
        clamp(1-bounds.top/height) : 1 + (last+.3) * clamp(-bounds.top/length);
      const dt = Math.max(.001,Math.min(.064, (now-lastTime)/1000));
      lastTime = now;
      if (!moving || needsLayout || bounds.bottom <= 0) {
        progress = target;
        velocity = 0;
      } else {
        // Closed form critical damping is independent of the monitor refresh rate.
        const omega = 25;
        const error = progress - target;
        const slope = velocity + error*omega;
        const decay = Math.exp(-omega*dt);
        const change = (error + slope*dt)*decay - error;
        progress += Math.max(-dt*3.4,Math.min(dt*3.4,change));
        velocity = Math.max(-3.4,Math.min(3.4,(velocity-omega*slope*dt)*decay));
        if (Math.abs(progress-target)<.00015 && Math.abs(velocity)<.01) {
          progress = target;
          velocity = 0;
        } else schedule();
      }

      const t = Math.max(0,Math.min(progress, last+1.3));
      const index = Math.max(0,Math.min(last,Math.round(t)-1));
      select(index);
      const enter = moving ? smooth(.29,.8,t) : 1;
      const exit = moving ? smooth(.03,.52,t) : 0;
      this.style.translate = moving ? "0 " + -Math.max(0,bounds.top) + "px" : "";
      this.style.opacity = enter;
      hero.style.setProperty("--departure", exit);
      hero.inert = moving && t > .43;
      hero.style.setProperty("--sky-shade",1-enter);
      hero.toggleAttribute("data-behind", moving && t >= .92);
      this.inert = moving && t <= .43;
      const shift = moving ? Math.min(t,stops.length)-index-1 : 0;
      const captionMotion = clamp(Math.abs(velocity)*1.6);
      const skyPhase = moving ? t-skyStop-1 : index-skyStop;
      this.style.setProperty("--starlight", smooth(-.83,-.04,skyPhase)*(1-smooth(.13,.78,skyPhase)));
      this.style.setProperty("--constellation", smooth(-.76,-.015,skyPhase));
      this.style.setProperty("--caption-offset", (-shift*16*captionMotion).toFixed(2)+"svh");
      this.style.setProperty("--caption-alpha", moving ? 1-smooth(.24,.5,Math.abs(shift))*captionMotion : 1);
      this.style.setProperty("--arrival", (1-enter)*13+"svh");
      this.style.setProperty("--path", (100*clamp((t-1)/last)).toFixed(2)+"%");
      // The last screen of walking, the photographs and the map share one backdrop.
      const pull = clamp((height-bounds.bottom)/(2*height));
      const passage = clamp(pull*2);
      if (needsLayout || pull !== lastPull) {
        lastPull = pull;
        this.style.setProperty("--leave",moving ? smooth(0,.26,passage) : 0);
        const fan = reduce.matches ? 1 : .36 + .64*smooth(.1,.88,passage)*(1-smooth(.57,.98,pull));
        album?.style.setProperty("--spread",fan.toFixed(3));
      }
      const live = walk.render(t, moving, needsLayout, passage, pull);
      hero.parentElement.toggleAttribute("data-walking",live);
      if (!live) art.forEach((layer,i) => { layer.style.visibility = i === index ? "" : "hidden"; });
      needsLayout = false;
    };

    const go = (index, jump=false) => {
      const box = route.getBoundingClientRect();
      const travel = box.height - this.offsetHeight;
      if (jump) needsLayout = true;
      if (!travel || reduce.matches) select(index);
      const y = scrollY + box.top + travel * index / (last + .3);
      window.scrollTo({top:y, behavior:jump || reduce.matches ? "instant" : "smooth"});
      schedule();
    };
    const restore = () => {
      const index = stops.findIndex(s => "#" + s.id === location.hash);
      if (index >= 0) go(index, true);
      if (location.hash === "#work-atlas" || location.hash === "#life") {
        const destination = location.hash === "#life" ? album : atlas;
        if (destination) window.scrollTo({top:scrollY + destination.getBoundingClientRect().top, behavior:"instant"});
      }
    };
    const layout = () => {
      route.toggleAttribute("data-travel", !reduce.matches && innerHeight >= this.offsetHeight && hero.offsetHeight === this.offsetHeight);
      needsLayout = true;
      schedule();
    };
    listen(toggle, "click", () => {
      const open = overview.hidden;
      overview.hidden = !open;
      toggle.setAttribute("aria-pressed", String(open));
      toggle.title = open ? "回到沿途风景" : "俯瞰整条山路";
      toggle.setAttribute("aria-label", toggle.title);
    });
    listen(this, "keydown", e => {
      if (e.key === "Escape" && !overview.hidden) { toggle.click(); toggle.focus({preventScroll:true}); }
    });
    steps.forEach((step,i) => listen(step, "click", () => go(i)));
    listen(back, "click", () => go(Math.max(0,current-1)));
    listen(next, "click", () => {
      if (current < last) go(current+1);
      else {
        const top = scrollY + (album ?? atlas).getBoundingClientRect().top;
        window.scrollTo({top,behavior: reduce.matches ? "instant" : "smooth"});
      }
    });
    listen(bar, "keydown", e => {
      const target = {ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:last}[e.key];
      if (target === undefined) return;
      e.preventDefault();
      const i = Math.max(0,Math.min(last,target));
      steps[i].focus({preventScroll:true});
      go(i);
    });
    listen(window, "scroll", schedule);
    listen(window, "resize", layout);
    listen(window, "hashchange", restore);
    listen(reduce, "change", layout);
    toggle.hidden = bar.hidden = false;
    layout();
    restore();
    cancelAnimationFrame(this.frame);
    draw(performance.now());
    this.setAttribute("data-rendered", "");
    this.cleanup = () => {
      events.abort();
      walk.dispose();
      markers.forEach(m => m.remove());
      route.removeAttribute("data-travel");
      route.style.removeProperty("--travel");
      hero.style.removeProperty("--departure");
      hero.removeAttribute("data-behind");
      hero.style.removeProperty("--sky-shade");
      album?.style.removeProperty("--spread");
      hero.parentElement?.removeAttribute("data-walking");
      hero.inert = this.inert = false;
    };
  }
}

// The prints fan out with the valley. Only the album advances on a timer.
class TrailAlbum extends HTMLElement {
  connectedCallback() {
    this.frame = requestAnimationFrame(() => {
      const stack = this.querySelector(".life-prints");
      const prints = [...stack.children];
      const pager = this.querySelector(".life-pager");
      const counter = pager.querySelector(".life-count");
      const play = pager.querySelector("[data-play]");
      const time = pager.querySelector(".life-time");
      const duration = 3200;
      let progress;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)");
      const events = new AbortController();
      const listen = (el,type,fn) => el.addEventListener(type,fn,{signal:events.signal});
      const n = prints.length;
      if (!n) return;
      let index = 0, visible = false, paused = false, timer, start;
      const select = change => {
        index = (index + change + n) % n;
        prints.forEach((print, i) => {
          const rank = (i - index + n) % n;
          const side = rank > n/2 ? rank-n : rank;
          print.dataset.side = String(side);
          print.setAttribute("aria-hidden", String(side !== 0));
        });
        counter.textContent = String(index+1).padStart(2,"0")+"  /  "+String(n).padStart(2,"0");
      };
      const refresh = () => {
        clearInterval(timer);
        play.hidden = reduce.matches;
        play.setAttribute("aria-label", paused ? "播放轮播" : "暂停轮播");
        play.toggleAttribute("data-paused", paused);
        progress?.cancel();
        if (visible && !document.hidden && !paused && !reduce.matches && n>1) {
          progress = time?.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration,iterations:Infinity});
          timer = setInterval(() => select(1), duration);
        }
      };
      const turn = dir => {
        select(dir);
        refresh();
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= .3;
        refresh();
      }, {threshold:[0,.3]});
      observer.observe(this);
      listen(document,"visibilitychange",refresh);
      listen(reduce,"change",refresh);
      listen(pager.querySelector("[data-prev]"),"click",() => turn(-1));
      listen(pager.querySelector("[data-forward]"),"click",() => turn(1));
      listen(play,"click",() => {paused = !paused;refresh();});
      listen(this,"keydown",e => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        turn(e.key === "ArrowLeft" ? -1 : 1);
      });
      listen(stack,"pointerdown",e => {
        if (!e.isPrimary || e.button !== 0) return;
        const photo = e.target.closest("figure");
        if (!photo) return;
        clearInterval(timer);
        start = {x:e.clientX,y:e.clientY,side:Number(photo.dataset.side)};
        stack.setPointerCapture(e.pointerId);
      });
      listen(stack,"pointercancel",() => {start = null;refresh();});
      listen(stack,"pointerup",e => {
        if (!start || !e.isPrimary) return;
        const dx=e.clientX-start.x, dy=e.clientY-start.y;
        if (Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy)) turn(dx<0?1:-1);
        else if (Math.hypot(dx,dy)<10) turn(start.side || 1);
        else refresh();
        start = null;
      });
      listen(stack,"dragstart",e=>e.preventDefault());
      select(0);
      pager.hidden = n < 2;
      this.setAttribute("ready","");
      refresh();
      this.cleanup = () => {
        events.abort();
        observer.disconnect();
        clearInterval(timer);
        progress?.cancel();
      };
    });
  }
  disconnectedCallback() {
    cancelAnimationFrame(this.frame);
    this.cleanup?.();
  }
}
if (!customElements.get("trail-album")) customElements.define("trail-album",TrailAlbum);

class WorkMap extends HTMLElement {
  connectedCallback() {
    this.frame = requestAnimationFrame(() => {
      const signs = [...this.querySelectorAll("[data-pin]")];
      const pages = [...this.querySelectorAll(".atlas-paper article")];
      if (!signs.length || signs.length !== pages.length) return;
      const events = new AbortController();
      const line = this.querySelector(".atlas-line path");
      const travelled = line.cloneNode(false);
      travelled.classList.add("route-trace");
      travelled.setAttribute("pathLength","1");
      line.after(travelled);
      const narrow = matchMedia("(max-aspect-ratio:1/1)");
      const route = () => {
        // End each curve under its pin, including the wider phone layout.
        const segments = narrow.matches
          ? ["M260 515 C75 425 580 497 512 340","C444 183 65 340 203 205","C341 70 633 216 552 62"]
          : ["M152 480 C175 388 488 485 428 340","C360 183 65 340 203 205","C341 70 656 216 575 62"];
        const lengths = [0];
        segments.forEach((_,i) => {
          line.setAttribute("d",segments.slice(0,i+1).join(" "));
          lengths.push(line.getTotalLength());
        });
        travelled.setAttribute("d",line.getAttribute("d"));
        return lengths.map(n => n / lengths[3]);
      };
      let fractions = route();
      let selected = 0;
      this.cleanup = () => {events.abort(); travelled.remove();};
      narrow.addEventListener("change", () => {
        fractions = route();
        select(selected);
      }, {signal:events.signal});
      const select = at => {
        selected = at;
        travelled.style.strokeDashoffset = String(1-fractions[at]);
        pages.forEach((p,i) => {
          p.hidden = i !== at;
          signs[i].setAttribute("aria-pressed",String(i === at));
          signs[i].setAttribute("aria-current",String(i === at));
        });
      };
      signs.forEach((s,i) => {
        s.setAttribute("role","button");
        s.setAttribute("aria-controls","map-entry-"+i);
        pages[i].id = "map-entry-"+i;
        s.addEventListener("click",e=>{if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;e.preventDefault();select(i);},{signal:events.signal});
        s.addEventListener("keydown", e => {
          const destination = {ArrowUp:i+1,ArrowRight:i+1,ArrowLeft:i-1,ArrowDown:i-1,Home:0,End:signs.length-1," ":i}[e.key];
          if (destination === undefined) return;
          e.preventDefault();
          const index = Math.max(0,Math.min(destination,signs.length-1));
          select(index);
          signs[index].focus({preventScroll:true});
        }, {signal:events.signal});
      });
      select(0);
    });
  }
  disconnectedCallback(){cancelAnimationFrame(this.frame);this.cleanup?.();}
}
if (!customElements.get("hike-tour")) customElements.define("hike-tour", HikeTour);
if (!customElements.get("work-map")) customElements.define("work-map", WorkMap);
})();
