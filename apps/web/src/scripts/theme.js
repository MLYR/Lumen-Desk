/* 主题切换：自动（06:00–18:00 浅色，其余深色）/ 浅色 / 深色。
   页面 <head> 里的内联脚本先用 resolveTheme 设好主题，避免闪烁；这里负责状态同步、旧值兼容迁移与定时检查。 */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const urlTheme = new URLSearchParams(location.search).get("theme");
  const storedRaw = localStorage.getItem("themeMode");
  let mode = window.normalizeThemeMode(urlTheme || storedRaw || "auto");
  if (!urlTheme && (storedRaw === "paper" || storedRaw === "blueprint")) {
    localStorage.setItem("themeMode", mode);
  }

  function apply(animate) {
    const t = window.resolveTheme(mode);
    const set = () => {
      window.applyThemeAttr(t);
      document.querySelectorAll("[data-mode]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
      });
      window.dispatchEvent(new CustomEvent("lumen:theme-change", { detail: { mode, theme: t } }));
    };
    if (animate && t !== document.documentElement.dataset.theme && document.startViewTransition && !reduce) {
      document.startViewTransition(set);
    } else {
      set();
    }
  }

  window.getThemeMode = function () { return mode; };
  window.getResolvedTheme = function () { return window.resolveTheme(mode); };
  window.setThemeMode = function (m) {
    mode = window.normalizeThemeMode(m);
    localStorage.setItem("themeMode", mode);
    apply(true);
  };

  document.querySelectorAll("[data-mode]").forEach((b) => {
    b.addEventListener("click", () => window.setThemeMode(b.dataset.mode));
  });
  apply(false);
  setInterval(() => mode === "auto" && apply(true), 60 * 1000);
})();
