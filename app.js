document.addEventListener("DOMContentLoaded", () => {
    initializeParticles();
    initializeNavigation();
    updateCopyrightYear();
});

function initializeParticles() {
    const container = document.getElementById("particles-js");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!container || reducedMotion.matches || typeof window.particlesJS !== "function") return;
    window.particlesJS("particles-js", {
        particles: {
            number: { value: isMobile ? 30 : 90, density: { enable: true, value_area: 1000 } },
            color: { value: "#800000" },
            shape: { type: "circle" },
            opacity: { value: 0.4, random: true, anim: { enable: false } },
            size: { value: 6, random: true, anim: { enable: false } },
            line_linked: { enable: true, distance: 150, color: "#000000", opacity: 0.18, width: 1 },
            move: { enable: true, speed: 0.8, direction: "none", random: false, straight: false, out_mode: "out", bounce: false }
        },
        interactivity: {
            detect_on: "window",
            events: { onhover: { enable: !isMobile, mode: "bubble" }, onclick: { enable: false }, resize: true },
            modes: { bubble: { distance: 180, size: 6.3, duration: 0.4, opacity: 1, speed: 3 } }
        },
        retina_detect: true
    });
    const particleInstance = window.pJSDom?.find(item => item.pJS.canvas.el.parentElement === container);
    if (particleInstance) {
        const pJS = particleInstance.pJS;
        window.addEventListener("mousemove", event => {
            const rect = container.getBoundingClientRect();
            const isInside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
            if (!isInside) {
                pJS.interactivity.mouse.pos_x = null;
                pJS.interactivity.mouse.pos_y = null;
                pJS.interactivity.status = "mouseleave";
                return;
            }
            const ratio = pJS.canvas.pxratio || 1;
            pJS.interactivity.mouse.pos_x = (event.clientX - rect.left) * ratio;
            pJS.interactivity.mouse.pos_y = (event.clientY - rect.top) * ratio;
            pJS.interactivity.status = "mousemove";
        });
        window.addEventListener("scroll", () => {
            pJS.interactivity.mouse.pos_x = null;
            pJS.interactivity.mouse.pos_y = null;
            pJS.interactivity.status = "mouseleave";
        }, { passive: true });
    }
}

function initializeNavigation() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.getElementById("nav-links");
    if (!menuToggle || !navLinks) return;
    function closeMenu() {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    }
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && navLinks.classList.contains("open")) {
            closeMenu();
            menuToggle.focus();
        }
    });
    window.matchMedia("(min-width: 769px)").addEventListener("change", event => {
        if (event.matches) closeMenu();
    });
}

function updateCopyrightYear() {
    const yearElement = document.getElementById("year");
    if (yearElement) yearElement.textContent = new Date().getFullYear();
}
