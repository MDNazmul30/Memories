(() => {
  const items = window.AMADER_GOLPO_CONFIG?.gallery || [];
  const grid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const metaEl = document.getElementById("lightbox-meta");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let currentIndex = 0;

  function openLightbox(idx) {
    currentIndex = (idx + items.length) % items.length;
    const item = items[currentIndex];
    if (!item || !lightbox) return;
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    captionEl.textContent = item.caption;
    metaEl.textContent = `${item.date || ""} • ${item.note || ""}`;
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox?.classList.add("hidden");
    document.body.style.overflow = "";
  }

  if (grid) {
    grid.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" data-gallery-idx="${idx}" class="group text-left rounded-3xl overflow-hidden bg-white shadow-sm border border-ink/10 focus:outline-none focus-visible:ring-4 focus-visible:ring-terracotta/40">
        <div class="aspect-[4/3] overflow-hidden">
          <img src="${item.src}" alt="${item.caption}" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        <div class="p-4">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-display text-lg font-semibold text-ink">${item.caption}</h3>
            <span class="text-xs text-ink/55">${item.date || ""}</span>
          </div>
          <p class="text-xs sm:text-sm text-ink/70 mt-1">${item.note || ""}</p>
        </div>
      </button>`
      )
      .join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-gallery-idx]");
      if (btn) openLightbox(Number(btn.dataset.galleryIdx));
    });
  }

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => openLightbox(currentIndex - 1));
  nextBtn?.addEventListener("click", () => openLightbox(currentIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox?.classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(currentIndex - 1);
    if (e.key === "ArrowRight") openLightbox(currentIndex + 1);
  });
})();
