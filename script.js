(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noFx = reducedMotion || new URLSearchParams(window.location.search).has("nofx");
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  // Names resolve from random characters. A subtle nod to the terminal,
  // limited to the brand and package names.
  const scramble = (element, duration = 620) => {
    const finalText = element.dataset.text || element.textContent;
    element.dataset.text = finalText;
    if (reducedMotion || element.dataset.scrambling === "true") {
      element.textContent = finalText;
      return;
    }
    element.dataset.scrambling = "true";
    element.classList.add("scrambling");
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(finalText.length * progress);
      let output = "";
      for (let i = 0; i < finalText.length; i += 1) {
        const char = finalText[i];
        if (char === " ") output += " ";
        else if (i < revealed) output += char;
        else output += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      element.textContent = output;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = finalText;
        element.classList.remove("scrambling");
        element.dataset.scrambling = "false";
      }
    };
    requestAnimationFrame(step);
  };

  const names = document.querySelectorAll(".scramble");
  if (noFx) {
    names.forEach((name) => {
      name.textContent = name.dataset.text || name.textContent;
    });
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          scramble(entry.target, entry.target.classList.contains("brand-name") ? 820 : 620);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.5 },
    );
    names.forEach((name) => observer.observe(name));
  } else {
    names.forEach((name) => scramble(name));
  }

  // Mobile navigation
  const menu = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menu && mobileNav) {
    const setOpen = (open) => {
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mobileNav.hidden = !open;
    };
    menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });
  }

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
})();
