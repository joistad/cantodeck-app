/* CantoDeck: "Star on GitHub" call to action.
 *
 * The app's React bundle is compiled, so this file adds to it from outside:
 *  - a "Star on GitHub" link in the footer
 *  - a small card after the first deck download in a session, asking for a star
 */
(function () {
  "use strict";

  var REPO = "https://github.com/joistad/CantoDeck";
  var ASKED = "cantodeck.starAsked";
  var STAR = '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">' +
    '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

  var css =
    ".cd-star-link{display:inline-flex;align-items:center;gap:.35rem;color:var(--color-primary);font-weight:700;text-decoration:none}" +
    ".cd-star-link:hover{color:var(--color-primary-hover)}" +
    ".cd-star{position:fixed;right:20px;bottom:20px;z-index:1000;display:flex;gap:12px;max-width:340px;width:calc(100% - 40px);" +
    "padding:16px 18px;background:var(--color-surface);color:var(--color-text);border:1px solid var(--color-border);" +
    "border-radius:var(--radius-lg);box-shadow:0 18px 45px -18px rgba(0,0,0,.45);font-family:var(--font-body);" +
    "opacity:0;transform:translateY(12px);transition:opacity .25s ease,transform .25s ease}" +
    ".cd-star.on{opacity:1;transform:none}" +
    ".cd-star-ic{flex:none;color:#f5b301;margin-top:2px}" +
    ".cd-star-title{margin:0 0 4px;font-family:var(--font-display);font-weight:700;font-size:1rem}" +
    ".cd-star-sub{margin:0 0 12px;color:var(--color-muted);font-size:.86rem;line-height:1.45}" +
    ".cd-star-btn{display:inline-flex;align-items:center;gap:.4rem;padding:8px 14px;border-radius:var(--radius-md);" +
    "background:var(--color-primary);color:#fff;font-weight:700;font-size:.86rem;text-decoration:none}" +
    ".cd-star-btn:hover{background:var(--color-primary-hover)}" +
    ".cd-star-x{position:absolute;top:6px;right:8px;border:0;background:none;color:var(--color-muted);font-size:20px;line-height:1;cursor:pointer;padding:4px}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---- footer link ------------------------------------------------------- */
  function addFooterLink() {
    var footer = document.querySelector("footer");
    if (!footer || footer.querySelector(".cd-star-link")) return;
    var a = document.createElement("a");
    a.className = "cd-star-link";
    a.href = REPO;
    a.target = "_blank";
    a.rel = "noopener";
    a.innerHTML = STAR + "Star CantoDeck on GitHub";
    footer.appendChild(a);
  }
  new MutationObserver(addFooterLink).observe(document.documentElement, { childList: true, subtree: true });

  /* ---- ask once per session, after a deck download ----------------------- */
  function asked() {
    try { if (sessionStorage.getItem(ASKED)) return true; sessionStorage.setItem(ASKED, "1"); } catch (e) { /* private mode */ }
    return false;
  }

  function showCard() {
    if (asked()) return;
    var card = document.createElement("div");
    card.className = "cd-star";
    card.setAttribute("role", "dialog");
    card.setAttribute("aria-label", "Star CantoDeck on GitHub");
    card.innerHTML =
      '<button class="cd-star-x" type="button" aria-label="Close">&times;</button>' +
      '<div class="cd-star-ic">' + STAR.replace(/15/g, "22") + "</div>" +
      "<div>" +
      '<p class="cd-star-title">Deck downloaded!</p>' +
      '<p class="cd-star-sub">If CantoDeck saved you time, a star on GitHub helps other learners find it.</p>' +
      '<a class="cd-star-btn" href="' + REPO + '" target="_blank" rel="noopener">' + STAR + "Star on GitHub</a>" +
      "</div>";
    document.body.appendChild(card);
    requestAnimationFrame(function () { card.classList.add("on"); });
    var timer;
    function close() {
      clearTimeout(timer);
      card.classList.remove("on");
      setTimeout(function () { card.remove(); }, 300);
    }
    card.querySelector(".cd-star-x").addEventListener("click", close);
    card.querySelector(".cd-star-btn").addEventListener("click", function () { setTimeout(close, 300); });
    timer = setTimeout(close, 18000);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t && t.closest && t.closest('[data-testid="button-download"], .download-button')) setTimeout(showCard, 1200);
  }, true);
})();
