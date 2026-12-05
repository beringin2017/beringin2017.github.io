"use strict";

{
  const gallery = document.querySelector(".photo-strip");
  const cards = Array.from(gallery.querySelectorAll(".photo-card"));
  const dialog = document.getElementById("photo-dialog");
  const preview = document.getElementById("photo-preview");
  const position = document.getElementById("photo-position");
  const previous = document.getElementById("photo-previous");
  const next = document.getElementById("photo-next");
  let active = 0;

  function showPhoto(index) {
    active = (index + cards.length) % cards.length;
    const image = cards[active].querySelector("img");
    preview.src = image.src;
    preview.alt = image.alt;
    position.textContent = (active + 1) + " / " + cards.length;
  }

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      showPhoto(index);
      dialog.showModal();
    });
  });
  previous.addEventListener("click", () => showPhoto(active - 1));
  next.addEventListener("click", () => showPhoto(active + 1));
  document.getElementById("photo-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(active + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gallery.closest(".dedication").classList.add("is-seen");
      observer.disconnect();
    }, { threshold: .36 });
    observer.observe(gallery);
  }
}
