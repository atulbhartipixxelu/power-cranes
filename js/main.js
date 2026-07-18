/* =========================================================
   POWER CRANES  -  Main JS
   Menu toggle  |  Header scroll  |  Scroll reveal  |  Back to top
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Mobile menu toggle ---------- */
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");

    function setMenuOpen(isOpen) {
        if (!nav || !menuToggle) return;
        nav.classList.toggle("open", isOpen);
        menuToggle.classList.toggle("open", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    }

    if (menuToggle && nav) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-controls", "nav");

        menuToggle.addEventListener("click", function () {
            setMenuOpen(!nav.classList.contains("open"));
        });

        /* Close menu when a link is clicked */
        document.querySelectorAll(".nav__link, .nav__cta").forEach(function (link) {
            link.addEventListener("click", function () {
                setMenuOpen(false);
            });
        });

        /* Close on backdrop click */
        document.addEventListener("click", function (e) {
            if (!document.body.classList.contains("menu-open")) return;
            if (nav.contains(e.target) || menuToggle.contains(e.target)) return;
            setMenuOpen(false);
        });

        /* Close on Escape */
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") setMenuOpen(false);
        });
    }

    /* ---------- Header sticky on scroll (smooth) + back-to-top ---------- */
    const header = document.getElementById("header");
    const toTop = document.getElementById("toTop");

    function updateStickyHeader() {
        if (!header) return;
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (!toTop) return;
        if (window.scrollY > 400) {
            toTop.classList.add("show");
        } else {
            toTop.classList.remove("show");
        }
    }

    updateStickyHeader();
    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    window.addEventListener("load", updateStickyHeader);

    if (toTop) {
        toTop.addEventListener("click", function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ---------- About page tabs ---------- */
    const aboutTabs = document.querySelectorAll(".about-tab");
    if (aboutTabs.length) {
        aboutTabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                const id = tab.getAttribute("data-tab");

                aboutTabs.forEach(function (t) {
                    t.classList.remove("is-active");
                    t.setAttribute("aria-selected", "false");
                });
                tab.classList.add("is-active");
                tab.setAttribute("aria-selected", "true");

                document.querySelectorAll(".about-panel").forEach(function (panel) {
                    const match = panel.id === "panel-" + id;
                    panel.classList.toggle("is-active", match);
                    if (match) {
                        panel.removeAttribute("hidden");
                        /* keep same collage design visible on every tab */
                        panel.querySelectorAll(".reveal").forEach(function (el) {
                            el.classList.add("visible");
                        });
                    } else {
                        panel.setAttribute("hidden", "");
                    }
                });
            });
        });
    }

    /* ---------- Scroll reveal animations (IntersectionObserver) ---------- */
    const revealItems = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item) {
        observer.observe(item);
    });

    /* ---------- Services full-width drag / scroll slider ---------- */
    const slider = document.getElementById("servicesSlider");
    const track = document.getElementById("servicesTrack");

    if (slider && track) {
        /* Clone cards once for seamless infinite loop */
        track.innerHTML += track.innerHTML;

        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;
        let autoplayPaused = false;
        let rafId = null;
        const speed = 0.6; /* pixels per frame */

        function getLoopWidth() {
            /* Half the track = original set width (after clone) */
            return track.scrollWidth / 2;
        }

        function normalizeLoop() {
            const loopWidth = getLoopWidth();
            if (loopWidth <= 0) return;
            if (slider.scrollLeft >= loopWidth) {
                slider.scrollLeft -= loopWidth;
            } else if (slider.scrollLeft <= 0) {
                slider.scrollLeft += loopWidth;
            }
        }

        function autoplay() {
            if (!autoplayPaused && !isDown) {
                slider.scrollLeft += speed;
                normalizeLoop();
            }
            rafId = requestAnimationFrame(autoplay);
        }

        /* Start autoplay */
        rafId = requestAnimationFrame(autoplay);

        /* Pause when mouse is over slider */
        slider.addEventListener("mouseenter", function () {
            autoplayPaused = true;
        });

        slider.addEventListener("mouseleave", function () {
            autoplayPaused = false;
            isDown = false;
            slider.classList.remove("is-dragging");
        });

        /* Drag to scroll */
        slider.addEventListener("mousedown", function (e) {
            isDown = true;
            autoplayPaused = true;
            slider.classList.add("is-dragging");
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener("mouseup", function () {
            isDown = false;
            slider.classList.remove("is-dragging");
            autoplayPaused = false;
            normalizeLoop();
        });

        slider.addEventListener("mousemove", function (e) {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.4;
            slider.scrollLeft = scrollLeft - walk;
        });

        /* Touch support */
        slider.addEventListener("touchstart", function () {
            autoplayPaused = true;
        }, { passive: true });

        slider.addEventListener("touchend", function () {
            autoplayPaused = false;
            normalizeLoop();
        }, { passive: true });

        slider.addEventListener("scroll", function () {
            if (!isDown) normalizeLoop();
        }, { passive: true });
    }

});
