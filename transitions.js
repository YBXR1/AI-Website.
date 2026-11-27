/* transitions.js — نظام الانتقال الوحيد في الموقع */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // لو رجعت بزر Back والصفحة جاية من الكاش، شيل تأثير الاختفاء
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) document.body.classList.remove("page-leaving");
  });

  if (reduceMotion) return;

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey
    ) return;

    const target = event.target instanceof Element
      ? event.target
      : event.target && event.target.parentElement;

    const link = target && target.closest("a[href]");
    if (!link) return;

    if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    let destination;
    try { destination = new URL(link.href, window.location.href); } catch (e) { return; }

    // لينك خارجي أو mailto/tel: سيبه طبيعي
    if (destination.origin !== window.location.origin) return;

    // anchor داخل نفس الصفحة: من غير حركة
    if (
      destination.pathname === window.location.pathname &&
      destination.search === window.location.search
    ) return;

    event.preventDefault();
    if (document.body.classList.contains("page-leaving")) return;

    document.body.classList.add("page-leaving");
    window.setTimeout(() => window.location.assign(destination.href), 220);
  });
})();
