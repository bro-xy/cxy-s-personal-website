// Native scrolling keeps horizontal browsing independent of the vertical page.
if (!customElements.get("case-reader")) {
  customElements.define("case-reader", class extends HTMLElement {
    connectedCallback() {
      this.frame = requestAnimationFrame(() => this.mount());
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.cleanup?.();
    }
    mount() {
      const viewport = this.querySelector(".case-window");
      const slides = [...viewport.querySelectorAll("a")];
      const dialog = this.querySelector("dialog");
      const zoom = dialog.querySelector(".case-zoom");
      const image = new Image();
      zoom.replaceChildren(image);
      const controller = new AbortController();
      const on = (el, type, callback) => el.addEventListener(type, callback, {signal:controller.signal});
      const reduced = matchMedia("(prefers-reduced-motion: reduce)");
      let index = 0;
      const steps = this.querySelector(".case-steps");
      const choices = [...this.querySelectorAll("[data-slide]")];
      const show = i => {
        index = Math.max(0, Math.min(i, slides.length-1));
        const slide = slides[index];
        const focused = document.activeElement;
        choices.forEach((btn, n) => btn.setAttribute("aria-pressed", String(n === index)));
        this.querySelectorAll("output").forEach(out => {
          out.textContent = slide.dataset.name + "　" + (index+1) + " / " + slides.length;
        });
        this.querySelectorAll("[data-prev]").forEach(btn => btn.disabled = !index);
        this.querySelectorAll("[data-next]").forEach(btn => btn.disabled = index === slides.length-1);
        if (this.contains(focused) && focused.disabled) {
          (dialog.open ? dialog.querySelector("[data-close]") : viewport).focus({preventScroll:true});
        }
        if (dialog.open) {
          image.alt = slide.querySelector("img").alt;
          image.src = slide.href;
          zoom.removeAttribute("data-zoom");
        }
      };
      const move = i => {
        if (dialog.open) show(i);
        else viewport.scrollTo({left:i*viewport.clientWidth,behavior:reduced.matches?"instant":"smooth"});
      };
      if (steps) {
        steps.hidden = false;
        choices.forEach((btn, i) => on(btn, "click", () => move(i)));
      }
      for (const panel of this.querySelectorAll(".case-controls")) {
        panel.hidden = false;
        on(panel.querySelector("[data-prev]"),"click",()=>move(index-1));
        on(panel.querySelector("[data-next]"),"click",()=>move(index+1));
      }
      on(document,"keydown",event=>{
        if (!dialog.open && !this.contains(event.target)) return;
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const next = index + (event.key === "ArrowLeft" ? -1 : 1);
        if (choices.includes(event.target)) choices[next]?.focus({preventScroll:true});
        move(next);
      });
      on(viewport,"scroll",()=>{
        if (!dialog.open && viewport.clientWidth) {
          const next = Math.round(viewport.scrollLeft/viewport.clientWidth);
          if (next!==index) show(next);
        }
      });
      slides.forEach((slide,i) => on(slide,"click",event=>{
        if (event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!dialog.showModal) return;
        event.preventDefault();
        dialog.showModal();
        show(i);
      }));
      on(dialog.querySelector("[data-close]"),"click",()=>dialog.close());
      on(dialog,"click",event=>{ if(event.target===dialog)dialog.close(); });
      on(image,"click",event=>{
        const {left,top,width,height} = image.getBoundingClientRect();
        if (zoom.toggleAttribute("data-zoom")) {
          zoom.scrollLeft = (event.clientX-left)/width*image.clientWidth-zoom.clientWidth/2;
          zoom.scrollTop = (event.clientY-top)/height*image.clientHeight-zoom.clientHeight/2;
        }
      });
      on(dialog,"close",()=>{
        viewport.scrollLeft = viewport.clientWidth*index;
        slides[index].focus({preventScroll:true});
      });
      show(0);
      this.cleanup = () => {
        controller.abort();
        if(dialog.open) dialog.close();
        image.remove();
      };
    }
  });
}

// This example is local to the page. No sign-up or data storage.
if (!customElements.get("shift-example")) {
  customElements.define("shift-example", class extends HTMLElement {
    connectedCallback() {
      this.addEventListener("change", this.renderTotal);
      this.frame = requestAnimationFrame(() => this.renderTotal());
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.removeEventListener("change", this.renderTotal);
    }
    renderTotal() {
      const count = this.querySelectorAll("input:checked").length;
      const output = this.querySelector("output");
      output.hidden = false;
      output.value = count ? "已选 " + count + " 天 · 共 " + count * Number(this.dataset.rate) + " 元" : "请选择日期";
    }
  });
}
