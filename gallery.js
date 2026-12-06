"use strict";

{
  const gallery = document.getElementById("photo-strip");
  const descriptions = [
    "Potret jarak dekat dengan kacamata hitam",
    "Potret berkacamata dengan kepala miring ke kanan",
    "Potret berkacamata sambil tersenyum",
    "Potret tersenyum dengan kepala miring ke kiri",
    "Potret menghadap kamera dengan kacamata hitam",
    "Potret berkacamata menghadap sedikit ke samping",
    "Potret dari depan dengan ekspresi jenaka",
    "Potret dari depan dengan bibir mengerucut",
    "Potret dengan kepala miring dan senyum tipis"
  ];
  const photos = descriptions.map((alt, index) => {
    const image = new Image(630, 840);
    image.alt = alt;
    image.loading = "lazy";
    image.decoding = "async";
    image.src = "./gallery/img_" + (1541 + index) + ".webp";
    const card = document.createElement("button");
    card.type = "button";
    card.className = "photo-card";
    card.setAttribute("aria-haspopup", "dialog");
    card.append(image);
    return card;
  });
  gallery.append(...photos);
  const cards = Array.from(gallery.querySelectorAll(".photo-card"));
  const dialog = document.getElementById("photo-dialog");
  const preview = document.getElementById("photo-preview");
  const position = document.getElementById("photo-position");
  const previous = document.getElementById("photo-previous");
  const next = document.getElementById("photo-next");
  const slideBack = document.getElementById("gallery-back");
  const slideForward = document.getElementById("gallery-forward");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0;

  function showPhoto(index) {
    active = (index + cards.length) % cards.length;
    const image = cards[active].querySelector("img");
    preview.src = image.src;
    preview.alt = image.alt;
    position.textContent = (active + 1) + " / " + cards.length;
  }

  cards.forEach((card, index) => {
    card.setAttribute("aria-label", "Perbesar foto " + (index + 1) + " dari " + cards.length);
    card.addEventListener("click", () => {
      showPhoto(index);
      dialog.showModal();
    });
  });
  document.getElementById("photo-count").textContent = cards.length + " foto";
  function updateControls() {
    slideBack.disabled = gallery.scrollLeft < 2;
    slideForward.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 2;
  }
  slideBack.addEventListener("click", () => slide(-1));
  slideForward.addEventListener("click", () => slide(1));
  gallery.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);
  updateControls();

  function slide(direction) {
    gallery.scrollBy({ left: direction * gallery.clientWidth * .86, behavior: reducedMotion.matches ? "instant" : "smooth" });
  }
  previous.addEventListener("click", () => showPhoto(active - 1));
  next.addEventListener("click", () => showPhoto(active + 1));
  document.getElementById("photo-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(active + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const photoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-entered");
        photoObserver.unobserve(entry.target);
      }
    }, { root: gallery, threshold: .55 });
    const footerObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gallery.closest(".dedication").classList.add("is-seen");
      cards.forEach((card) => photoObserver.observe(card));
      footerObserver.disconnect();
    }, { threshold: .36 });
    footerObserver.observe(gallery);
  }
}
