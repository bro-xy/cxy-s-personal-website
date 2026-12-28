/* Shared by the static exhibition and the Next.js pages. No third-party runtime. */
(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function button(text, label = text) {
    const b = el("button", "", text);
    b.type = "button";
    b.setAttribute("aria-label", label);
    return b;
  }
  function picture(src, alt = "") {
    const img = el("img");
    img.src = src;
    img.alt = alt;
    img.draggable = false;
    return img;
  }
  const mod = (n, length) => (n % length + length) % length;

  // Support the WeChat webview and ordinary browsers without hiding the selectable ID.
  class WechatCopy extends HTMLElement {
    connectedCallback() {
      this.frame = requestAnimationFrame(() => {
        const label = this.querySelector("span"), button = this.querySelector("button");
        if (!label || !button) return;
        button.hidden = false;
        button.onclick = async () => {
          let copied = false;
          try {
            await navigator.clipboard.writeText(label.textContent);
            copied = true;
          } catch {
            const range = document.createRange();
            range.selectNodeContents(label);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
            try { copied = !!selection && document.execCommand("copy"); } catch { /* Leave text selected for a long press. */ }
            if (copied) selection.removeAllRanges();
          }
          if (!this.isConnected) return;
          button.textContent = copied ? "已复制微信号" : "请长按微信号复制";
          clearTimeout(this.timer);
          this.timer = setTimeout(() => { button.textContent = "复制微信号"; }, 2600);
        };
      });
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      clearTimeout(this.timer);
    }
  }
  if (!customElements.get("wechat-copy")) customElements.define("wechat-copy",WechatCopy);

  class AppReader extends HTMLElement {
    connectedCallback() {
      this.frame = requestAnimationFrame(() => {
        const viewport = this.querySelector(".reader-window");
        const controls = this.querySelector(".reader-nav");
        if (!viewport || !controls) return;
        const screens = [...viewport.children];
        const [prev, status, next] = controls.children;
        const events = new AbortController();
        const options = {signal:events.signal};
        let index = 0;
        const update = () => {
          index = Math.max(0,Math.min(screens.length-1,Math.round(viewport.scrollLeft / viewport.clientWidth)));
          status.textContent = screens[index].alt + "　" + (index+1) + " / " + screens.length;
          prev.disabled = index === 0;
          next.disabled = index === screens.length-1;
        };
        const move = n => viewport.scrollTo({
          left: n * viewport.clientWidth, behavior:motion.matches ? "instant" : "smooth"
        });
        viewport.addEventListener("scroll", update, options);
        viewport.addEventListener("keydown", e => {
          if (!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
          e.preventDefault();
          if (e.key === "Home" || e.key === "End") move(e.key === "Home" ? 0 : screens.length-1);
          else move(index + (e.key === "ArrowLeft" ? -1 : 1));
        }, options);
        prev.addEventListener("click", () => move(index - 1), options);
        next.addEventListener("click", () => move(index + 1), options);
        controls.hidden = screens.length < 2;
        update();
        this.cleanup = () => events.abort();
      });
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.cleanup?.();
    }
  }
  if (!customElements.get("app-reader")) customElements.define("app-reader",AppReader);

  class JournalScene extends HTMLElement {
    connectedCallback() {
      if (this.ui) return;
      this.abort = new AbortController();
      this.ui = el("div","js-scene");
      this.append(this.ui);
      const local = this.hasAttribute("preview");
      this.asset = (folder, name) => local ? "chapter-assets/images/"+folder+"/"+name+".webp" : "/images/"+folder+"/"+name+(folder==="miniapp"?".png":".jpg");
      this.art = local ? "journal/" : "/journal/";
      switch (this.getAttribute("kind")) {
        case "about": this.deck(false); break;
        case "projects": this.deck(true); break;
      }
      this.setAttribute("ready","");
      this.camera();
    }
    disconnectedCallback() {
      this.abort?.abort();
      cancelAnimationFrame(this.frame);
      this.ui?.remove();
      this.ui = null;
      this.removeAttribute("ready");
    }
    listen(target,event,fn) { target.addEventListener(event,fn,{signal:this.abort.signal}); }
    camera() {
      const page=this.closest(".route-chapter");
      if(!page)return;
      const title=page.querySelector(".brush-text");
      if (title) {
        const brush=new Image();
        brush.src=(this.hasAttribute("preview")?"trail/":"/trail/")+"folio-"+page.dataset.stop+".webp";
        brush.decode().then(()=>{if(this.isConnected)title.classList.add("ink-ready");}).catch(()=>{});
      }
      let tx=0,ty=0,x=0,y=0;
      const request=()=>{if(!this.frame)this.frame=requestAnimationFrame(draw);};
      const draw=()=>{
        this.frame=0;
        const rect=page.getBoundingClientRect();
        page.toggleAttribute("data-past",rect.bottom<90);
        if(motion.matches) {
          page.removeAttribute("style");
          return;
        }
        if(rect.bottom<0 || rect.top>innerHeight)return;
        x+=(tx-x)*.12;y+=(ty-y)*.12;
        const progress=Math.max(0,Math.min(1,-rect.top/rect.height));
        page.style.setProperty("--distance",progress.toFixed(4));
        page.style.setProperty("--look-x",x.toFixed(3));
        page.style.setProperty("--look-y",y.toFixed(3));
        if(Math.abs(x-tx)+Math.abs(y-ty)>.004)request();
      };
      this.listen(page,"pointermove",e=>{
        if(motion.matches||e.pointerType!=="mouse")return;
        tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;request();
      });
      this.listen(page,"pointerleave",()=>{tx=0;ty=0;request()});
      this.listen(window,"scroll",request);this.listen(window,"resize",request);
      this.listen(motion,"change",request);request();
    }
    deck(works) {
      const slides = works ? [
        ["古诗词练习","项目开发","project-development","miniapp","06-poet"],
        ["茅屋为秋风所破歌","获奖微课","video-works"],
        ["IMS 销量报表系统","项目测试","project-testing"],
        ["诗行小筑","公众号运营","wechat-operations"]
      ] : JSON.parse(this.dataset.album);
      let index = 0, startX = null;
      const stage = el("div",works?"work-stage":"album-stage");
      stage.tabIndex=0;
      stage.setAttribute("role","region");
      stage.setAttribute("aria-label",works?"作品展台，左右方向键切换":"生活相册，左右方向键翻页");
      const cards = slides.map((s,i)=>{
        const card=el("div",works?"work-panel panel-"+i:"album-print");
        if (!works) {
          const photo = picture(s.src, s.alt);
          if (i > 2) photo.loading = "lazy";
          card.append(photo);
        }
        else {
          const caption=el("div","work-caption");
          caption.append(el("span","work-medium",s[1]),el("strong","work-title",s[0]));
          const device=(source,alt)=>{
            const frame=el("div","handset");
            frame.append(picture(source,alt));return frame;
          };
          if(i===0)card.append(device(this.asset("miniapp","01-home"),"古诗词练习首页"),device(this.asset(s[3],s[4]),"与诗人对话"));
          if(i===1)card.append(el("div","cinema-print"));
          if(i===2){
            const chart=el("div","chart-print");
            chart.setAttribute("aria-hidden","true");
            chart.append(el("b","","IMS"));
            const bars=el("div","chart-bars");
            for(const n of [4,7,6,9,5,8,10,7,12]){
              const bar=el("i");bar.style.height=(n/12*100)+"%";bars.append(bar);
            }
            chart.append(bars);card.append(chart);
          }
          if(i===3)card.append(device(this.hasAttribute("preview")?"chapter-assets/images/wechat/shixingxiaozhu.jpg":this.asset("wechat","shixingxiaozhu"),"诗行小筑公众号"));
          card.append(caption);
        }
        stage.append(card);return card;
      });
      const controls=el("div","scene-controls"),prev=button("←","上一"+(works?"件作品":"张照片")),next=button("→","下一"+(works?"件作品":"张照片"));
      const status=el("span","scene-status");status.setAttribute("aria-live","polite");
      const jump=el("a","work-link","查看作品 ↘");
      controls.append(prev,status,next);if(works) controls.append(jump);
      let restart = () => {};
      const update=(step)=>{
        restart();
        index=mod(index+step,slides.length);
        cards.forEach((c,i)=>{
          const rank=mod(i-index,cards.length);
          c.dataset.rank=String(rank);
          c.setAttribute("aria-hidden",String(rank!==0));
        });
        status.textContent=(index+1)+" / "+slides.length;
        if(works) jump.href="#"+slides[index][2];
      };
      if (!works) {
        const toggle=button("Ⅱ","暂停轮播");
        toggle.className="album-toggle";
        controls.append(toggle);
        let paused=false, visible=false, timer;
        restart=()=>{
          clearTimeout(timer);
          toggle.hidden=motion.matches;
          toggle.textContent=paused?"▶":"Ⅱ";
          toggle.setAttribute("aria-label",paused?"播放轮播":"暂停轮播");
          const run=visible&&!paused&&!motion.matches&&!document.hidden;
          status.setAttribute("aria-live",run?"off":"polite");
          if(run)timer=setTimeout(()=>update(1),3200);
        };
        const observer=new IntersectionObserver(([entry])=>{
          visible=entry.intersectionRatio>=.3;
          restart();
        },{threshold:[0,.3]});
        observer.observe(stage);
        this.listen(toggle,"click",()=>{paused=!paused;restart();});
        this.listen(document,"visibilitychange",restart);
        this.listen(motion,"change",restart);
        this.abort.signal.addEventListener("abort",()=>{clearTimeout(timer);observer.disconnect();});
      }
      this.listen(prev,"click",()=>update(-1));this.listen(next,"click",()=>update(1));
      this.listen(stage,"keydown",e=>{
        if(["ArrowRight","ArrowLeft"].includes(e.key)){e.preventDefault();update(e.key==="ArrowRight"?1:-1);}
      });
      this.listen(stage,"pointerdown",e=>{if(e.button===0){startX=e.clientX;stage.dataset.held="true";stage.setPointerCapture(e.pointerId);}});
      const release=()=>{startX=null;delete stage.dataset.held;stage.style.setProperty("--pull","0px");stage.style.setProperty("--turn","0deg");};
      this.listen(stage,"pointercancel",release);
      this.listen(stage,"pointerup",e=>{
        if(startX===null)return;
        const dx=e.clientX-startX;release();
        if(Math.abs(dx)>28){update(dx<0?1:-1);return;}
        if(!works){update(1);return;}
        const target=document.elementFromPoint(e.clientX,e.clientY)?.closest(".work-panel");
        if(target===cards[index])jump.click();
        else if(cards.includes(target))update(cards.indexOf(target)-index);
      });
      this.listen(stage,"pointermove",e=>{
        if(startX!==null&&!motion.matches){
          const dx=Math.max(-85,Math.min(85,e.clientX-startX));
          stage.style.setProperty("--pull",dx*.62+"px");stage.style.setProperty("--turn",dx*.065+"deg");return;
        }
        if(e.pointerType==="mouse"&&!motion.matches){
          const r=stage.getBoundingClientRect();
          stage.style.setProperty("--tilt",((e.clientX-r.left)/r.width*7-3.5)+"deg");
        }
      });
      this.listen(stage,"pointerleave",()=>stage.style.setProperty("--tilt","0deg"));
      this.ui.append(stage,controls);update(0);
    }
  }

  if(!customElements.get("journal-scene"))customElements.define("journal-scene",JournalScene);
})();
