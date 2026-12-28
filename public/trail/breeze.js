// A small wind field for the cover. Particles travel independently of the painting.
(() => {
  if (customElements.get("summit-wind")) return;

  class SummitWind extends HTMLElement {
    connectedCallback() {
      const cover = this.closest(".wild-cover");
      const button = cover.querySelector(".wild-switch");
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      this.append(canvas);
      const events = new AbortController();
      const { signal } = events;
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      let on = !motion.matches, visible = false, frame = 0, last = 0, clock = 0;
      let width, height, targetX = 0, targetY = 0, x = 0, y = 0, gust = 0;
      const petals = Array.from({length: 37}, (_,i) => ({
        u: Math.random(), v: Math.random(), phase: Math.random() * 6.28,
        speed: .013 + Math.random() * .03, depth: i % 6 === 0 ? 1 : .22 + Math.random() * .43
      }));
      function resize() {
        const scale = Math.min(devicePixelRatio, 1.6);
        width = cover.offsetWidth;
        height = cover.offsetHeight;
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        ctx.setTransform(scale,0,0,scale,0,0);
      }
      function paint(now) {
        frame = requestAnimationFrame(paint);
        if (now - last < 30) return;
        const dt = Math.min(.06, (now-last)/1000);
        last = now;
        clock += dt;
        x += (targetX-x)*.08;
        y += (targetY-y)*.08;
        gust *= .96;
        cover.style.setProperty("--pan-x", (x * -9).toFixed(2)+"px");
        cover.style.setProperty("--pan-y", (y * -6).toFixed(2)+"px");
        ctx.clearRect(0,0,width,height);
        for (const [i,p] of petals.entries()) {
          const t = clock * (1+p.depth) + p.phase;
          p.u = (p.u + dt * p.speed * (1+gust)) % 1;
          const px = (p.u * 1.1 - .05)*width + x*40*p.depth;
          const py = (.48 + p.v*.61 - p.u*.21)*height + Math.sin(t*.65)*19 + y*30*p.depth;
          const r = (width < 660 ? 4 : 6)*p.depth;
          ctx.save();
          ctx.translate(px,py);
          ctx.rotate(t*.62);
          ctx.scale(1,.25+.75*Math.abs(Math.sin(t)));
          ctx.globalAlpha = Math.min(1,Math.max(0,py/height-.22)*1.6) * (.45+p.depth*.55);
          ctx.fillStyle = i%3 === 0 ? "#ffdc55" : "#fffdec";
          ctx.beginPath();
          ctx.moveTo(-r,0);
          ctx.quadraticCurveTo(0,-r*.98,r,0);
          ctx.quadraticCurveTo(0,r*.55,-r,0);
          ctx.fill();
          ctx.restore();
        }
      }
      function sync() {
        cancelAnimationFrame(frame);
        const run = visible && on && !document.hidden && !cover.hasAttribute("data-behind");
        cover.toggleAttribute("data-wind",run);
        button.hidden = false;
        button.setAttribute("aria-label", on ? "暂停山行动画" : "播放山行动画");
        button.dataset.playing = String(on);
        if (run) frame = requestAnimationFrame(paint);
      }
      cover.addEventListener("pointermove", e => {
        if (e.pointerType !== "mouse" || !on || motion.matches) return;
        targetX = e.clientX/width - .5;
        targetY = e.clientY/height - .5;
        gust = Math.min(2,gust+Math.abs(e.movementX)/width*4);
      },{signal});
      cover.addEventListener("pointerleave",()=>{targetX = targetY = 0;},{signal});
      button.addEventListener("click",()=>{on = !on;sync();},{signal});
      document.addEventListener("visibilitychange",sync,{signal});
      motion.addEventListener("change",()=>{
        on = !motion.matches;
        if (!on) {
          targetX = targetY = x = y = 0;
          cover.style.removeProperty("--pan-x");
          cover.style.removeProperty("--pan-y");
          ctx.clearRect(0,0,width,height);
        }
        sync();
      },{signal});
      const observer = new IntersectionObserver(([entry])=>{visible = entry.isIntersecting;sync();});
      const covered = new MutationObserver(sync);
      covered.observe(cover,{attributes:true,attributeFilter:["data-behind"]});
      const size = new ResizeObserver(resize);
      resize();
      size.observe(cover);
      observer.observe(cover);
      this.cleanup = () => {
        events.abort();
        observer.disconnect();
        size.disconnect();
        covered.disconnect();
        cancelAnimationFrame(frame);
        canvas.remove();
      };
    }
    disconnectedCallback() { this.cleanup?.(); }
  }
  customElements.define("summit-wind",SummitWind);
})();
