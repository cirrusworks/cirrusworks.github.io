(() => {
  const chips = [...document.querySelectorAll(".chips button")];
  const groups = [...document.querySelectorAll("[data-g]")];
  chips.forEach((b) => b.addEventListener("click", () => {
    chips.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const f = b.dataset.f;
    groups.forEach((g) => { g.hidden = !(f === "all" || g.dataset.g === f); });
  }));
  // buka otomatis panduan dari tautan, misalnya faq.html#garmin
  function openHash() {
    const el = location.hash && document.querySelector(location.hash);
    if (el && el.tagName === "DETAILS") { el.open = true; setTimeout(() => el.scrollIntoView({ block: "start" }), 50); }
  }
  window.addEventListener("hashchange", openHash); openHash();
  // tautan antarpanduan (misalnya Edge → Garmin) membuka bagian tujuan
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", () => setTimeout(openHash, 0)));
})();
