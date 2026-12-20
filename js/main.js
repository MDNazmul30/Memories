(() => {
  const cfg = window.AMADER_GOLPO_CONFIG;
  if (!cfg) return;

  // Hydrate hero & finale text
  document.title = cfg.meta.title;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === "string") el.textContent = text;
  };

  setText("hero-kicker", cfg.meta.kicker);
  setText("hero-heading", cfg.meta.heading);
  setText("recipient-inline", cfg.meta.recipientName);
  setText("sender-inline", cfg.meta.senderName);
  setText("question-title", cfg.question.title);
  setText("question-subtitle", cfg.question.subtitle);
  setText("finale-letter-preview", cfg.finale.preview);
  setText("finale-note-text", cfg.finale.note.replace(/\\n/g, "\n"));
  setText("finale-signoff", cfg.finale.signoff);

  const finaleImg = document.getElementById("finale-image");
  if (finaleImg && cfg.finale.image) finaleImg.src = cfg.finale.image;

  // Typing effect
  const typingEl = document.getElementById("typing-message");
  let typingStarted = false;
  function startTyping() {
    if (typingStarted || !typingEl) return;
    typingStarted = true;
    const text = cfg.meta.welcomeMessage;
    let i = 0;
    const interval = setInterval(() => {
      typingEl.textContent = text.slice(0, i + 1);
      i += 1;
      if (i >= text.length) clearInterval(interval);
    }, 32);
  }

  // Poems carousel
  let poemIdx = 0;
  function renderPoem() {
    const list = cfg.poems || [];
    if (!list.length) return;
    const p = list[poemIdx];
    setText("poem-tag", p.tag);
    setText("poem-counter", `${poemIdx + 1} / ${list.length}`);
    setText("poem-bn", p.bn);
    setText("poem-en", p.en);
    setText("poem-source", `— ${p.source}`);
  }
  document.getElementById("prev-poem-btn")?.addEventListener("click", () => {
    poemIdx = (poemIdx - 1 + cfg.poems.length) % cfg.poems.length;
    renderPoem();
  });
  document.getElementById("next-poem-btn")?.addEventListener("click", () => {
    poemIdx = (poemIdx + 1) % cfg.poems.length;
    renderPoem();
  });
  renderPoem();

  // Timeline
  const timelineContainer = document.getElementById("timeline-container");
  if (timelineContainer) {
    timelineContainer.innerHTML = (cfg.memories || [])
      .map((m, i) => {
        const isLeft = i % 2 === 0;
        return `
        <article class="reveal-card relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-10 items-center">
          <div class="${isLeft ? "md:pr-8 md:text-right" : "md:order-2 md:pl-8"}">
            <div class="glass-card rounded-3xl p-6 shadow-sm border border-ink/10">
              <span class="text-xs font-semibold uppercase tracking-wider text-terracotta">${m.date}</span>
              <h3 class="font-display text-2xl font-semibold text-ink mt-1">${m.title}</h3>
              <p class="text-sm text-ink/75 mt-2 leading-relaxed">${m.description}</p>
            </div>
          </div>
          <div class="${isLeft ? "md:order-2 md:pl-8 mt-4 md:mt-0" : "md:pr-8 mt-4 md:mt-0"}">
            <div class="rounded-3xl overflow-hidden aspect-[16/10] shadow-sm border border-ink/10">
              <img src="${m.image}" alt="${m.title}" loading="lazy" class="w-full h-full object-cover" />
            </div>
          </div>
          <span class="hidden md:flex w-4 h-4 rounded-full bg-terracotta ring-4 ring-cream absolute left-1/2 -translate-x-1/2"></span>
        </article>`;
      })
      .join("");
  }

  // Intersection Observer for reveal & nav active state
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal-card").forEach((el) => observer.observe(el));

  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === id));
      });
    },
    { threshold: 0.45 }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // Opening screen
  const openingScreen = document.getElementById("opening-screen");
  const envelopeBtn = document.getElementById("envelope-btn");
  const openBtn = document.getElementById("open-surprise-btn");
  const mainNav = document.getElementById("main-nav");

  function openExperience() {
    envelopeBtn?.classList.add("open");
    setTimeout(() => {
      openingScreen?.classList.add("opacity-0");
      setTimeout(() => {
        openingScreen?.classList.add("hidden");
        mainNav?.classList.remove("hidden");
        requestAnimationFrame(() => mainNav?.classList.remove("opacity-0"));
        window.AmaderAudio?.revealPlayer();
        startTyping();
      }, 650);
    }, 550);
  }

  envelopeBtn?.addEventListener("click", openExperience);
  openBtn?.addEventListener("click", openExperience);

  // Mobile drawer
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  mobileBtn?.addEventListener("click", () => {
    const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
    mobileBtn.setAttribute("aria-expanded", String(!expanded));
    mobileDrawer?.classList.toggle("hidden");
  });

  // Question buttons
  const responseBox = document.getElementById("question-response");
  document.getElementById("btn-yes")?.addEventListener("click", () => {
    if (!responseBox) return;
    responseBox.textContent = cfg.question.yesReply;
    responseBox.classList.remove("hidden");
  });
  document.getElementById("btn-maybe")?.addEventListener("click", () => {
    if (!responseBox) return;
    responseBox.textContent = cfg.question.maybeReply;
    responseBox.classList.remove("hidden");
  });

  // Finale reveal & replay
  document.getElementById("read-last-note-btn")?.addEventListener("click", () => {
    document.getElementById("finale-hidden-note")?.classList.remove("hidden");
  });

  document.getElementById("replay-btn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    openingScreen?.classList.remove("hidden");
    requestAnimationFrame(() => openingScreen?.classList.remove("opacity-0"));
    envelopeBtn?.classList.remove("open");
  });

  // Lightweight ambient particles & stars
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ambientLayer = document.getElementById("ambient-layer");
  if (!prefersReduced && ambientLayer) {
    setInterval(() => {
      if (ambientLayer.childElementCount > 14) return;
      const dot = document.createElement("span");
      dot.className = "floating-spark";
      const size = 4 + Math.random() * 6;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.background = Math.random() > 0.5 ? "rgba(110, 139, 116, 0.45)" : "rgba(196, 109, 94, 0.35)";
      dot.style.animationDuration = `${9 + Math.random() * 7}s`;
      ambientLayer.appendChild(dot);
      setTimeout(() => dot.remove(), 16000);
    }, 1500);
  }

  const starsLayer = document.getElementById("stars-layer");
  if (starsLayer) {
    for (let i = 0; i < 45; i += 1) {
      const star = document.createElement("span");
      const s = 1.5 + Math.random() * 2.5;
      star.style.cssText = `position:absolute;width:${s}px;height:${s}px;border-radius:9999px;background:#E3C27D;opacity:${0.25 + Math.random() * 0.7};top:${Math.random() * 100}%;left:${Math.random() * 100}%;`;
      starsLayer.appendChild(star);
    }
  }

  window.lucide?.createIcons();
})();
document.querySelectorAll("#poem-dots .poem-dot").forEach((dot, idx) => {
  dot.classList.toggle("active", idx === poemIdx);
});