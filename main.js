// ---------- Mobile nav toggle ----------
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtnIcon.setAttribute("class", "ri-menu-line");
    }
});

// ---------- Active nav link on scroll ----------
const sections = document.querySelectorAll("main section[id], header[id]");
const navAnchors = document.querySelectorAll(".nav__links a[href^='#']");

if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navAnchors.forEach((a) => {
                        a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => navObserver.observe(section));
}

// ---------- Scroll reveal ----------
if (typeof ScrollReveal === "function") {
    const scrollRevealOption = {
        distance: "40px",
        origin: "bottom",
        duration: 800,
        easing: "cubic-bezier(0.5, 0, 0, 1)",
        reset: false,
    };

    ScrollReveal().reveal(".header__image img, .header__blob", {
        ...scrollRevealOption,
        origin: "right",
    });

    ScrollReveal().reveal(".header__content h2", { ...scrollRevealOption, delay: 300 });
    ScrollReveal().reveal(".header__content h1", { ...scrollRevealOption, delay: 500 });
    ScrollReveal().reveal(".header__content p", { ...scrollRevealOption, delay: 700 });
    ScrollReveal().reveal(".header__content .header__btn", { ...scrollRevealOption, delay: 900 });
    ScrollReveal().reveal(".header__content .socials", { ...scrollRevealOption, delay: 1050 });
    ScrollReveal().reveal(".header__content .header__bar", { ...scrollRevealOption, delay: 1200 });

    ScrollReveal().reveal(".stats__inner", scrollRevealOption);

    ScrollReveal().reveal(".section__head", scrollRevealOption);
    ScrollReveal().reveal(".service__item", { ...scrollRevealOption, interval: 80 });
    ScrollReveal().reveal(".work__item", { ...scrollRevealOption, interval: 100 });
    ScrollReveal().reveal(".process__step", { ...scrollRevealOption, interval: 80 });
    ScrollReveal().reveal(".testimonial", { ...scrollRevealOption, interval: 80 });
    ScrollReveal().reveal(".contact__inner", scrollRevealOption);
}

// ---------- Contact form (static hand-off, no backend) ----------
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = contactForm.name.value.trim();
        if (!contactForm.checkValidity()) {
            formStatus.textContent = "Please fill in every field before sending.";
            return;
        }
        formStatus.textContent = `Thanks${name ? ", " + name : ""} — we'll be in touch within one business day.`;
        contactForm.reset();
    });
}