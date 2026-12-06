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
  const cards = [...gallery.querySelectorAll(".photo-card"), ...photos];
  const photosPerSlide = 3;
  const slideCount = Math.ceil(cards.length / photosPerSlide);
  const slides = Array.from({ length: slideCount }, (_, index) => {
    const slide = document.createElement("div");
    slide.className = "photo-slide";
    slide.append(...cards.slice(index * photosPerSlide, (index + 1) * photosPerSlide));
    return slide;
  });
  gallery.replaceChildren(...slides);
  const dots = slides.map(() => document.createElement("i"));
  document.getElementById("photo-dots").replaceChildren(...dots);
  const count = document.getElementById("photo-count");
  const dialog = document.getElementById("photo-dialog");
  const preview = document.getElementById("photo-preview");
  const position = document.getElementById("photo-position");
  const previous = document.getElementById("photo-previous");
  const next = document.getElementById("photo-next");
  const toggle = document.getElementById("gallery-toggle");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const slideInterval = 4500;
  let inView = false;
  let hovered = false;
  let paused = reducedMotion.matches;
  let timer;
  let active = 0;

  function currentSlide() {
    const index = Math.round(gallery.scrollLeft / (gallery.clientWidth || 1));
    return Math.max(0, Math.min(index, slideCount - 1));
  }

  function renderPosition() {
    const index = currentSlide();
    if (Math.abs(gallery.scrollLeft - index * gallery.clientWidth) > 2) return;
    const first = index * photosPerSlide + 1;
    const last = Math.min(first + photosPerSlide - 1, cards.length);
    count.textContent = "Foto " + first + "–" + last + " / " + cards.length;
    dots.forEach((dot, item) => dot.classList.toggle("active", index === item));
  }

  function schedule() {
    window.clearTimeout(timer);
    if (!inView || paused || hovered || document.hidden || dialog.open || gallery.matches(":focus-within")) return;
    timer = window.setTimeout(() => {
      const nextSlide = (currentSlide() + 1) % slideCount;
      gallery.scrollTo({
        left: nextSlide * gallery.clientWidth,
        behavior: reducedMotion.matches || nextSlide === 0 ? "instant" : "smooth"
      });
      schedule();
    }, slideInterval);
  }

  function renderPlayback() {
    toggle.textContent = paused ? "Putar slideshow" : "Jeda slideshow";
    schedule();
  }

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
      schedule();
    });
  });
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    paused = !paused;
    renderPlayback();
  });
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) paused = true;
    renderPlayback();
  });
  gallery.addEventListener("scroll", () => {
    renderPosition();
    schedule();
  }, { passive: true });
  gallery.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") hovered = true;
    schedule();
  });
  gallery.addEventListener("pointerleave", () => {
    hovered = false;
    schedule();
  });
  gallery.addEventListener("focusin", schedule);
  gallery.addEventListener("focusout", () => window.requestAnimationFrame(schedule));
  document.addEventListener("visibilitychange", schedule);
  window.addEventListener("resize", renderPosition);
  dialog.addEventListener("close", schedule);
  renderPosition();
  renderPlayback();

  previous.addEventListener("click", () => showPhoto(active - 1));
  next.addEventListener("click", () => showPhoto(active + 1));
  document.getElementById("photo-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(active + (event.key === "ArrowRight" ? 1 : -1));
    }
  });

  if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .45;
      schedule();
      if (!inView || gallery.closest(".dedication").classList.contains("is-seen")) return;
      gallery.closest(".dedication").classList.add("is-seen");
      cards.forEach((card) => photoObserver.observe(card));
    }, { threshold: .45 });
    const photoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < .55) continue;
        entry.target.classList.add("is-entered");
        photoObserver.unobserve(entry.target);
      }
    }, { root: gallery, threshold: .55 });
    footerObserver.observe(gallery);
  } else {
    const checkVisibility = () => {
      const bounds = gallery.getBoundingClientRect();
      const visible = bounds.bottom > 0 && bounds.top < innerHeight;
      if (visible === inView) return;
      inView = visible;
      schedule();
    };
    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);
    checkVisibility();
  }
}
