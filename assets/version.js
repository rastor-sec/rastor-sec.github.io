// Keep the landing's visible version and install commands in sync with the
// latest engine release. The HTML contains a static fallback; a scheduled
// workflow updates that fallback, and this script refreshes it immediately.
(() => {
  "use strict";

  const API = "https://api.github.com/repos/rastor-sec/engine/releases/latest";
  const CACHE_KEY = "rastor:engine-release";
  const CACHE_TTL = 60 * 60 * 1000;
  const SEMVER = /^v?(\d+\.\d+\.\d+)$/;

  const readCache = () => {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || typeof data.tag !== "string" || !Number.isFinite(data.at)) return null;
      return data;
    } catch {
      return null;
    }
  };

  const writeCache = (tag) => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ tag, at: Date.now() }));
    } catch {
      // Storage can be unavailable in private modes; the page still works.
    }
  };

  const apply = (tag) => {
    const match = SEMVER.exec(String(tag || "").trim());
    if (!match) return false;
    const version = `v${match[1]}`;
    const semver = match[1];

    document.querySelectorAll("[data-engine-version]").forEach((element) => {
      element.textContent = version;
    });
    document.querySelectorAll("[data-engine-semver]").forEach((element) => {
      element.textContent = semver;
    });
    document.querySelectorAll("[data-version-label]").forEach((element) => {
      element.textContent = `Open source · MIT · ${version}`;
    });
    document.querySelectorAll("[data-copy-template]").forEach((element) => {
      const template = element.getAttribute("data-copy-template") || "";
      element.dataset.copy = template
        .replaceAll("{version}", version)
        .replaceAll("{semver}", semver);
    });
    return true;
  };

  const cached = readCache();
  const cachedApplied = cached ? apply(cached.tag) : false;

  // A fresh cached value avoids an API call on every page view. After the TTL,
  // refresh in the background and keep the old value if GitHub is unavailable.
  if (cachedApplied && Date.now() - cached.at < CACHE_TTL) return;

  const refresh = async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
      const response = await fetch(API, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
        cache: "no-store",
      });
      if (!response.ok) return;
      const release = await response.json();
      if (apply(release.tag_name)) writeCache(release.tag_name);
    } catch {
      // Keep the static fallback or the cached value.
    } finally {
      window.clearTimeout(timeout);
    }
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(refresh, { timeout: 2500 });
  } else {
    window.setTimeout(refresh, 1200);
  }
})();
