if (!customElements.get("ridge-ambient")) {
  customElements.define("ridge-ambient", class extends HTMLElement {
    connectedCallback() {
      // The element may be attached before its children during client navigation.
      this.frame = requestAnimationFrame(() => this.setup());
    }
    setup() {
      const video = this.querySelector("video");
      const button = this.querySelector("button");
      if (!video || !button) return;
      const controller = new AbortController();
      const options = { signal:controller.signal };
      const phone = matchMedia("(max-aspect-ratio:1/1)");
      const narrow = matchMedia("(max-width: 1000px)");
      const reduced = matchMedia("(prefers-reduced-motion:reduce)");
      let requested = !reduced.matches;
      let source = "";
      const label = () => {
        const name = video.paused ? "播放山景背景" : "暂停山景背景";
        button.setAttribute("aria-label", name);
        button.title = name;
        button.textContent = video.paused ? "▶" : "Ⅱ";
      };
      const sync = () => {
        const next = this.dataset.base + (phone.matches ? "ridge-phone.mp4" : "ridge.mp4") + "?v=ridge-still-1";
        if (source !== next) video.removeAttribute("data-visible");
        button.hidden = narrow.matches;
        if (narrow.matches || document.hidden || !requested) { video.pause(); return; }
        if (source !== next) { source = next; video.src = source; }
        video.play().catch(label);
      };
      narrow.addEventListener("change",sync,options);
      button.addEventListener("click", () => { requested = video.paused; sync(); }, options);
      video.addEventListener("playing", () => { video.setAttribute("data-visible",""); label(); }, options);
      video.addEventListener("pause", label, options);
      phone.addEventListener("change", sync, options);
      reduced.addEventListener("change", () => { requested = !reduced.matches; sync(); }, options);
      document.addEventListener("visibilitychange", sync, options);
      this.cleanup = () => { controller.abort(); video.pause(); };
      sync();
    }
    disconnectedCallback() { cancelAnimationFrame(this.frame); this.cleanup?.(); }
  });
}
