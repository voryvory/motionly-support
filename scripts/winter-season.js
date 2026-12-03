/* Match the app's one-time season using the visitor's local calendar. */
(() => {
  const start = new Date(2026, 11, 1);
  const end = new Date(2027, 1, 1);
  const maxDelay = 2147483647;
  let timer;

  function updateWinterSeason() {
    clearTimeout(timer);
    const now = new Date();
    document.documentElement.classList.toggle("winter-season", now >= start && now < end);
    const next = now < start ? start : now < end ? end : null;
    if (next) timer = setTimeout(updateWinterSeason, Math.min(next - now, maxDelay));
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateWinterSeason();
  });
  window.addEventListener("pageshow", updateWinterSeason);
  updateWinterSeason();
})();
