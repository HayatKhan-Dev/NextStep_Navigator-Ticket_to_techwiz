let heroCtx = null;

function heroAnimations() {
  const hero = document.querySelector("#home");
  if (!hero) return;

  if (heroCtx) heroCtx.revert();

  heroCtx = gsap.context(() => {
    // ELEMENT REFERENCES

    const intro = hero.querySelector(".hero-intro");
    const eyebrow = hero.querySelector(".hero-eyebrow");
    const titleLines = hero.querySelectorAll(".hero-title-line");
    const description = hero.querySelector(".hero-description");
    const actions = hero.querySelector(".hero-actions");
    const pathSystem = hero.querySelector(".hero-path-system");
    const pathStatus = hero.querySelector(".path-status");
    const pathProgress = hero.querySelector(".path-progress");
    const centerNode = hero.querySelector(".path-center-node");
    const destinations = hero.querySelectorAll(".path-destination");
    const paths = hero.querySelectorAll(".future-path");
    const grid = hero.querySelector(".hero-grid");
    const orbOne = hero.querySelector(".hero-orb-one");
    const orbTwo = hero.querySelector(".hero-orb-two");

    // INITIAL STATES
    gsap.set(
      [
        eyebrow,
        description,
        actions,
        pathStatus,
        pathProgress,
      ],
      { autoAlpha: 0, y: 30 },
    );

    gsap.set(titleLines, {
      autoAlpha: 0,
      yPercent: 100,
      rotateX: -35,
      transformOrigin: "0% 100%",
    });

    gsap.set(pathSystem, {
      autoAlpha: 0,
      scale: 0.92,
      x: 60,
      transformOrigin: "center center",
    });

    gsap.set(centerNode, { autoAlpha: 0, scale: 0.2, rotate: -45 });
    gsap.set(destinations, { autoAlpha: 0, scale: 0.6, y: 20 });
    gsap.set([grid, orbOne, orbTwo], { autoAlpha: 0 });

    // PREPARE SVG PATH DRAWING

    paths.forEach((path) => {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
    });

    // HERO MASTER TIMELINE

    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    // BACKGROUND BOOT
    heroTimeline
      .to([orbOne, orbTwo], { autoAlpha: 1, duration: 1.2, ease: "power2.out" })
      .to(grid, { autoAlpha: 0.55, duration: 1.4 }, "<0.2");

    // HERO INTRO
    heroTimeline
      .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.7 }, "<0.2")
      .to(
        titleLines,
        { autoAlpha: 1, yPercent: 0, rotateX: 0, duration: 1, stagger: 0.12 },
        "<0.15",
      )
      .to(description, { autoAlpha: 1, y: 0, duration: 0.7 }, "<0.25")
      .to(actions, { autoAlpha: 1, y: 0, duration: 0.7 }, "<0.15");

    // PATH SYSTEM ENTERS
    heroTimeline.to(
      pathSystem,
      { autoAlpha: 1, scale: 1, x: 0, duration: 1.2, ease: "power4.out" },
      "<0.8",
    );

    // PATH STATUS
    heroTimeline.to(pathStatus, { autoAlpha: 1, y: 0, duration: 0.6 }, "<0.4");

    // CENTER NODE APPEARS
    heroTimeline.to(
      centerNode,
      {
        autoAlpha: 1,
        scale: 1,
        rotate: 0,
        duration: 0.9,
        ease: "back.out(1.7)",
      },
      "<0.15",
    );

    // DRAW THE FUTURE PATHS
    heroTimeline.to(
      paths,
      {
        strokeDashoffset: 0,
        duration: 1.5,
        stagger: 0.18,
        ease: "power2.inOut",
      },
      "<0.1",
    );

    // DESTINATIONS DISCOVERED
    heroTimeline.to(
      destinations,
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "back.out(1.4)",
      },
      "<0.25",
    );

    // PROGRESS + JOURNEY CTA
    heroTimeline.to(pathProgress, { autoAlpha: 1, y: 0, duration: 0.7 }, "<0.3")

    // AMBIENT BACKGROUND MOVEMENT

    gsap.to(orbOne, {
      x: 80,
      y: 40,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(orbTwo, {
      x: -60,
      y: -50,
      duration: 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, hero);
}

// CAREER BANK ANIMATIONS
// Called from renderPage() every time Career
// Bank renders.

let careerBankCtx = null;

function careerBankAnimation() {
  const section = document.querySelector("#career-bank");
  if (!section) return;

  if (careerBankCtx) careerBankCtx.revert();

  careerBankCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    //  BACKGROUND OUTLINE TEXT

    tl.from(".career-outline-text", { xPercent: 30, opacity: 0, duration: 1 });

    // SECTION HEADING

    tl.from(
      ".career-heading .section-eyebrow",
      { y: 30, opacity: 0, duration: 0.7 },
      "-=0.7",
    )
      .from(
        ".career-heading .section-title",
        { y: 70, opacity: 0, duration: 1, ease: "power4.out" },
        "-=0.4",
      )
      .from(
        ".career-heading .section-description",
        { y: 30, opacity: 0, duration: 0.8 },
        "-=0.6",
      );

    // CAREER PROCESS — 3 STEPS

    const processSteps = gsap.utils.toArray(".career-step");

    processSteps.forEach((step, index) => {
      const number = step.querySelector(".career-step-number");
      const content = step.querySelector(".career-step-content");
      const direction = index % 2 === 0 ? -70 : 70;

      tl.from(
        number,
        { scale: 0, rotate: -90, duration: 0.7, ease: "back.out(2)" },
        index === 0 ? "-=0.3" : "-=0.5",
      ).from(
        content,
        { x: direction, y: 25, opacity: 0, duration: 0.8, ease: "power4.out" },
        "-=0.35",
      );
    });

    // CAREER EXPLORER

    tl.from(
      ".career-explorer",
      { y: 80, opacity: 0, scale: 0.97, duration: 1.2, ease: "power4.out" },
      "-=0.3",
    );

    // EXPLORER HEADER
    tl.from(".explorer-kicker", { x: -30, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(
        ".explorer-title",
        { y: 40, opacity: 0, duration: 0.9, ease: "power4.out" },
        "-=0.25",
      )
      .from(".explorer-status", { x: 30, opacity: 0, duration: 0.7 }, "-=0.7");

    // CAREER FIELD BUTTONS
    tl.from(
      ".career-field",
      {
        y: 50,
        opacity: 0,
        scale: 0.96,
        duration: 0.75,
        stagger: { amount: 0.8, from: "start" },
        ease: "power4.out",
      },
      "-=0.4",
    );

    //  CAREER PREVIEW

    tl.from(
      ".career-preview",
      { y: 80, opacity: 0, scale: 0.97, duration: 1, ease: "power4.out" },
      "-=0.3",
    )
      .from(".preview-top", { y: 25, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(
        ".preview-icon",
        { scale: 0, rotate: -90, duration: 0.8, ease: "back.out(1.8)" },
        "-=0.4",
      )
      .from(".preview-content", { x: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(
        ".preview-stat",
        { y: 30, opacity: 0, duration: 0.6, stagger: 0.15 },
        "-=0.4",
      );
  }, section);
}

// =====================================================
// FIELD DETAIL ANIMATION
// =====================================================
let fieldDetailCtx = null;

function fieldDetailAnimation() {
  const root = document.querySelector("#field-detail");
  if (!root) return;

  if (fieldDetailCtx) fieldDetailCtx.revert();

  fieldDetailCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".field-detail-outline", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".field-back-button", { y: -20, opacity: 0, duration: 0.5 }, "-=0.7")
      .from(".field-detail-header .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".field-detail-icon", { scale: 0, rotate: -45, duration: 0.7, ease: "back.out(1.8)" }, "-=0.3")
      .from(".field-detail-header .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".field-detail-tagline", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".field-detail-header .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
      .from(".field-focus", { y: 40, opacity: 0, scale: 0.98, duration: 0.8 }, "-=0.2")
      .from(".field-focus-item", { y: 20, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.4")
      .from(".field-pathways-header", { y: 20, opacity: 0, duration: 0.6 }, "-=0.2")
      .from(".field-pathway-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2")
      .from(".field-detail-cta", { y: 40, opacity: 0, scale: 0.98, duration: 0.8 }, "-=0.2");
  }, root);
}

// =====================================================
// CAREER DETAIL ANIMATION
// (page not built yet — safe no-op stub, prevents crash)
// =====================================================
let careerDetailCtx = null;

function careerDetailAnimation() {
  const root = document.querySelector("#career-detail");
  if (!root) return; // no markup exists yet — nothing to animate

  if (careerDetailCtx) careerDetailCtx.revert();
  // TODO: fill in once getCareerDetailHTML()/careerDetailFunctionality() exist
}

// =====================================================
// INTEREST QUIZ ANIMATION
// =====================================================
let interestQuizCtx = null;

function interestQuizAnimation() {
  const root = document.querySelector("#interest-quiz");
  if (!root) return;

  if (interestQuizCtx) interestQuizCtx.revert();

  interestQuizCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".quiz-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".quiz-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".quiz-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".quiz-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".interest-quiz-container", { y: 50, opacity: 0, scale: 0.97, duration: 0.9 }, "-=0.3")
      .from(".quiz-top", { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
      .from(".quiz-progress", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.6 }, "-=0.3")
      .from("#quiz-content", { y: 20, opacity: 0, duration: 0.6 }, "-=0.2");
  }, root);
}

// =====================================================
// MULTIMEDIA ANIMATION
// =====================================================
let multimediaCtx = null;

function multimediaAnimation() {
  const root = document.querySelector("#multimedia");
  if (!root) return;

  if (multimediaCtx) multimediaCtx.revert();

  multimediaCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".multimedia-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".multimedia-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".multimedia-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".multimedia-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".media-filter", { y: 20, opacity: 0, duration: 0.4, stagger: 0.06 }, "-=0.3")
      .from(".multimedia-search", { opacity: 0, x: 20, duration: 0.5 }, "-=0.3")
      .from(".multimedia-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2");
  }, root);

  setupModalRevealObserver("#media-modal", ".media-modal-panel");
}

// =====================================================
// SUCCESS STORIES ANIMATION
// =====================================================
let successStoriesCtx = null;

function successStoriesAnimation() {
  const root = document.querySelector("#success-stories");
  if (!root) return;

  if (successStoriesCtx) successStoriesCtx.revert();

  successStoriesCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".stories-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".stories-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".stories-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".stories-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".story-filter", { y: 20, opacity: 0, duration: 0.4, stagger: 0.05 }, "-=0.3")
      .from(".story-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2");
  }, root);

  setupModalRevealObserver("#story-modal", ".story-modal-panel");
}

