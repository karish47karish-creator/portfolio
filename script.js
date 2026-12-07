
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("open");

    menuBtn.innerHTML = navbar.classList.contains("open")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("open");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});


// DARK AND LIGHT THEME

const themeBtn = document.getElementById("themeBtn");

function updateThemeIcon() {
    themeBtn.innerHTML = document.body.classList.contains("light")
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';
}

if (localStorage.getItem("portfolioTheme") === "light") {
    document.body.classList.add("light");
}

updateThemeIcon();

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const theme = document.body.classList.contains("light")
        ? "light"
        : "dark";

    localStorage.setItem("portfolioTheme", theme);

    updateThemeIcon();
});


// TYPING ANIMATION

const typing = document.getElementById("typing");

const words = [
    "College Student",
    "Java Programmer",
    "Web Developer",
    "Cloud Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const current = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = current.substring(0, charIndex);

    let speed = deleting ? 45 : 100;

    if (!deleting && charIndex === current.length) {
        deleting = true;
        speed = 1200;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".heading, .about-description, .glass-card, " +
    ".timeline-item, .skill-card, .project-card, " +
    ".objective-card, .contact-layout"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => observer.observe(element));


// ACTIVE NAVIGATION

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// CONTACT FORM

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const recipient = "karish37karish@gmail.com";

    const body =
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

    const mailURL =
        `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailURL;

});
