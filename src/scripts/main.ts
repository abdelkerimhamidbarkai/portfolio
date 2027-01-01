import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** État de défilement partagé (sans toucher au DOM) pour suspendre les animations coûteuses. */
let userScrolling = false;
let scrollIdleTimer = 0;

function initScrollState(): void {
  window.addEventListener(
    "scroll",
    () => {
      userScrolling = true;
      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(() => {
        userScrolling = false;
      }, 160);
    },
    { passive: true },
  );
}

/* --------------------------------------------------------------------------
   Thème clair / sombre
   -------------------------------------------------------------------------- */
function initTheme(): void {
  const root = document.documentElement;
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]");

  const sync = () => {
    const isDark = root.classList.contains("dark");
    buttons.forEach((btn) => {
      btn.setAttribute("aria-label", (isDark ? btn.dataset.labelLight : btn.dataset.labelDark) ?? "");
      btn.setAttribute("title", (isDark ? btn.dataset.labelLight : btn.dataset.labelDark) ?? "");
      btn.setAttribute("aria-pressed", String(isDark));
    });
  };

  buttons.forEach((btn) => {
    // On évite d'empiler les écouteurs si initTheme est rappelé
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", () => {
      const isDark = root.classList.toggle("dark");
      root.classList.toggle("light", !isDark);
      try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
      } catch {
        /* stockage indisponible */
      }
      sync();
    });
  });

  sync();
}

/* --------------------------------------------------------------------------
   Header : menu mobile + état au scroll
   -------------------------------------------------------------------------- */
function initHeader(): void {
  const header = document.querySelector<HTMLElement>(".site-header");
  const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const menu = document.getElementById("mobile-menu");

  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    if (header.dataset.bound !== "true") {
      header.dataset.bound = "true";
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  if (toggle && menu) {
    const setOpen = (open: boolean) => {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("hidden", !open);
      toggle.classList.toggle("is-open", open);
      const label = open ? toggle.dataset.labelClose : toggle.dataset.labelOpen;
      if (label) toggle.setAttribute("aria-label", label);
    };

    if (toggle.dataset.bound !== "true") {
      toggle.dataset.bound = "true";
      toggle.addEventListener("click", () => {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });
      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") setOpen(false);
      });
    }
    setOpen(false);
  }
}

/* --------------------------------------------------------------------------
   Révélation au scroll
   -------------------------------------------------------------------------- */
function initReveal(): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (elements.length === 0) return;

  if (
    prefersReducedMotion() ||
    !("IntersectionObserver" in window) ||
    window.matchMedia("(max-width: 767px)").matches
  ) {
    elements.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Machine à écrire (rôles dans le hero)
   -------------------------------------------------------------------------- */
function initTypewriter(): void {
  const el = document.querySelector<HTMLElement>("[data-typewriter-words]");
  if (!el) return;

  let words: string[] = [];
  try {
    words = JSON.parse(el.dataset.typewriterWords ?? "[]") as string[];
  } catch {
    words = [];
  }
  if (words.length === 0) return;

  if (prefersReducedMotion()) {
    el.textContent = words[0] ?? "";
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let timer = 0;
  let active = true;

  const tick = () => {
    if (!active) return;
    // Pas de mutation DOM pendant le défilement : on repousse le tick.
    if (userScrolling) {
      timer = window.setTimeout(tick, 150);
      return;
    }
    const word = words[wordIndex] ?? "";
    if (!deleting) {
      charIndex += 1;
      el.textContent = word.slice(0, charIndex);
      if (charIndex >= word.length) {
        deleting = true;
        timer = window.setTimeout(tick, 1900);
        return;
      }
      timer = window.setTimeout(tick, 55 + Math.random() * 40);
    } else {
      charIndex -= 1;
      el.textContent = word.slice(0, charIndex);
      if (charIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = window.setTimeout(tick, 320);
        return;
      }
      timer = window.setTimeout(tick, 28);
    }
  };

  const resume = (delay = 400) => {
    window.clearTimeout(timer);
    active = true;
    timer = window.setTimeout(tick, delay);
  };
  const stop = () => {
    active = false;
    window.clearTimeout(timer);
  };

  // La machine à écrire ne tourne que lorsque le hero est visible : pas de
  // mutations DOM en boucle pendant le défilement du reste de la page.
  const target = el.closest<HTMLElement>(".hero-section") ?? el;
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) resume();
        else stop();
      },
      { threshold: 0 },
    );
    observer.observe(target);
  } else {
    resume(500);
  }
}

/* --------------------------------------------------------------------------
   Vidéos : lecture au survol (cartes) et à l'apparition (boucles)
   -------------------------------------------------------------------------- */
function initHoverVideos(): void {
  const cards = document.querySelectorAll<HTMLElement>("[data-hover-video]");
  if (cards.length === 0) return;
  const reduced = prefersReducedMotion();

  cards.forEach((card) => {
    const video = card.querySelector<HTMLVideoElement>("video");
    if (!video || card.dataset.bound === "true") return;
    card.dataset.bound = "true";

    const play = () => {
      if (reduced) return;
      video.muted = true;
      const promise = video.play();
      if (promise && typeof promise.catch === "function") promise.catch(() => {});
    };
    const stop = () => {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        /* ignoré */
      }
    };

    card.addEventListener("pointerenter", play);
    card.addEventListener("pointerleave", stop);
    card.addEventListener("focusin", play);
    card.addEventListener("focusout", stop);
  });
}

