(() => {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const wrap = (i, n) => (i + n) % n;
  const number = i => String(i + 1).padStart(2, "0");

  class FieldJournal extends HTMLElement {
    connectedCallback() {
      this.frame = requestAnimationFrame(() => this.mount());
    }
    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.cleanup?.();
    }

    mount() {
      const bindings = new AbortController();
      const listen = (node, event, fn) => node?.addEventListener(event, fn, { signal: bindings.signal });
      const preview = this.dataset.mode === "preview";
      const track = this.querySelector(".field-track");
      const turns = this.querySelector(".field-turn");
      const dialog = this.querySelector("dialog");
      const full = document.createElement("div");
      dialog.prepend(full);
      const pages = [...this.querySelectorAll(".field-leaf")].map((page, i) => ({
        page, stop: track?.children[i], title: page.querySelector("h3").textContent,
        photos: [...page.querySelectorAll("[data-original]")],
        thumbs: [...page.querySelectorAll(".field-exposures button:not([data-toggle])")],
        toggle: page.querySelector("[data-toggle]"), index: 0, paused: false, visible: false
      }));

      // Each visible gallery has its own position and pause state.
      let opened = null;
      const display = (item, index) => {
        item.index = wrap(index, item.photos.length);
        const photo = item.photos[item.index];
        const label = photo.dataset.photo || photo.querySelector("img").alt;
        const chat = photo.classList.contains("feedback-chat");
        full.classList.toggle("chat-preview",chat);
        // Keep the excerpt together. The source conversation never ships with the site.
        if (chat) {
          full.replaceChildren(...Array.from(photo.querySelectorAll("img"), node => node.cloneNode()));
        } else {
          const image = new Image();
          image.draggable = false;
          image.alt = label;
          image.src = photo.dataset.original || photo.href;
          full.replaceChildren(image);
        }
        dialog.querySelector("p").textContent = (item.title || label) + "　" + (item.index+1) + " / " + item.photos.length;
        dialog.querySelectorAll("[data-backward],[data-onward]").forEach(button => {
          button.hidden = item.photos.length < 2;
        });
      };
      const show = (item, index) => {
        if (!item.photos.length) return;
        if (!item.page) return display(item,index);
        item.index = wrap(index,item.photos.length);
        const current = item.photos[item.index];
        const img = current.querySelector("img");
        current.parentNode.toggleAttribute("data-portrait", img.naturalHeight > img.naturalWidth && item.photos.length > 1);
        item.photos.forEach((photo,i) => {
          const offset = wrap(i-item.index,item.photos.length);
          photo.dataset.offset = String(offset);
          item.thumbs[i]?.setAttribute("aria-pressed",String(offset === 0));
        });
        if (opened === item) display(item,item.index);
      };
      const reset = item => {
        clearInterval(item.timer);
        if (!item.toggle) return;
        item.toggle.hidden = motion.matches;
        item.toggle.toggleAttribute("data-paused",item.paused);
        item.toggle.setAttribute("aria-label",item.paused ? "继续自动轮播" : "暂停自动轮播");
        if (item.visible && !item.page.hidden && !item.paused && !motion.matches && !opened && !document.hidden) {
          item.timer = setInterval(() => show(item,item.index+1),3800);
        }
      };
      const refresh = () => pages.forEach(reset);
      const open = (item, i) => {
        opened = item;
        show(item,i);
        dialog.showModal();
        refresh();
      };
      const step = delta => { if (opened) show(opened,opened.index+delta); };
      const swipe = (node, next) => {
        let origin, dragged, tapTimer;
        let lastSwipe = -Infinity;
        const cancelTap = () => clearTimeout(tapTimer);
        listen(node,"click",cancelTap);
        bindings.signal.addEventListener("abort",cancelTap,{once:true});
        listen(node,"pointerdown",e => {
          cancelTap();
          if (!e.isPrimary || e.button) { origin = null; return; }
          dragged = false;
          origin = [e.clientX,e.clientY,e.timeStamp];
          e.target.setPointerCapture(e.pointerId);
        });
        listen(node,"pointercancel",() => { origin = null; });
        listen(node,"pointerup",e => {
          if (!origin || !e.isPrimary) return;
          const dx = e.clientX-origin[0], dy = e.clientY-origin[1];
          const duration = e.timeStamp-origin[2];
          origin = null;
          dragged = Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy);
          if (dragged) {
            lastSwipe = e.timeStamp;
            next(dx<0 ? 1 : -1);
          } else if (e.pointerType === "touch" && e.timeStamp-lastSwipe < 700 &&
                     duration < 500 && Math.hypot(dx,dy) < 10) {
            // Allow the native click first. A fast swipe can suppress the next tap.
            const photo = e.target.closest("[data-original]");
            if (photo) tapTimer = setTimeout(() => photo.click(),120);
          }
        });
        return () => dragged;
      };

      const byRoll = new Map();
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          const item = byRoll.get(entry.target);
          item.visible = entry.intersectionRatio >= .22;
          reset(item);
        }
      }, {threshold:[0,.22]});
      for (const item of pages) {
        const roll = item.page.querySelector(".field-negatives");
        if (!roll) continue;
        byRoll.set(roll,item);
        observer.observe(roll);
        const dragged = swipe(roll,delta => { show(item,item.index+delta); reset(item); });
        const strip = item.page.querySelector(".field-exposures");
        if (strip) strip.hidden = false;
        listen(item.toggle,"click",() => { item.paused = !item.paused; reset(item); });
        item.photos.forEach((photo,i) => {
          listen(photo.querySelector("img"),"load",() => {
            if (i === item.index) show(item,i);
          });
          listen(photo,"click",e => {
            if (!dialog.open && (!e.detail || !dragged())) open(item,i);
          });
          listen(item.thumbs[i],"click",() => { show(item,i); reset(item); });
        });
        show(item,0);
      }

      if (preview) {
        // Only the short home-page preview switches one event at a time.
        let selected = 0;
        const center = () => {
          if (track.scrollWidth <= track.clientWidth) return;
          const stop = pages[selected].stop;
          track.scrollTo({left:stop.offsetLeft+(stop.offsetWidth-track.clientWidth)/2,behavior:motion.matches?"instant":"smooth"});
        };
        const visit = index => {
          selected = wrap(index,pages.length);
          pages.forEach((item,i) => {
            item.page.hidden = i !== selected;
            item.stop.setAttribute("aria-pressed",String(i===selected));
          });
          turns.querySelector("output").textContent = number(selected)+" / "+number(pages.length-1);
          center();
          refresh();
        };
        turns.hidden = pages.length < 2;
        track.hidden = false;
        pages.forEach((item,i) => listen(item.stop,"click",() => visit(i)));
        listen(turns.querySelector("[data-earlier]"),"click",() => visit(selected-1));
        listen(turns.querySelector("[data-later]"),"click",() => visit(selected+1));
        listen(track,"keydown",e => {
          const moves = {ArrowRight:selected+1, ArrowDown:selected+1, ArrowLeft:selected-1, ArrowUp:selected-1, Home:0, End:pages.length-1};
          if (!(e.key in moves)) return;
          e.preventDefault();
          visit(moves[e.key]);
          pages[selected].stop.focus({preventScroll:true});
        });
        listen(window,"resize",center);
        visit(0);
      } else {
        const filters = [...this.querySelectorAll(".activity-filters button")];
        const yearPicker = this.querySelector(".activity-filters select");
        const filter = category => {
          const year = yearPicker?.value;
          const inYear = item => !year || item.page.dataset.year === year;
          let count = 0;
          for (const item of pages) {
            const match = inYear(item) && (category === "全部" || item.page.dataset.category === category);
            item.page.hidden = !match;
            if (match) count++;
          }
          for (const button of filters) {
            button.disabled = button.value !== "全部" && !pages.some(item => inYear(item) && item.page.dataset.category === button.value);
            button.setAttribute("aria-pressed",String(category === button.value));
          }
          this.querySelector(".activity-log-heading p").textContent = count + " 项";
          refresh();
        };
        const anchor = () => {
          const match = pages.find(item => "#"+item.page.id === location.hash);
          if (!match) return;
          if (yearPicker) yearPicker.value = "";
          filter("全部");
          match.page.scrollIntoView({behavior:"instant",block:"start"});
        };
        if (filters.length) filters[0].parentNode.hidden = false;
        const apply = category => {
          filter(category);
          this.parentElement.scrollIntoView({behavior:"instant",block:"start"});
        };
        filters.forEach(button => listen(button,"click",() => apply(button.value)));
        listen(yearPicker,"change",() => apply("全部"));
        listen(window,"hashchange",anchor);
        filter("全部");
        for (const row of document.querySelectorAll("#side-work .story-images")) {
          const photos = [...row.querySelectorAll("[data-photo]")];
          photos.forEach((link,i) => listen(link,"click",e => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            open({photos},i);
          }));
        }
        this.setAttribute("ready","");
        anchor();
      }

      swipe(full,step);
      listen(dialog.querySelector("[data-close]"),"click",() => dialog.close());
      listen(dialog.querySelector("[data-backward]"),"click",() => step(-1));
      listen(dialog.querySelector("[data-onward]"),"click",() => step(1));
      listen(dialog,"keydown",e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      });
      listen(dialog,"click",e => { if (e.target === dialog) dialog.close(); });
      listen(dialog,"close",() => { opened=null; full.replaceChildren(); refresh(); });
      listen(document,"visibilitychange",refresh);
      listen(motion,"change",refresh);
      this.setAttribute("ready","");
      this.cleanup = () => {
        pages.forEach(item => clearInterval(item.timer));
        observer.disconnect();
        bindings.abort();
        if (dialog.open) dialog.close();
        full.remove();
      };
    }
  }
  if (!customElements.get("field-journal")) customElements.define("field-journal",FieldJournal);
})();
