

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    // Close menu after clicking navigation link

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });

    // Close menu with Escape key

    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}


// =====================================
// 2. DARK / LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    function updateThemeIcon() {

        const isLight =
            document.body.classList.contains("light-theme");

        themeToggle.innerHTML = isLight
            ? '<i class="fa-solid fa-moon"></i>'
            : '<i class="fa-solid fa-sun"></i>';

        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );

    }

    // Load saved theme

    try {

        const savedTheme = localStorage.getItem("portfolioTheme");

        if (savedTheme === "light") {
            document.body.classList.add("light-theme");
        }

    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        updateThemeIcon();

        try {

            localStorage.setItem(
                "portfolioTheme",
                isLight ? "light" : "dark"
            );

        } catch (error) {
            console.warn("Theme preference could not be saved.");
        }

    });

}


// =====================================
// 3. TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typingText");

const words = [
    "Modern Websites",
    "PHP Web Applications",
    "Responsive Web Designs",
    "Admin Panels & CRUD Modules",
    "Database Management",
    "Website Development & Maintenance",
    "Creative Web Solutions"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

if (typingText) {
    typeEffect();
}


// =====================================
// 4. FOOTER COPYRIGHT YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// =====================================
// 5. SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .about-image, " +
    ".skill-card, .tool-card, .timeline-item, " +
    ".education-card, .project-card, .service-card, " +
    ".contact-info, .contact-form-wrapper"
);

if ("IntersectionObserver" in window) {

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("active");
    });

}


// =====================================
// 6. ACTIVE NAVIGATION LINK
// =====================================

// Corrected selector: HTML uses navLinks

const navigationLinks = document.querySelectorAll(
    '#navLinks a[href^="#"]'
);

const pageSections = document.querySelectorAll(
    "section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const sectionId =
                        entry.target.getAttribute("id");

                    navigationLinks.forEach(link => {

                        const isActive =
                            link.getAttribute("href") === "#" + sectionId;

                        link.classList.toggle("active", isActive);

                        if (isActive) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach(section => {
        sectionObserver.observe(section);
    });

}

 // 7. CONTACT FORM - FORMSPREE

const contactForm = document.getElementById("contactForm");
const formResponse = document.getElementById("formResponse");

if (contactForm && formResponse) {

    contactForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector(
            ".contact-submit-btn"
        );

        submitButton.disabled = true;

        submitButton.innerHTML = "Sending...";

        formResponse.textContent = "";

        try {

            const response = await fetch(contactForm.action, {

                method: "POST",

                body: new FormData(contactForm),

                headers: {
                    "Accept": "application/json"
                }

            });

            if (response.ok) {

                formResponse.textContent =
                    "Thank you! Your message has been sent successfully.";

                formResponse.className = "success-message";

                contactForm.reset();

            } else {

                formResponse.textContent =
                    "Unable to send your message. Please try again.";

                formResponse.className = "error-message";

            }

        } catch (error) {

            formResponse.textContent =
                "Something went wrong. Please try again.";

            formResponse.className = "error-message";

        } finally {

            submitButton.disabled = false;

            submitButton.innerHTML =
                'Send Message <i class="fas fa-paper-plane"></i>';

        }

    });

}


// 28-dec-26

// ======================================
// PAGE LOADER
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    const pageLoader = document.getElementById("pageLoader");

    if (pageLoader) {

        pageLoader.classList.add("hide");

        setTimeout(function () {
            pageLoader.remove();
        }, 500);

    }

});

// ======================================
// BACK TO TOP BUTTON
// ======================================

const scrollTopBtn = document.getElementById("scrollTopBtn");

if (scrollTopBtn) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    });

    scrollTopBtn.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
