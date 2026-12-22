
// ==========================================
// NITHIN TALLURI — PORTFOLIO JAVASCRIPT
// ==========================================


// 1. DARK MODE

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeIcon() {

    const isDark = document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDark ? "☀" : "◐";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );

}

updateThemeIcon();

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();

});



// 2. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    const closeMenu = () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    // Close menu using the Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && navLinks.classList.contains("open")) {

            closeMenu();
            menuToggle.focus();

        }

    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("open") &&
            !menuToggle.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            closeMenu();

        }

    });

}



// Close mobile menu after selecting a section

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        navigationLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


// 3. AUTOMATIC FOOTER YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// 4. SMOOTH SECTION NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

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


// 5. ACTIVE NAVIGATION WHILE SCROLLING

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navigationLinks.forEach((link) => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => {
    observer.observe(section);
});

