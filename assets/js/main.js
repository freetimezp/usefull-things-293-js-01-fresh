/* =======================
   GSAP GLOBAL
======================= */
gsap.defaults({ ease: "expo.out" });

/* =======================
   HERO BASE SETUP
======================= */
const hero = document.querySelector(".home__container");
const parallaxItems = document.querySelectorAll("[data-depth]");

gsap.set(hero, {
    rotateX: 0,
    rotateY: 0,
    transformPerspective: 1200,
    transformStyle: "preserve-3d",
});

/* DEPTH (GSAP ONLY) */
gsap.set(".home__liquid", { z: -120, opacity: 0, y: 200 });
gsap.set(".home__juice", { z: 160, rotationZ: 15 });
gsap.set(".home__apple1", { z: 80 });
gsap.set(".home__apple2", { z: 40 });
gsap.set(".home__leaf", { z: 60 });

/* =======================
   INTRO TIMELINE
======================= */
const tl = gsap.timeline();

tl.from(".home__title", { y: 40, opacity: 0, duration: 1 })
    .from(".home__description", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
    .to(".home__button", { y: 0, opacity: 1, duration: 0.6 }, "-=0.5")
    .to(".home__liquid", { y: 0, opacity: 1, duration: 1 }, "-=0.3")
    .from(".home__juice-animate", { y: -400, opacity: 0, duration: 1 }, "-=0.6")
    .to(
        ".home__apple1, .home__apple2",
        {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.2,
            duration: 0.8,
        },
        "-=0.6"
    )
    .from(
        ".home__leaf",
        {
            y: -300,
            opacity: 0,
            stagger: 0.1,
            duration: 1,
        },
        "-=0.8"
    );

/* =======================
   FLOATING JUICE
======================= */
gsap.to(".home__juice", {
    scale: 1.05,
    repeat: -1,
    yoyo: true,
    duration: 2,
    ease: "sine.inOut",
});

/* =======================
   PARALLAX (RAF SAFE)
======================= */
let mx = 0,
    my = 0;

window.addEventListener("mousemove", (e) => {
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
});

gsap.ticker.add(() => {
    gsap.to(hero, {
        rotateY: mx * 14,
        rotateX: -my * 14,
        duration: 0.6,
        overwrite: true,
    });

    parallaxItems.forEach((el) => {
        const d = +el.dataset.depth;
        gsap.to(el, {
            x: mx * 50 * d,
            y: my * 50 * d,
            duration: 0.6,
            overwrite: true,
        });
    });
});
