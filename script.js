(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noFx = reducedMotion || new URLSearchParams(window.location.search).has("nofx");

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

  // Subtle reveal on scroll
  if (!noFx && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(
      ".section > .wrap > .kicker, .section > .wrap > h2, .grid-box, .install, .faq, .final .wrap",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    targets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
  // Trail: progress line, active stop and current section label.
  const trailFill = document.getElementById("trail-fill");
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
    trailFill.style.width = `${(progress * 100).toFixed(2)}%`;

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
