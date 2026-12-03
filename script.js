(() => {
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!<>-_\\/[]{}=+*^?#";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Resolve text from random characters. The final string is stored in
  // data-text so repeated runs always converge to the real name.
  const scramble = (element, duration = 750) => {
    const finalText = element.dataset.text || element.textContent;
    element.dataset.text = finalText;
    if (reducedMotion) {
      element.textContent = finalText;
      return;
    }
    if (element.dataset.scrambling === "true") return;
    element.dataset.scrambling = "true";
    element.classList.add("scrambling");

    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealed = Math.floor(finalText.length * progress);
      let output = "";
      for (let i = 0; i < finalText.length; i += 1) {
        const char = finalText[i];
        if (char === " ") {
          output += " ";
        } else if (i < revealed) {
          output += char;
        } else {
          output += CHARS[Math.floor(Math.random() * CHARS.length)];
        }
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

  // Brand resolves on load.
  const brand = document.querySelector(".brand");
  if (brand) window.setTimeout(() => scramble(brand, 900), 150);

  // Package names resolve when they scroll into view.
  const targets = document.querySelectorAll(".scramble");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          scramble(entry.target, 650);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.6 },
    );
    targets.forEach((target) => observer.observe(target));
  } else {
    targets.forEach((target) => scramble(target, 650));
  }

  // Nav labels glitch on hover.
  document.querySelectorAll("[data-scramble-hover]").forEach((element) => {
    element.addEventListener("mouseenter", () => scramble(element, 420));
    element.addEventListener("focus", () => scramble(element, 420));
  });

  // Copy the install command.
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
      button.textContent = "[copied]";
      window.setTimeout(() => {
        button.textContent = "[copy]";
      }, 1400);
    });
  });
})();
