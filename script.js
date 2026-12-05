
document.addEventListener("DOMContentLoaded", () => {

    // PAGE LOADER
    const loader = document.getElementById("loader");

    const hideLoader = () => {
        if (loader) loader.classList.add("hidden");
    };

    window.addEventListener("load", hideLoader);
    setTimeout(hideLoader, 2500);


    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("open");
            navigation.classList.toggle("open");
        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("open");
                navigation.classList.remove("open");
            });
        });
    }


    // NAVBAR SCROLL EFFECT
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
        if (navbar) {
            navbar.classList.toggle("scrolled", window.scrollY > 40);
        }
    }, { passive: true });


    // ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    const activeSectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => activeSectionObserver.observe(section));


    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => revealObserver.observe(element));


    // FLOATING PARTICLES
    const particleContainer = document.getElementById("particles");

    if (particleContainer) {
        for (let i = 0; i < 45; i++) {
            const particle = document.createElement("span");
            particle.className = "particle";

            particle.style.left = Math.random() * 100 + "%";
            particle.style.top = Math.random() * 100 + "%";
            particle.style.setProperty(
                "--duration",
                (5 + Math.random() * 9) + "s"
            );
            particle.style.animationDelay = (-Math.random() * 10) + "s";
            particle.style.opacity = 0.2 + Math.random() * 0.7;

            particleContainer.appendChild(particle);
        }
    }


    // INTERACTIVE MOUSE LIGHT
    const mouseLight = document.querySelector(".mouse-light");

    if (mouseLight && window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener("mousemove", event => {
            mouseLight.style.left = event.clientX + "px";
            mouseLight.style.top = event.clientY + "px";
        }, { passive: true });
    }


    // SUBTLE HERO PARALLAX
    const hero = document.querySelector(".hero");
    const heroBackground = document.querySelector(".hero-background");

    if (hero && heroBackground && window.matchMedia("(pointer: fine)").matches) {
        hero.addEventListener("mousemove", event => {
            const rect = hero.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            heroBackground.style.transform =
                `translate(${x * -10}px, ${y * -10}px)`;
        });

        hero.addEventListener("mouseleave", () => {
            heroBackground.style.transform = "translate(0, 0)";
        });
    }


    // SMOOTH INTERNAL NAVIGATION
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // IMAGE FALLBACK
    // If an external image fails, hide the broken image icon and retain
    // the styled image container.
    document.querySelectorAll("img").forEach(img => {
        img.addEventListener("error", () => {
            img.classList.add("image-unavailable");
        });
    });


    // CURRENT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