// =====================================================
// RESOURCE LIBRARY ANIMATION
// =====================================================
let resourceLibraryCtx = null;

function resourceLibraryAnimation() {
  const root = document.querySelector("#resource-library");
  if (!root) return;

  if (resourceLibraryCtx) resourceLibraryCtx.revert();

  resourceLibraryCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".resource-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".resource-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".resource-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".resource-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".resource-search", { opacity: 0, x: -20, duration: 0.5 }, "-=0.3")
      .from(".resource-filter", { y: 20, opacity: 0, duration: 0.4, stagger: 0.05 }, "-=0.3")
      .from(".resource-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2");
  }, root);
}

// =====================================================
// ADMISSION & COACHING ANIMATION
// =====================================================
let admissionCoachingCtx = null;

function admissionCoachingAnimation() {
  const root = document.querySelector("#admission-coaching");
  if (!root) return;

  if (admissionCoachingCtx) admissionCoachingCtx.revert();

  admissionCoachingCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".admission-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".admission-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".admission-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".admission-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".admission-guidance .admission-section-heading", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3")
      .from(".admission-guidance-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2")
      .from(".coaching-section .admission-section-heading", { y: 20, opacity: 0, duration: 0.6 }, "-=0.2")
      .from(".coaching-advisor-card", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.5, from: "start" },
      }, "-=0.2")
      .from(".coaching-request", { y: 50, opacity: 0, scale: 0.98, duration: 0.8 }, "-=0.2")
      .from(".coaching-request .form-field", { y: 20, opacity: 0, duration: 0.4, stagger: 0.06 }, "-=0.4");
  }, root);
}

