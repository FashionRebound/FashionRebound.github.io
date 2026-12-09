(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  var main = document.querySelector("main");
  var footer = document.querySelector(".site-footer");
  if (!toggle || !nav) return;

  var desktopQuery = window.matchMedia("(min-width: 960px)");
  var lastFocus = null;

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  function syncInert() {
    var desktop = desktopQuery.matches;
    var open = isOpen();
    if (desktop || open) {
      nav.removeAttribute("inert");
    } else {
      nav.setAttribute("inert", "");
    }
    var lock = !desktop && open;
    if (main) main.inert = lock;
    if (footer) footer.inert = lock;
    document.body.classList.toggle("nav-open", lock);
  }

  function setOpen(open, restoreFocus) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
    if (open) {
      lastFocus = document.activeElement;
      var first = nav.querySelector("a");
      if (first) first.focus();
    } else if (restoreFocus && lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
    syncInert();
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen(), true);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (!desktopQuery.matches) setOpen(false, false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen() && !desktopQuery.matches) {
      setOpen(false, true);
    }
  });

  function onDesktopChange() {
    if (desktopQuery.matches && isOpen()) setOpen(false, false);
    else syncInert();
  }

  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", onDesktopChange);
  } else if (typeof desktopQuery.addListener === "function") {
    desktopQuery.addListener(onDesktopChange);
  }

  syncInert();
})();
