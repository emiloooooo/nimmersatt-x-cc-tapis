(function ottoImageSlots() {
  "use strict";

  if (!document.body.classList.contains("otto-pitch")) return;

  var mediaItems = Array.prototype.slice.call(
    document.querySelectorAll(".otto-cubebox [data-zoom], .otto-main-media [data-zoom]")
  );
  if (!mediaItems.length) return;

  var lightbox = document.createElement("div");
  lightbox.className = "otto-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML =
    '<img class="otto-lightbox__image" alt="" hidden />' +
    '<video class="otto-lightbox__video" autoplay loop playsinline hidden></video>' +
    '<button class="otto-lightbox__close" type="button" aria-label="Close image">Close</button>';
  document.body.appendChild(lightbox);

  var imagePreview = lightbox.querySelector(".otto-lightbox__image");
  var videoPreview = lightbox.querySelector(".otto-lightbox__video");
  var closeButton = lightbox.querySelector(".otto-lightbox__close");
  var previousFocus = null;

  function open(media) {
    var isVideo = media.tagName === "VIDEO";
    previousFocus = document.activeElement;

    imagePreview.hidden = isVideo;
    videoPreview.hidden = !isVideo;

    if (isVideo) {
      videoPreview.src = media.dataset.fullSrc || media.currentSrc || media.src;
      videoPreview.poster = media.dataset.fullPoster || media.poster || "";
      videoPreview.muted = false;
      videoPreview.volume = 1;
      videoPreview.play().catch(function () {});
    } else {
      imagePreview.src = media.currentSrc || media.src;
      imagePreview.alt = media.alt || "Reference image";
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("cc-lightbox-open");
    closeButton.focus();
  }

  function close() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("cc-lightbox-open");
    imagePreview.removeAttribute("src");
    videoPreview.pause();
    videoPreview.muted = true;
    videoPreview.removeAttribute("src");
    videoPreview.load();
    if (previousFocus && previousFocus.focus) previousFocus.focus();
  }

  mediaItems.forEach(function (media) {
    media.addEventListener("click", function () { open(media); });
    media.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      open(media);
    });
  });

  closeButton.addEventListener("click", close);
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) close();
  });
})();
