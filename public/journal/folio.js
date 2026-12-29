// Original links remain usable when the viewer is unavailable.
if (!customElements.get("poetry-reader")) {
  customElements.define("poetry-reader", class extends HTMLElement {
    connectedCallback() {
      this.frame = requestAnimationFrame(() => this.setup());
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.controller?.abort();
    }
    setup() {
      const stage = this.querySelector(".poetry-stage");
      const links = [...stage.querySelectorAll("a")];
      const controls = this.querySelector(".poetry-nav");
      const [prev, label, next] = controls.children;
      this.controller = new AbortController();
      const listen = (el, event, fn) => el.addEventListener(event, fn, {signal:this.controller.signal});
      const count = links.length;
      let index = links.findIndex(a => a.dataset.offset === "0");
      function step(amount) {
        index = (index + amount + count) % count;
        const half = Math.floor(count / 2);
        links.forEach((a,i) => {
          const distance = (i-index+half+count)%count-half;
          a.dataset.offset = distance;
          a.tabIndex = distance === 0 ? 0 : -1;
          a.setAttribute("aria-hidden", String(distance !== 0));
        });
        label.textContent = links[index].dataset.view + "　" + (index+1) + " / " + count;
      }
      listen(prev,"click",()=>step(-1));
      listen(next,"click",()=>step(1));
      listen(stage,"keydown",e=>{
        const moves = {ArrowRight:1, ArrowLeft:-1, Home:-index, End:count-1-index};
        if (!(e.key in moves) || e.altKey || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        stage.focus({preventScroll:true});
        step(moves[e.key]);
      });
      let origin, dragged = false;
      listen(stage,"pointerdown",e=>{
        if (!e.isPrimary || e.button) return;
        origin = {x:e.clientX, y:e.clientY};
        dragged = false;
        e.target.setPointerCapture(e.pointerId);
      });
      listen(stage,"pointercancel",()=>{origin = null;});
      listen(stage,"pointerup",e=>{
        if (!origin || !e.isPrimary) return;
        const dx=e.clientX-origin.x, dy=e.clientY-origin.y;
        origin=null;
        dragged = Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy);
        if (dragged) step(dx<0 ? 1 : -1);
      });
      listen(stage,"click",e=>{
        const offset = Number(e.target.closest("a")?.dataset.offset);
        if ((dragged && e.detail) || offset) {
          e.preventDefault();
          if (!dragged) step(offset);
        }
        dragged = false;
      });
      step(0);
      controls.hidden = false;
    }
  });

  document.addEventListener("click",event=>{
    const link = event.target.closest("a[data-view]");
    const viewer = document.querySelector("dialog.art-viewer");
    if (!link || !viewer?.showModal || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const scroll = viewer.querySelector(".art-scroll");
    const image = new Image();
    image.alt = link.dataset.view;
    image.src = link.href;
    image.onerror = () => {
      const open = document.createElement("a");
      open.href=link.href;
      open.textContent="打开原图 ↗";
      scroll.replaceChildren(open);
    };
    scroll.replaceChildren(image);
    viewer.querySelector(".art-bar p").textContent = image.alt;
    viewer.querySelector("button").onclick = () => viewer.close();
    viewer.onclick = e => {if(e.target === scroll || e.target === viewer) viewer.close();};
    viewer.onclose = () => {
      scroll.replaceChildren();
      scroll.removeAttribute("data-large");
      if (link.isConnected) link.focus({preventScroll:true});
    };
    image.onclick = e => {
      const box = image.getBoundingClientRect();
      if (scroll.toggleAttribute("data-large")) {
        scroll.scrollLeft = (e.clientX-box.left)/box.width*image.clientWidth-scroll.clientWidth/2;
        scroll.scrollTop = (e.clientY-box.top)/box.height*image.clientHeight-scroll.clientHeight/2;
      }
    };
    viewer.showModal();
    scroll.scrollTo(0,0);
  });
}
