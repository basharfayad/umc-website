// SCROLL REVEAL ANIMATION

const umcRevealElements = document.querySelectorAll(
    ".about-intro, .about-content-grid, .about-principle, .home-products-heading, .home-product-card, .manufacturing-header, .manufacturing-layout, .contact-content"
);

if ("IntersectionObserver" in window) {
    const umcRevealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    umcRevealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08
        }
    );

    umcRevealElements.forEach(element => {
        element.classList.add("reveal");
        umcRevealObserver.observe(element);
    });
}
// =====================================
// UMC - MOBILE MENU
// =====================================

const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileNavigation = document.getElementById("mobile-navigation");

if (mobileMenuToggle && mobileNavigation) {

    function closeMobileMenu() {
        mobileMenuToggle.classList.remove("active");
        mobileNavigation.classList.remove("open");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
    }

    mobileMenuToggle.addEventListener("click", () => {
        const isOpen = mobileNavigation.classList.toggle("open");

        mobileMenuToggle.classList.toggle("active", isOpen);
        mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mobileNavigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", event => {
        if (!event.target.closest(".navbar")) {
            closeMobileMenu();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}
/* =================================
   UMC - PREMIUM SCROLL REVEAL
================================= */

function initializeScrollReveal() {

    if (!("IntersectionObserver" in window)) return;

   const revealElements = document.querySelectorAll(`
    .home-products-heading,
    .home-about,
    .home-manufacturing,
    .home-certifications,
    .home-contact,
    .footer
`);

    const revealObserver = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("umc-visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.01
        }
    );

    revealElements.forEach(element => {

        element.classList.add("umc-reveal");

        revealObserver.observe(element);

    });

}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeScrollReveal
    );
} else {
    initializeScrollReveal();
}
/* =================================
   UMC - ACTIVE NAVIGATION INDICATOR
================================= */

function initializeActiveNavigation() {

    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

    const sections = [
        document.querySelector(".home-hero"),
        document.getElementById("about"),
        document.getElementById("products"),
        document.getElementById("manufacturing"),
        document.getElementById("certifications"),
        document.getElementById("contact")
    ];

    function updateActiveNavigation() {

        const navbar = document.querySelector(".navbar");

        const offset = (navbar ? navbar.offsetHeight : 80) + 60;

        let currentSection = "home";
        let closestTop = -Infinity;

        sections.forEach(section => {

            if (!section) return;

            const top = section.getBoundingClientRect().top;

            if (top <= offset && top > closestTop) {

                closestTop = top;
                currentSection = section.id || "home";

            }

        });

        if (
            window.scrollY > 0 &&
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 10
        ) {
            currentSection = "contact";
        }

        navigationLinks.forEach(link => {

            const isActive =
                link.dataset.i18n === currentSection;

            link.classList.toggle("umc-nav-active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    let ticking = false;

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();
                ticking = false;

            });

            ticking = true;

        }

    }, { passive: true });

    window.addEventListener("resize", updateActiveNavigation);

    updateActiveNavigation();

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeActiveNavigation
    );

} else {

    initializeActiveNavigation();

}
/* =================================
   UMC - GOOGLE MAPS LANGUAGE SYNC
================================= */

function initializeMapLanguage() {

    const map = document.querySelector(".location-map iframe");

    if (!map) return;

    const originalMapSrc = map.getAttribute("src");

    function updateMapLanguage() {

        const language =
            document.documentElement.lang === "ar"
                ? "ar"
                : "en";

        const mapSrc = originalMapSrc
            .replace(/!1s(?:ar|en)(?=!|$)/g, `!1s${language}`)
            .replace(/!2s(?:sa|us)(?=!|$)/g, "!2ssa");

        if (map.getAttribute("src") !== mapSrc) {
            map.setAttribute("src", mapSrc);
        }

        map.title = language === "ar"
            ? "موقع مصنع المتحدة للقطن الطبي"
            : "United Medical Cotton Factory Location";

    }

    const languageObserver = new MutationObserver(
        updateMapLanguage
    );

    languageObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "dir"]
    });

    updateMapLanguage();

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeMapLanguage
    );

} else {

    initializeMapLanguage();

}