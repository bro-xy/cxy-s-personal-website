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
      const track = this.querySelector(".field-track");
      const turns = this.querySelector(".field-turn");
      const dialog = this.querySelector("dialog");
      const full = new Image();
      dialog.prepend(full);
      const filters = [...this.querySelectorAll(".activity-filters button")];
      const yearPicker = this.querySelector(".activity-filters select");
      const pages = [...this.querySelectorAll(".field-leaf")].map((page, i) => ({
        page, stop: track.children[i], title: page.querySelector("h3").textContent,
        photos: [...page.querySelectorAll("[data-original]")],
        thumbs: [...page.querySelectorAll(".field-exposures button:not([data-toggle])")],
        toggle: page.querySelector("[data-toggle]"), index: 0
      }));
      let subset = pages, active, paused = false, visible = false, timer;
      const reset = () => {
        clearInterval(timer);
        if (!active?.toggle) return;
        active.toggle.hidden = motion.matches;
        active.toggle.toggleAttribute("data-paused", paused);
        active.toggle.setAttribute("aria-label", paused ? "继续自动轮播" : "暂停自动轮播");
        if (visible && !paused && !motion.matches && !dialog.open && !document.hidden) {
          timer = setInterval(() => show(active.index + 1), 3800);
        }
      };
      const show = index => {
        const { photos, thumbs } = active;
        if (!photos.length) return;
        active.index = wrap(index, photos.length);
        const current = photos[active.index];
        const classify = () => {
          if (active.photos[active.index] !== current) return;
          const img = current.querySelector("img");
          current.parentNode.toggleAttribute("data-portrait",
            img.naturalHeight > img.naturalWidth && photos.length >= 2);
        };
        if (current.querySelector("img").complete) classify();
        else current.parentNode.removeAttribute("data-portrait");
        photos.forEach((photo, i) => {
          const offset = wrap(i - active.index, photos.length);
          photo.dataset.offset = String(offset);
          thumbs[i]?.setAttribute("aria-pressed", String(offset === 0));
        });
        if (dialog.open && !story) {
          display(current.dataset.original, current.querySelector("img").alt, active.title, active.index, photos.length);
        }
      };
      // The activity reader and the photo stories share one lightbox and controls.
      let story = null;
      const display = (src, alt, caption, index, length) => {
        full.alt = alt;
        full.src = src;
        dialog.querySelector("p").textContent = caption + "　" + (index+1) + " / " + length;
        dialog.querySelectorAll("[data-backward],[data-onward]").forEach(button => {
          button.hidden = length < 2;
        });
      };
      const viewStory = index => {
        story.index = wrap(index, story.links.length);
        const link = story.links[story.index];
        display(link.href, link.dataset.photo, link.dataset.photo, story.index, story.links.length);
      };
      if (this.dataset.mode === "full") {
        for (const row of document.querySelectorAll("#side-work .story-images, #ai-projects .demo-screens")) {
          const links = [...row.querySelectorAll("[data-photo]")];
          links.forEach((link,i) => listen(link, "click", event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            story = {links, index:i};
            viewStory(i);
            dialog.showModal();
            reset();
          }));
        }
      }
      const photoStep = delta => {
        if (story) viewStory(story.index + delta);
        else show(active.index + delta);
        reset();
      };
      const center = stop => {
        const behavior = motion.matches ? "instant" : "smooth";
        if (track.scrollWidth > track.clientWidth) {
          track.scrollTo({left:stop.offsetLeft + (stop.offsetWidth-track.clientWidth)/2, behavior});
        } else if (stop.offsetTop < track.scrollTop || stop.offsetTop+stop.offsetHeight > track.scrollTop+track.clientHeight) {
          track.scrollTo({top:stop.offsetTop + (stop.offsetHeight-track.clientHeight)/2, behavior});
        }
      };
      const visit = (entry, dir = 1) => {
        active = entry;
        for (const item of pages) {
          item.page.hidden = item !== entry;
          item.stop.setAttribute("aria-pressed", String(item === entry));
        }
        entry.page.style.setProperty("--shift", 12 * dir + "px");
        turns.querySelector("output").textContent = number(subset.indexOf(entry)) + " / " + number(subset.length-1);
        turns.hidden = subset.length < 2;
        center(entry.stop);
        show(entry.index);
        reset();
      };
      const move = dir => visit(subset[wrap(subset.indexOf(active) + dir, subset.length)], dir);
      const filter = (category, target) => {
        const year = yearPicker?.value;
        subset = pages.filter(({stop}) =>
          (category === "全部" || stop.dataset.category === category) && (!year || stop.dataset.year === year)
        );
        // Keep only choices that lead to records for the selected year.
        for (const btn of filters) {
          btn.disabled = btn.value !== "全部" && !!year && !pages.some(({stop}) =>
            stop.dataset.category === btn.value && stop.dataset.year === year
          );
        }
        for (const item of pages) item.stop.hidden = !subset.includes(item);
        for (const btn of filters) btn.setAttribute("aria-pressed", String(btn.value === category));
        const count = this.querySelector(".activity-log-heading p");
        if (count) count.textContent = subset.length + " 项";
        visit(target || subset[0]);
      };
      const anchor = () => {
        const match = pages.find(item => "#event-" + item.stop.dataset.slug === location.hash);
        if (!match || this.dataset.mode !== "full") return;
        if (yearPicker) yearPicker.value = "";
        filter("全部",match);
        this.parentElement.scrollIntoView({behavior:"instant",block:"start"});
      };

      listen(window,"hashchange",anchor);
      listen(window,"resize",() => center(active.stop));
      listen(yearPicker, "change", () => filter("全部"));
      filters.forEach(btn => listen(btn,"click",() => filter(btn.value)));
      listen(turns.querySelector("[data-earlier]"),"click",() => move(-1));
      listen(turns.querySelector("[data-later]"),"click",() => move(1));
      listen(track,"keydown",e => {
        if (!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home","End"].includes(e.key)) return;
        e.preventDefault();
        if (e.key === "Home" || e.key === "End") visit(subset[e.key === "Home" ? 0 : subset.length-1]);
        else move(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
        active.stop.focus({preventScroll:true});
      });

      let start, dragged = false;
      const swipe = node => {
        listen(node,"pointerdown",e => {
          if (!e.isPrimary || e.button !== 0) return;
          clearInterval(timer);
          dragged = false;
          start = [e.clientX,e.clientY];
          e.target.setPointerCapture(e.pointerId);
        });
        listen(node,"pointercancel",() => { start = null; reset(); });
        listen(node,"pointerup",e => {
          if (!start || !e.isPrimary) return;
          const dx = e.clientX-start[0], dy = e.clientY-start[1];
          start = null;
          reset();
          if (Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy)) {
            dragged = true;
            photoStep(dx<0 ? 1 : -1);
          }
        });
      };
      for (const item of pages) {
        listen(item.stop,"click",() => visit(item, subset.indexOf(item) < subset.indexOf(active) ? -1 : 1));
        listen(item.toggle,"click",() => { paused = !paused; reset(); });
        const strip = item.page.querySelector(".field-exposures");
        if (strip) strip.hidden = false;
        swipe(item.page.querySelector(".field-negatives"));
        item.photos.forEach((photo,i) => {
          listen(photo.querySelector("img"),"load",() => {
            if (active===item && i===active.index) show(i);
          });
          listen(photo,"click",e => {
            if (e.detail && dragged) { dragged = false; return; }
            dialog.showModal();
            show(i);
            reset();
          });
          listen(item.thumbs[i],"click",() => { show(i); reset(); });
        });
      }
      full.draggable = false;
      swipe(full);
      listen(dialog.querySelector("[data-close]"),"click",() => dialog.close());
      listen(dialog.querySelector("[data-backward]"),"click",() => photoStep(-1));
      listen(dialog.querySelector("[data-onward]"),"click",() => photoStep(1));
      listen(dialog,"keydown",e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          photoStep(e.key === "ArrowLeft" ? -1 : 1);
        }
      });
      listen(dialog,"click",e => { if (e.target === dialog) dialog.close(); });
      listen(dialog,"close",() => { story = null; full.removeAttribute("src"); reset(); });
      listen(document,"visibilitychange",reset);
      listen(motion,"change",reset);
      track.hidden = false;
      if (filters.length) filters[0].parentNode.hidden = false;
      this.setAttribute("ready","");
      filter("全部");
      anchor();
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio > .15;
        reset();
      }, { threshold:[0,.2] });
      observer.observe(this.querySelector(".field-binding"));
      this.cleanup = () => {
        clearInterval(timer);
        observer.disconnect();
        bindings.abort();
        if (dialog.open) dialog.close();
        full.remove();
      };
    }
  }
  if (!customElements.get("field-journal")) customElements.define("field-journal", FieldJournal);
})();
