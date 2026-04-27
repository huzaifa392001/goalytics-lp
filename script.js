/**
 * Goalytics marketing landing — GSAP + ScrollTrigger
 * Initial animation states are in style.css; JS animates to the end state.
 * Contact form posts JSON to contact.php (works with or without GSAP).
 */
(function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (!hasGsap) {
    root.classList.add("gsap-off");
  }

  const easeOut = "power3.out";
  const easeInOut = "power2.inOut";
  const scrollStart = "top 60%";
  const scrollStartTight = "top 88%";

  if (hasGsap) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const heroLine = document.querySelector("[data-hero-line1]");
    if (heroLine && !prefersReducedMotion) {
      const text = heroLine.textContent.trim();
      heroLine.innerHTML = text
        .split(/\s+/)
        .map((w) => `<span class="word">${w}</span>`)
        .join(" ");
    }

    function runHero() {
      const words = document.querySelectorAll(".headline .word");
      const eyebrow = document.querySelector("[data-hero-eyebrow]");
      const sub = document.querySelector("[data-hero-sub]");
      const cta = document.querySelector("[data-hero-cta]");
      const mock = document.querySelector("[data-hero-mock]");

      if (prefersReducedMotion) {
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: easeOut } });
      tl.to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.1)
        .to(words, { autoAlpha: 1, y: 0, rotate: 0, duration: 0.55, stagger: 0.055 }, 0.2)
        .to(sub, { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.25")
        .to(cta, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.35")
        .to(
          mock,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power2.out",
          },
          0.15
        );
    }

    runHero();

    if (!prefersReducedMotion) {
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          ease: easeOut,
          scrollTrigger: { trigger: el, start: scrollStart, toggleActions: "play none none none" },
        });
      });
    }

    const bentoCards = document.querySelectorAll("[data-bento]");
    if (bentoCards.length && !prefersReducedMotion) {
      const section = document.querySelector(".bento");
      if (section) {
        gsap.to(bentoCards, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ease: easeOut,
          stagger: 0.07,
          scrollTrigger: { trigger: section, start: scrollStart, once: true },
        });
      }
    }

    const statsRoot = document.querySelector("[data-stats]");
    if (statsRoot && !prefersReducedMotion) {
      const nums = statsRoot.querySelectorAll(".stat__num");
      nums.forEach((el) => {
        const end = Number.parseFloat(el.getAttribute("data-count") || "0") || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const start = Number.parseFloat(el.getAttribute("data-start") || "0") || 0;
        const obj = { v: start };
        el.textContent = Math.round(obj.v) + suffix;

        ScrollTrigger.create({
          trigger: el,
          start: scrollStartTight,
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: end,
              duration: 1.6,
              ease: easeInOut,
              onUpdate: () => {
                const n = obj.v;
                const rounded = Math.round(n);
                el.textContent = rounded + suffix;
              },
            });
          },
        });
      });
    } else if (statsRoot) {
      statsRoot.querySelectorAll(".stat__num").forEach((el) => {
        const end = el.getAttribute("data-count");
        const suffix = el.getAttribute("data-suffix") || "";
        if (end) el.textContent = end + suffix;
      });
    }

    const offerCards = document.querySelectorAll("[data-offer]");
    if (offerCards.length && !prefersReducedMotion) {
      const wrap = document.querySelector(".offer-grid");
      if (wrap) {
        gsap.to(offerCards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: "back.out(1.2)",
          stagger: 0.12,
          scrollTrigger: { trigger: wrap, start: scrollStart, once: true },
        });
      }
    }

    const howLine = document.querySelector("[data-how-line]");
    const howSteps = document.querySelectorAll("[data-how-step]");
    const howProgress = howLine && howLine.querySelector(".how__line-progress");
    if (!prefersReducedMotion && howLine && howProgress) {
      const track = howLine.closest(".how__track");
      if (track) {
        ScrollTrigger.create({
          trigger: track,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(howProgress, { scaleX: 1, duration: 0.9, ease: easeInOut, transformOrigin: "left center" });
          },
        });
      }
      howSteps.forEach((step, i) => {
        gsap.to(step, {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          delay: i * 0.12,
          ease: easeOut,
          scrollTrigger: { trigger: step, start: "top 90%", once: true },
        });
      });
    } else if (howLine) {
      howLine.style.background = "linear-gradient(90deg, #2b77cc, #8eb9eb)";
    }

    const whyCards = document.querySelectorAll("[data-why]");
    if (whyCards.length && !prefersReducedMotion) {
      const g = document.querySelector(".why-grid");
      if (g) {
        gsap.to(whyCards, {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: easeOut,
          stagger: 0.1,
          scrollTrigger: { trigger: g, start: scrollStart, once: true },
        });
      }
    }

    const ctaBlock = document.querySelector("[data-cta]");
    if (ctaBlock && !prefersReducedMotion) {
      gsap.to(ctaBlock, {
        scaleX: 1,
        duration: 0.9,
        ease: easeInOut,
        scrollTrigger: { trigger: ctaBlock, start: "top 90%", once: true },
      });
    }

    const header = document.querySelector("[data-header]");
    if (header && !prefersReducedMotion) {
      let lastY = 0;
      let ticking = false;
      const onScroll = () => {
        const y = window.scrollY || 0;
        if (y < 10) {
          header.classList.remove("is-hidden");
          lastY = y;
          ticking = false;
          return;
        }
        if (y > lastY + 6 && y > 120) header.classList.add("is-hidden");
        else if (y < lastY) header.classList.remove("is-hidden");
        lastY = y;
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            requestAnimationFrame(onScroll);
            ticking = true;
          }
        },
        { passive: true }
      );
    }

    const formFields = document.querySelectorAll("[data-form-field]");
    if (formFields.length && !prefersReducedMotion) {
      formFields.forEach((field) => {
        field.addEventListener("focus", () => {
          gsap.to(field, {
            boxShadow: "0 0 0 3px rgba(43, 119, 204, 0.28), 0 4px 16px rgba(0,0,0,0.2)",
            duration: 0.22,
            ease: easeOut,
          });
        });
        field.addEventListener("blur", () => {
          gsap.to(field, { boxShadow: "none", duration: 0.22, ease: easeOut, clearProps: "boxShadow" });
        });
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* -------------------------------------------------------------------------- */
  /* Contact: POST JSON to contact.php (matches Downloads/contact.php)          */
  /* -------------------------------------------------------------------------- */
  (function initContactForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;
    const statusEl = form.querySelector("[data-form-status]");
    const submitBtn = form.querySelector("[data-form-submit]");
    const endpoint = form.getAttribute("data-contact-endpoint") || "contact.php";
    const isFileProtocol = window.location.protocol === "file:";

    /* file:// pages have origin "null"; fetch() to file or http is blocked by the browser. */
    if (isFileProtocol) {
      const grid = document.querySelector("#contact .contact__grid");
      if (grid && !grid.querySelector(".contact__file-hint")) {
        const hint = document.createElement("p");
        hint.className = "contact__file-hint";
        hint.setAttribute("role", "note");
        hint.innerHTML =
          "<strong>Local file preview.</strong> The contact form only works when this site is served over " +
          "<code>http://</code> or <code>https://</code> (not when you double‑click the HTML file). " +
          "From a terminal in the <code>landing</code> folder run: " +
          "<code>php -S localhost:8080</code> then open " +
          "<code>http://localhost:8080/index.html</code>.";
        grid.insertBefore(hint, grid.firstChild);
      }
    }

    function showStatus(message, kind) {
      if (!statusEl) return;
      statusEl.removeAttribute("hidden");
      statusEl.className = "form__note form__note--" + kind;
      statusEl.textContent = message;
      if (hasGsap && !prefersReducedMotion && window.gsap) {
        window.gsap.fromTo(
          statusEl,
          { autoAlpha: 0, y: 6 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: easeOut }
        );
      } else {
        statusEl.style.opacity = "1";
      }
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (typeof form.reportValidity === "function" && !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      if (isFileProtocol) {
        showStatus(
          "This page was opened as a file. Start a local PHP server (see the note above) or email info@goalytics.io.",
          "error"
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
      }
      showStatus("Sending…", "sending");

      const payload = {
        name: (form.elements.name && form.elements.name.value) ? String(form.elements.name.value).trim() : "",
        email: (form.elements.email && form.elements.email.value) ? String(form.elements.email.value).trim() : "",
        company: (form.elements.company && form.elements.company.value) ? String(form.elements.company.value).trim() : "",
        role: (form.elements.role && form.elements.role.value) ? String(form.elements.role.value).trim() : "",
        size: (form.elements.size && form.elements.size.value) ? String(form.elements.size.value).trim() : "",
        message: (form.elements.message && form.elements.message.value) ? String(form.elements.message.value).trim() : "",
      };

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          credentials: "same-origin",
        });
        const ct = res.headers.get("content-type") || "";
        let data;
        if (ct.includes("application/json")) {
          data = await res.json();
        } else {
          const t = await res.text();
          throw new Error(t || "Unexpected response");
        }
        if (res.ok && data.success) {
          showStatus(data.message || "Your request has been sent successfully!", "success");
          form.reset();
        } else {
          showStatus(
            (data && data.message) || "Could not send your message. Please try again or email info@goalytics.io",
            "error"
          );
        }
      } catch (err) {
        showStatus(
          "Could not reach the server. Check your connection, that contact.php is on the same host, or email info@goalytics.io",
          "error"
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
        }
      }
    });
  })();

  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };
    navToggle.addEventListener("click", () => {
      const open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeNav);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 991) closeNav();
    });
  }

  const y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
