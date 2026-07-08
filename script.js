/* ==========================================
   PORTFOLIO JAVASCRIPT
========================================== */

// ===============================
// Typing Effect
// ===============================

const roles = [
    "Java Full Stack Developer",
    "Data Science Enthusiast",
    "Frontend Developer",
    "AI & ML Learner"
];

const typingElement = document.querySelector(".hero h2");

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const current = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent = current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingElement.textContent = current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 40 : 90);

}

typeEffect();


// ===============================
// Navbar Scroll Effect
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(5,8,22,.92)";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,.25)";

    } else {

        header.style.background = "rgba(5,8,22,.65)";
        header.style.boxShadow = "none";

    }

});


// ===============================
// Scroll Reveal Animation
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: .15

});

document.querySelectorAll(
    ".project-card,.skill-card,.certificate-card,.stat-box,.timeline-item,.experience-card,.resume-card,.contact-info,.contact-form"
).forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = ".8s";

    observer.observe(el);

});


// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {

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


// ===============================
// Smooth Close Mobile Menu
// ===============================

const menuToggle = document.getElementById("menu-toggle");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (menuToggle) {

            menuToggle.checked = false;

        }

    });

});


// ===============================
// Scroll To Top Button
// ===============================

const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollBtn.style.opacity = "1";
        scrollBtn.style.pointerEvents = "auto";

    } else {

        scrollBtn.style.opacity = "0";
        scrollBtn.style.pointerEvents = "none";

    }

});


// ===============================
// Contact Form
// ===============================

const form = document.querySelector(".contact-form");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        alert("Thank you! Your message has been received.");

        form.reset();

    });

}


// ===============================
// Footer Year
// ===============================

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML =
        `© ${new Date().getFullYear()} Shaurya Pandey. All Rights Reserved.`;

}
