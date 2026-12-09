(function () {
  var dialog = document.getElementById("lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll(".gallery-item"));
  if (!dialog || !items.length || typeof dialog.showModal !== "function") return;

  var img = dialog.querySelector(".lightbox-img");
  var caption = dialog.querySelector("[data-lb-caption]");
  var count = dialog.querySelector("[data-lb-count]");
  var closeBtn = dialog.querySelector("[data-lb-close]");
  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + items.length) % items.length;
    var item = items[index];
    var thumb = item.querySelector("img");
    img.src = item.getAttribute("data-full");
    img.width = parseInt(item.getAttribute("data-full-width"), 10) || "";
    img.height = parseInt(item.getAttribute("data-full-height"), 10) || "";
    img.alt = thumb ? thumb.alt : "";
    caption.textContent = img.alt;
    count.textContent = "(" + (index + 1) + " of " + items.length + ")";
  }

  function open(i, trigger) {
    opener = trigger;
    show(i);
    dialog.showModal();
    document.documentElement.classList.add("lightbox-open");
    closeBtn.focus();
  }

  items.forEach(function (item, i) {
    item.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      open(i, item);
    });
  });

  closeBtn.addEventListener("click", function () {
    dialog.close();
  });

  dialog.querySelector("[data-lb-prev]").addEventListener("click", function () {
    show(index - 1);
  });

  dialog.querySelector("[data-lb-next]").addEventListener("click", function () {
    show(index + 1);
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });

  // Close when the dark area around the photo is clicked.
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog || event.target.classList.contains("lightbox-inner") || event.target.classList.contains("lightbox-figure")) {
      dialog.close();
    }
  });

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("lightbox-open");
    if (opener && typeof opener.focus === "function") opener.focus();
    opener = null;
  });
})();