// =====================================================
// BOOKMARKS ANIMATION
// =====================================================
let bookmarksCtx = null;

function bookmarksAnimation() {
  const root = document.querySelector("#bookmarks");
  if (!root) return;

  if (bookmarksCtx) bookmarksCtx.revert();

  bookmarksCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".bookmarks-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".bookmarks-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".bookmarks-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".bookmarks-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5");

    const cards = root.querySelectorAll(".bookmark-card");
    if (cards.length) {
      tl.from(cards, {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.6, from: "start" },
      }, "-=0.2");
    } else {
      tl.from(".bookmarks-empty", { y: 30, opacity: 0, scale: 0.98, duration: 0.7 }, "-=0.2");
    }
  }, root);
}

// =====================================================
// FEEDBACK ANIMATION
// =====================================================
let feedbackCtx = null;

function feedbackAnimation() {
  const root = document.querySelector("#feedback");
  if (!root) return;

  if (feedbackCtx) feedbackCtx.revert();

  feedbackCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".feedback-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".feedback-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".feedback-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".feedback-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".feedback-panel", { y: 50, opacity: 0, scale: 0.98, duration: 0.8 }, "-=0.3")
      .from(".feedback-form .form-field", { y: 20, opacity: 0, duration: 0.4, stagger: 0.06 }, "-=0.4")
      .from(".feedback-star", { scale: 0, opacity: 0, duration: 0.35, stagger: 0.05, ease: "back.out(2)" }, "-=0.3");
  }, root);
}

