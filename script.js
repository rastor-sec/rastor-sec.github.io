(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noFx = reducedMotion || new URLSearchParams(window.location.search).has("nofx");
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  if (!noFx) document.documentElement.classList.add("motion");

  // Install tabs
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const selectTab = (selected) => {
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (panel) panel.hidden = !isSelected;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const next =
        event.key === "ArrowRight"
          ? (index + 1) % tabs.length
          : (index - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      selectTab(tabs[next]);
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = button.dataset.copy || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement("textarea");
        area.value = text;
        document.body.appendChild(area);
        area.select();
        try {
          document.execCommand("copy");
        } finally {
          area.remove();
        }
      }
      const previous = button.textContent;
      button.textContent = "copied";
      window.setTimeout(() => {
        button.textContent = previous;
      }, 1500);
    });
  });

  // Decrypt the mono labels when they enter the viewport.
  const decrypt = (element, duration = 560) => {
    const finalText = element.dataset.text || element.textContent;
    element.dataset.text = finalText;
    if (element.dataset.decrypting === "true") return;
    element.dataset.decrypting = "true";

    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(finalText.length * progress);
      let output = "";
      for (let i = 0; i < finalText.length; i += 1) {
        const char = finalText[i];
        if (char === " " || char === "—" || char === "·" || char === ".") output += char;
        else if (i < revealed) output += char;
        else output += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      element.textContent = output;
      if (progress < 1) requestAnimationFrame(step);
      else {
        element.textContent = finalText;
        element.dataset.decrypting = "false";
      }
    };
    requestAnimationFrame(step);
  };

  if (!noFx && "IntersectionObserver" in window) {
    const labels = document.querySelectorAll(".eyebrow:not([data-no-decrypt]), .kicker");
    const labelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          decrypt(entry.target);
          labelObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.9 },
    );
    labels.forEach((label) => labelObserver.observe(label));
  }

  // Hero headline rises once on load.
  if (!noFx) {
    const heroTitle = document.querySelector(".hero h1");
    if (heroTitle) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => heroTitle.classList.add("is-in"));
      });
    }
  }

  // Count numbers up when their card appears.
  const animateNumber = (element, target, duration = 900) => {
    const raw = String(target);
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = (target * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(step);
      else element.textContent = target.toFixed(decimals);
    };
    requestAnimationFrame(step);
  };

  const animateNumbers = (root) => {
    root.querySelectorAll(".stat-line b, .guard-stats b, .score").forEach((element) => {
      if (element.dataset.counted) return;
      const raw = element.textContent.trim();
      if (!raw || !/^[\d.,]+$/.test(raw)) return;
      const value = Number(raw.replace(/,/g, ""));
      if (!Number.isFinite(value)) return;
      element.dataset.counted = "1";
      animateNumber(element, value);
    });
  };

  if (!noFx && "IntersectionObserver" in window) {
    const cells = document.querySelectorAll(".cell, .compare-box");
    cells.forEach((cell) => {
      cell.querySelectorAll(".mock > *").forEach((row, index) => {
        row.style.setProperty("--i", index);
      });
    });

    const cellObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          animateNumbers(entry.target);
          cellObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.2 },
    );
    cells.forEach((cell) => cellObserver.observe(cell));
  }

  // Reveal section blocks and wipe headings in like a scan.
  if (!noFx && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section > .wrap > .kicker, .section > .wrap > h2, .grid-box, .install, .faq, .final .wrap",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible", "is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((target) => {
      target.classList.add("reveal");
      if (target.tagName === "H2") target.classList.add("title-scan");
      observer.observe(target);
    });
  }

  // Trail: progress line, scan head, active stop and current section label.
  const trailFill = document.getElementById("trail-fill");
  const trailHead = document.getElementById("trail-head");
  const trailCurrent = document.getElementById("trail-current");
  const trailStops = Array.from(document.querySelectorAll(".stop"));
  const trailSections = Array.from(document.querySelectorAll("main section[id]"));
  const trailLabels = {
    problem: "01 — the problem",
    setup: "02 — how it works",
    reach: "03 — why it matters",
    compare: "03 — why it matters",
    security: "04 — security",
    install: "05 — install",
    faq: "06 — faq",
  };
  const trailTargets = { compare: "reach", faq: "install" };

  const updateTrail = () => {
    if (!trailFill || !trailCurrent || !trailStops.length) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const percent = `${(progress * 100).toFixed(2)}%`;
    trailFill.style.width = percent;
    if (trailHead) trailHead.style.left = percent;

    const marker = window.scrollY + window.innerHeight * 0.35;
    let active = null;
    for (const section of trailSections) {
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) active = section;
    }

    if (!active) {
      trailCurrent.textContent = "00 — intro";
      trailStops.forEach((stop) => stop.classList.remove("active"));
      return;
    }

    trailCurrent.textContent = trailLabels[active.id] || "the trail";
    const target = trailTargets[active.id] || active.id;
    trailStops.forEach((stop) => {
      stop.classList.toggle("active", stop.dataset.target === target);
    });
  };

  window.addEventListener("scroll", updateTrail, { passive: true });
  window.addEventListener("resize", updateTrail);
  updateTrail();
})();
