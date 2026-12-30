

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

// 7. CONTACT FORM - VALIDATION + FORMSPREE

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    const submitBtn = document.getElementById("submitBtn");
    const formStatus = document.getElementById("formStatus");

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");

    // Clear individual error
    function clearError(input, errorId) {
        document.getElementById(errorId).textContent = "";
        input.classList.remove("input-error");
    }

    // Show validation error
    function showError(input, errorId, message) {
        document.getElementById(errorId).textContent = message;
        input.classList.add("input-error");
    }

    // Validate form
    function validateForm() {

        let isValid = true;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value.trim();
        const message = messageInput.value.trim();

        // Clear previous errors
        clearError(nameInput, "nameError");
        clearError(emailInput, "emailError");
        clearError(subjectInput, "subjectError");
        clearError(messageInput, "messageError");

        formStatus.textContent = "";

        // Name validation
        if (name === "") {
            showError(nameInput, "nameError", "Please enter your name.");
            isValid = false;
        } else if (!/^[a-zA-Z ]+$/.test(name)) {
            showError(nameInput, "nameError", "Name should contain only letters and spaces.");
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            showError(emailInput, "emailError", "Please enter your email.");
            isValid = false;
        } else if (!emailPattern.test(email)) {
            showError(emailInput, "emailError", "Please enter a valid email address.");
            isValid = false;
        }

        // Subject validation
        if (subject === "") {
            showError(subjectInput, "subjectError", "Please enter a subject.");
            isValid = false;
        } else if (subject.length < 3) {
            showError(subjectInput, "subjectError", "Subject must be at least 3 characters.");
            isValid = false;
        }

        // Message validation
        if (message === "") {
            showError(messageInput, "messageError", "Please enter your message.");
            isValid = false;
        } else if (message.length < 10) {
            showError(messageInput, "messageError", "Message must be at least 10 characters.");
            isValid = false;
        }

        return isValid;
    }

    // Remove error while typing
    nameInput.addEventListener("input", () => clearError(nameInput, "nameError"));
    emailInput.addEventListener("input", () => clearError(emailInput, "emailError"));
    subjectInput.addEventListener("input", () => clearError(subjectInput, "subjectError"));
    messageInput.addEventListener("input", () => clearError(messageInput, "messageError"));

    // Form submission
    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

        try {

            const response = await fetch(
                "https://formspree.io/f/mgaydgqp",
                {
                    method: "POST",
                    body: new FormData(contactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            const result = await response.json();

            if (response.ok) {

                formStatus.textContent =
                    "Thank you! Your message has been sent successfully.";

                formStatus.className = "form-alert success-alert";

                contactForm.reset();

            } else {

                formStatus.textContent =
                    result.errors
                        ? result.errors.map(error => error.message).join(", ")
                        : "Unable to send your message. Please try again.";

                formStatus.className = "form-alert error-alert";
            }

        } catch (error) {

            formStatus.textContent =
                "Something went wrong. Please try again.";

            formStatus.className = "form-alert error-alert";

        } finally {

            submitBtn.disabled = false;

            submitBtn.innerHTML =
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