// =====================================================
// CONTACT US ANIMATION
// =====================================================
let contactCtx = null;

function contactAnimation() {
  const root = document.querySelector("#contact");
  if (!root) return;

  if (contactCtx) contactCtx.revert();

  contactCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".contact-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".contact-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".contact-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".contact-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".contact-info", { x: -40, opacity: 0, duration: 0.8 }, "-=0.3")
      .from(".contact-points > div", { y: 15, opacity: 0, duration: 0.4, stagger: 0.08 }, "-=0.5")
      .from(".contact-panel", { x: 40, opacity: 0, duration: 0.8 }, "-=0.6");
  }, root);
}

// =====================================================
// ABOUT US ANIMATION
// =====================================================
let aboutCtx = null;

function aboutAnimation() {
  const root = document.querySelector("#about");
  if (!root) return;

  if (aboutCtx) aboutCtx.revert();

  aboutCtx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(".about-outline-text", { xPercent: 20, opacity: 0, duration: 1 })
      .from(".about-heading .section-eyebrow", { y: 20, opacity: 0, duration: 0.6 }, "-=0.7")
      .from(".about-heading .section-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.5")
      .from(".about-heading .section-description", { y: 20, opacity: 0, duration: 0.6 }, "-=0.5")
      .from(".about-story", { y: 50, opacity: 0, scale: 0.98, duration: 0.8 }, "-=0.3")
      .from(".about-value", {
        y: 40, opacity: 0, scale: 0.97, duration: 0.6,
        stagger: { amount: 0.5, from: "start" },
      }, "-=0.2")
      .from(".about-cta", { y: 40, opacity: 0, scale: 0.98, duration: 0.7 }, "-=0.2");
  }, root);
}

// =====================================================
// SHARED MODAL REVEAL HELPER
// Watches a modal's "active" class toggle (set by your
// existing open/close functions) and layers a GSAP
// fade/scale on top — does not touch modal open/close logic.
// =====================================================
const modalObservers = new WeakMap();

function setupModalRevealObserver(modalSelector, panelSelector) {
  const modal = document.querySelector(modalSelector);
  if (!modal) return;

  if (modalObservers.has(modal)) modalObservers.get(modal).disconnect();

  const panel = modal.querySelector(panelSelector);
  if (!panel) return;

  const observer = new MutationObserver(() => {
    const isActive = modal.classList.contains("active");

    if (isActive) {
      gsap.fromTo(
        panel,
        { autoAlpha: 0, y: 20, scale: 0.96 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" },
      );
    } else {
      gsap.to(panel, { autoAlpha: 0, y: 20, scale: 0.96, duration: 0.3, ease: "power2.in" });
    }
  });

  observer.observe(modal, { attributes: true, attributeFilter: ["class"] });
  modalObservers.set(modal, observer);
}
