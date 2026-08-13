(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     Sticky glass nav
     --------------------------------------------------------- */
  const nav = document.getElementById("nav");
  const setNavState = () => {
    nav.classList.toggle("nav--scrolled", window.scrollY > 40);
  };
  setNavState();
  window.addEventListener("scroll", setNavState, { passive: true });

  /* ---------------------------------------------------------
     Mobile menu toggle
     --------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMobileMenu = () => {
    mobileMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMobileMenu();
  });

  /* ---------------------------------------------------------
     Hero entrance — reveals immediately on DOM ready rather than
     via scroll intersection, since on short mobile viewports the
     CTA can sit right at the fold and never cross the observer's
     threshold, leaving it stuck at opacity: 0.
     --------------------------------------------------------- */
  document.querySelectorAll(".hero .reveal-fade:not(#scrollCue), .hero .reveal-line .reveal-text").forEach((el) => {
    el.classList.add("is-visible");
  });

  /* ---------------------------------------------------------
     Hero scroll cue — bounces to invite a scroll, then fades
     out for good the first time the visitor actually scrolls.
     Its intro delay is set here (a one-time setTimeout) rather
     than via CSS transition-delay, because transition-delay
     would also apply to the later hide-on-scroll transition
     and make it lag ~1.4s behind the actual scroll.
     --------------------------------------------------------- */
  const scrollCue = document.getElementById("scrollCue");
  if (scrollCue) {
    setTimeout(() => scrollCue.classList.add("is-visible"), prefersReducedMotion ? 0 : 1400);

    const hideScrollCue = () => {
      if (window.scrollY > 12) {
        scrollCue.classList.add("is-hidden");
        window.removeEventListener("scroll", hideScrollCue);
      }
    };
    window.addEventListener("scroll", hideScrollCue, { passive: true });
  }

  /* ---------------------------------------------------------
     Scroll reveal animations
     --------------------------------------------------------- */
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealTargets = Array.from(
      document.querySelectorAll(".reveal-up, .reveal-fade, .reveal-scale, .reveal-line .reveal-text")
    ).filter((el) => !el.closest(".hero"));

    revealTargets.forEach((el, i) => {
      if (el.closest(".service-row, .gallery__item, .testimonial, .stat")) {
        const siblingGroup = el.parentElement.parentElement
          ? Array.from(el.parentElement.parentElement.children)
          : [];
        const indexInGroup = siblingGroup.indexOf(el.parentElement);
        if (indexInGroup > -1) {
          el.style.transitionDelay = `${Math.min(indexInGroup * 70, 420)}ms`;
        }
      }
    });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    document.querySelectorAll(".reveal-up, .reveal-fade, .reveal-scale, .reveal-line .reveal-text").forEach((el) => {
      el.classList.add("is-visible");
    });
  }

  /* ---------------------------------------------------------
     Animated stat counters
     --------------------------------------------------------- */
  const stats = document.querySelectorAll(".stat__value");
  if (stats.length) {
    const animateCount = (el) => {
      const target = parseFloat(el.dataset.countTo);
      const suffix = el.dataset.suffix || "";
      const decimals = parseInt(el.dataset.decimal || "0", 10);
      const duration = 1400;
      const start = performance.now();

      if (prefersReducedMotion) {
        el.textContent = target.toFixed(decimals) + suffix;
        return;
      }

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = value.toFixed(decimals) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    if ("IntersectionObserver" in window) {
      const statObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      stats.forEach((el) => statObserver.observe(el));
    } else {
      stats.forEach(animateCount);
    }
  }

  /* ---------------------------------------------------------
     Booking form: fake submit
     --------------------------------------------------------- */
  const bookingForm = document.getElementById("bookingForm");
  const bookingStatus = document.getElementById("bookingStatus");

  if (bookingForm) {
    const dateInput = document.getElementById("date");
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
    }

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }
      const firstName = document.getElementById("name").value.trim().split(" ")[0];
      bookingStatus.textContent = firstName
        ? window.i18n.t("booking_success").replace("{name}", firstName)
        : window.i18n.t("booking_success_generic");
      bookingStatus.classList.add("is-success");
    });

    bookingForm.addEventListener("reset", () => {
      bookingStatus.textContent = "";
      bookingStatus.classList.remove("is-success");
    });
  }

  /* ---------------------------------------------------------
     Footer placeholder links
     --------------------------------------------------------- */
  ["privacyLink", "termsLink"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", (e) => e.preventDefault());
  });

  /* ---------------------------------------------------------
     Back to top
     --------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const toggleBackToTop = () => {
      backToTop.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
    };
    toggleBackToTop();
    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }
})();
