document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Page-load sequence (same as before) ---------- */
  // clearProps: "transform" hands control back to the CSS afterwards,
  // so the responsive media queries still work after the animation ends.
  const tl = gsap.timeline({ paused: true });

  gsap.from(".loader-count h2", {
    y: 100,
    opacity: 0,
    duration: 1.7,
    onComplete: () => {
      gsap.to(".loader-count h2", { opacity: 0, duration: 1.2, ease: "power3.out" });
      tl.play();
    },
  });

  tl.to(".loader", { yPercent: 100, duration: 2, ease: "expo.out" })
    .from(".hero-img", { scale: 1.5, duration: 2, ease: "expo.out", clearProps: "transform" }, "-=1.1")
    .from(".hero-img img", { x: 50, opacity: 0, duration: 2, ease: "expo.out", clearProps: "transform" }, "-=2.1")
    .from(".right", { opacity: 0, y: 30, duration: 2, ease: "expo.out", clearProps: "transform" }, "-=1.1")
    .from("#float-heading", { opacity: 0, y: 30, duration: 2, ease: "expo.out", clearProps: "transform" }, "-=1.1")
    .from("nav", { opacity: 0, x: 20, duration: 1, clearProps: "transform" }, "-=1.1")
    .from(".left h2", { y: 20, opacity: 0, duration: 1 }, "-=2.1")
    .from(".left p", { y: 20, opacity: 0, duration: 1 }, "-=2.1")
    .from(".left .btn", { y: 20, opacity: 0, duration: 1 }, "-=1.1");

  /* ---------- Scroll animations ---------- */
  const mm = gsap.matchMedia();

  // Desktop / laptop: the original scrubbed effects
  mm.add("(min-width: 901px)", () => {
    const scrub = { start: "top 20%", end: "top 10%", scrub: 3 };

    gsap.from(".about-img img", {
      x: -100, opacity: 0, duration: 1.2, delay: 1,
      scrollTrigger: { trigger: ".about-img img", ...scrub },
    });
    gsap.from("#about .about-para", {
      x: 100, opacity: 0, duration: 1.2, delay: 1,
      scrollTrigger: { trigger: "#about .about-para", ...scrub },
    });
    gsap.from(".skill-box", {
      x: 100, opacity: 0, duration: 1.2, stagger: 1,
      scrollTrigger: { trigger: ".skill-box", ...scrub },
    });
    gsap.from("#skills .skill-heading h3", {
      x: -100, opacity: 0, duration: 1.2, delay: 1, stagger: 1,
      scrollTrigger: { trigger: "#skills .skill-heading h3", ...scrub },
    });
    gsap.from(".project-card", {
      x: -100, opacity: 0, duration: 1.2, stagger: 1,
      scrollTrigger: { trigger: ".project-card", start: "top top" },
    });
  });

  // Tablet / phone: elements are stacked, so each one animates in
  // as it scrolls into view (the old "top 20%" triggers would leave
  // lower items invisible until you scrolled far past them).
  mm.add("(max-width: 900px)", () => {
    const reveal = (targets, vars = {}) => {
      gsap.utils.toArray(targets).forEach((el) => {
        gsap.from(el, {
          y: 40, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          ...vars,
        });
      });
    };

    reveal(".about-img");
    reveal("#about .about-para");
    reveal("#skills .skill-heading h3");
    reveal(".skill-box");
    reveal(".project-card");
  });

  // Images change the page height when they finish loading
  window.addEventListener("load", () => ScrollTrigger.refresh());
});
