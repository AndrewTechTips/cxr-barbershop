(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const debounce = (fn, wait) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  };

  class DraggableMarquee {
    constructor(viewport) {
      this.viewport = viewport;
      this.track = viewport.querySelector("[data-marquee-track]");
      if (!this.track || !this.track.children.length) return;

      this.direction = viewport.dataset.direction === "right" ? 1 : -1;
      this.baseSpeed = parseFloat(viewport.dataset.speed || "20");

      this.originalNodes = Array.from(this.track.children);
      this.unitWidth = 0;
      this.translateX = 0;
      this.velocity = 0;
      this.momentum = 0;
      this.isDragging = false;
      this.isVisible = true;
      this.pointerId = null;
      this.startX = 0;
      this.startTranslate = 0;
      this.lastX = 0;
      this.lastMoveTime = 0;
      this.lastTimestamp = null;

      this.onPointerDown = this.onPointerDown.bind(this);
      this.onPointerMove = this.onPointerMove.bind(this);
      this.onPointerUp = this.onPointerUp.bind(this);
      this.tick = this.tick.bind(this);

      this.build();
      this.bindEvents();

      if ("IntersectionObserver" in window) {
        this.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => { this.isVisible = entry.isIntersecting; });
          },
          { threshold: 0 }
        );
        this.observer.observe(this.viewport);
      }

      window.addEventListener("resize", debounce(() => this.build(), 250));

      requestAnimationFrame(this.tick);
    }

    build() {
      this.track.innerHTML = "";
      this.originalNodes.forEach((node) => this.track.appendChild(node));
      this.track.querySelectorAll("img").forEach((img) => img.setAttribute("draggable", "false"));

      const originalCount = this.originalNodes.length;
      const appendCloneSet = () => {
        this.originalNodes.forEach((node) => {
          const clone = node.cloneNode(true);
          clone.setAttribute("aria-hidden", "true");
          clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
          this.track.appendChild(clone);
        });
      };

      appendCloneSet();
      this.unitWidth = this.track.children[originalCount].offsetLeft - this.track.children[0].offsetLeft;

      let guard = 0;
      while (
        this.unitWidth > 0 &&
        this.track.scrollWidth < this.viewport.clientWidth * 2 + this.unitWidth &&
        guard < 20
      ) {
        appendCloneSet();
        guard++;
      }

      this.wrap();
      this.track.style.transform = `translate3d(${this.translateX}px, 0, 0)`;
    }

    bindEvents() {
      this.track.addEventListener("dragstart", (e) => e.preventDefault());
      this.viewport.addEventListener("pointerdown", this.onPointerDown);
      window.addEventListener("pointermove", this.onPointerMove, { passive: true });
      window.addEventListener("pointerup", this.onPointerUp);
      window.addEventListener("pointercancel", this.onPointerUp);
    }

    onPointerDown(e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      this.isDragging = true;
      this.momentum = 0;
      this.velocity = 0;
      this.pointerId = e.pointerId;
      this.startX = e.clientX;
      this.startTranslate = this.translateX;
      this.lastX = e.clientX;
      this.lastMoveTime = performance.now();
      this.viewport.classList.add("is-dragging");
      if (this.viewport.setPointerCapture) {
        try { this.viewport.setPointerCapture(e.pointerId); } catch (err) { /* no-op */ }
      }
    }

    onPointerMove(e) {
      if (!this.isDragging || e.pointerId !== this.pointerId) return;
      const now = performance.now();
      const dx = e.clientX - this.lastX;
      const dt = Math.max(now - this.lastMoveTime, 1);
      this.velocity = dx / dt;
      this.lastX = e.clientX;
      this.lastMoveTime = now;
      this.translateX = this.startTranslate + (e.clientX - this.startX);
    }

    onPointerUp(e) {
      if (!this.isDragging || e.pointerId !== this.pointerId) return;
      this.isDragging = false;
      this.pointerId = null;
      this.viewport.classList.remove("is-dragging");
      this.momentum = Math.max(Math.min(this.velocity * 1000, 1200), -1200);
    }

    wrap() {
      if (this.unitWidth <= 0) return;
      while (this.translateX <= -this.unitWidth) this.translateX += this.unitWidth;
      while (this.translateX > 0) this.translateX -= this.unitWidth;
    }

    tick(timestamp) {
      if (this.lastTimestamp == null) this.lastTimestamp = timestamp;
      const dt = Math.min((timestamp - this.lastTimestamp) / 1000, 0.05);
      this.lastTimestamp = timestamp;

      if (this.isDragging) {
        // position already driven directly by onPointerMove
      } else if (Math.abs(this.momentum) > 2) {
        this.translateX += this.momentum * dt;
        this.momentum *= 0.94;
      } else if (this.isVisible && !prefersReducedMotion) {
        this.translateX += this.direction * this.baseSpeed * dt;
      }

      this.wrap();
      this.track.style.transform = `translate3d(${this.translateX}px, 0, 0)`;
      requestAnimationFrame(this.tick);
    }
  }

  const init = () => {
    window.__marquees = Array.from(document.querySelectorAll("[data-marquee]"), (el) => new DraggableMarquee(el));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