function initAutoplayVideos(): void {
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-autoplay-inview]"));
  if (videos.length === 0) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    // En mouvement réduit, la vidéo est masquée par CSS et le poster prend le relais.
    return;
  }

  const inView = new Set<HTMLVideoElement>();
  let scrolling = false;
  let scrollTimer = 0;

  const play = (video: HTMLVideoElement) => {
    video.muted = true;
    const promise = video.play();
    if (promise && typeof promise.catch === "function") promise.catch(() => {});
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          inView.add(video);
          if (!scrolling) play(video);
        } else {
          inView.delete(video);
          video.pause();
        }
      });
    },
    { threshold: 0.25 },
  );

  videos.forEach((video) => observer.observe(video));

  // Pause des vidéos pendant le défilement : le décodage ne concurrence pas le scroll.
  window.addEventListener(
    "scroll",
    () => {
      if (!scrolling) {
        scrolling = true;
        inView.forEach((video) => video.pause());
      }
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        inView.forEach(play);
      }, 160);
    },
    { passive: true },
  );
}

/* --------------------------------------------------------------------------
   Formulaire de contact — Web3Forms
   -------------------------------------------------------------------------- */
function initContactForms(): void {
  document.querySelectorAll<HTMLFormElement>("form[data-contact-form]").forEach((form) => {
    if (form.dataset.bound === "true") return;
    form.dataset.bound = "true";

    const key = (form.dataset.accessKey ?? "").trim();
    const status = form.querySelector<HTMLElement>("[data-status]");
    const button = form.querySelector<HTMLButtonElement>("button[type='submit']");
    const buttonLabel = form.querySelector<HTMLElement>("[data-button-label]");

    const msgs = {
      sending: form.dataset.msgSending ?? "Sending…",
      success: form.dataset.msgSuccess ?? "Message sent!",
      error: form.dataset.msgError ?? "Something went wrong.",
      invalid: form.dataset.msgInvalid ?? "Please check the fields.",
      config: form.dataset.msgConfig ?? "Form not configured.",
    };
    const defaultButtonLabel = buttonLabel?.textContent ?? "";

    const show = (state: "success" | "error" | "info" | "loading", message: string) => {
      if (!status) return;
      status.dataset.state = state;
      status.dataset.visible = "true";
      status.textContent = message;
      status.setAttribute("role", state === "error" ? "alert" : "status");
    };

    // Clé absente → message documenté, aucun envoi
    if (!key && status) {
      status.dataset.state = "info";
      status.dataset.visible = "true";
      status.textContent = msgs.config;
    }

    const setLoading = (loading: boolean) => {
      if (button) button.disabled = loading;
      if (buttonLabel) buttonLabel.textContent = loading ? msgs.sending : defaultButtonLabel;
      form.setAttribute("aria-busy", String(loading));
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!key) {
        show("info", msgs.config);
        return;
      }

      if (!form.checkValidity()) {
        form.reportValidity();
        show("error", msgs.invalid);
        return;
      }

      const data = new FormData(form);
      const payload = {
        access_key: key,
        subject: String(data.get("subject") ?? "Nouveau message depuis le portfolio"),
        from_name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        message: String(data.get("message") ?? ""),
        botcheck: Boolean(data.get("botcheck")),
      };

      setLoading(true);
      show("loading", msgs.sending);

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const result = (await response.json()) as { success?: boolean; message?: string };
        if (response.ok && result.success) {
          form.reset();
          show("success", msgs.success);
        } else {
          show("error", msgs.error);
        }
      } catch {
        show("error", msgs.error);
      } finally {
        setLoading(false);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Animations GSAP (hero + parallaxe + ligne de temps)
   -------------------------------------------------------------------------- */
function initGsap(): void {
  if (prefersReducedMotion()) return;

  const heroItems = document.querySelectorAll<HTMLElement>("[data-hero-anim]");
  if (heroItems.length > 0) {
    gsap.from(heroItems, {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.09,
      delay: 0.1,
      clearProps: "transform,opacity",
    });
  }

  // ScrollTrigger (parallaxe + ligne de temps animée) réservé aux écrans larges :
  // sur téléphone, la ligne reste pleine et aucun calcul n'est fait au défilement.
  if (window.matchMedia("(max-width: 767px)").matches) return;

  if (document.querySelector("[data-parallax]")) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const strength = Number(el.dataset.parallax || 8);
      gsap.fromTo(
        el,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
  }

  const timeline = document.querySelector<HTMLElement>("[data-timeline]");
  const line = timeline?.querySelector<HTMLElement>("[data-timeline-line]");
  if (timeline && line) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: timeline,
          start: "top 70%",
          end: "bottom 70%",
          scrub: true,
        },
      },
    );
  }
}

/* --------------------------------------------------------------------------
   Animations CSS : pause hors écran et pendant le défilement
   -------------------------------------------------------------------------- */
function initPauseOffscreen(): void {
  const targets = Array.from(document.querySelectorAll<HTMLElement>(".orbit, .marquee-track"));
  if (targets.length === 0 || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-paused", !entry.isIntersecting);
      });
    },
    { rootMargin: "120px 0px" },
  );
  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Initialisation
   -------------------------------------------------------------------------- */
function initAll(): void {
  initTheme();
  initHeader();
  initReveal();
  initTypewriter();
  initHoverVideos();
  initAutoplayVideos();
  initContactForms();
  initPauseOffscreen();
  initScrollState();
  initGsap();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initAll);
} else {
  initAll();
}
