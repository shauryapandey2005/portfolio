/* ==========================================
   PORTFOLIO JAVASCRIPT — 3D & GLASS UI ENGINE
   Author: Shaurya Pandey
========================================== */

// ============================================================
// 1. TYPING EFFECT
// ============================================================

const roles = [
    "MERN Stack Developer",
    "Data Science Enthusiast",
    "AI & ML Learner",
    "Frontend Developer"
];

const typingElement = document.querySelector(".hero h2");

let roleIndex  = 0;
let charIndex  = 0;
let isDeleting = false;

function typeEffect() {
    if (!typingElement) return;
    const current = roles[roleIndex];

    if (!isDeleting) {
        typingElement.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1800);
            return;
        }
    } else {
        typingElement.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeEffect, isDeleting ? 40 : 85);
}
typeEffect();


// ============================================================
// 2. NAVBAR SCROLL EFFECT
// ============================================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.style.background    = "rgba(5,8,22,0.95)";
        header.style.boxShadow     = "0 8px 32px rgba(0,0,0,0.40)";
        header.style.backdropFilter = "blur(24px) saturate(200%)";
    } else {
        header.style.background    = "rgba(5,8,22,0.60)";
        header.style.boxShadow     = "none";
        header.style.backdropFilter = "blur(20px) saturate(200%)";
    }
});


// ============================================================
// 3. THREE.JS 3D BACKGROUND SCENE
// ============================================================

function init3DScene() {
    const canvas = document.getElementById("canvas-3d");
    if (!canvas || typeof THREE === "undefined") return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // ----- Particle cloud -----
    const COUNT  = 1200;
    const posArr = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT * 3; i += 3) {
        posArr[i]     = (Math.random() - 0.5) * 26;
        posArr[i + 1] = (Math.random() - 0.5) * 26;
        posArr[i + 2] = (Math.random() - 0.5) * 26;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
    const particlesMat = new THREE.PointsMaterial({
        size: 0.025,
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.60,
        blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    // ----- Floating 3D shapes -----
    const shapesGroup = new THREE.Group();

    // Wireframe Dodecahedron
    const dodecaMesh = new THREE.Mesh(
        new THREE.DodecahedronGeometry(1.5, 0),
        new THREE.MeshBasicMaterial({ color: 0x6c63ff, wireframe: true, transparent: true, opacity: 0.32 })
    );
    dodecaMesh.position.set(-5, 2.5, -2);
    shapesGroup.add(dodecaMesh);

    // Torus Knot
    const torusMesh = new THREE.Mesh(
        new THREE.TorusKnotGeometry(1.1, 0.26, 100, 16),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.22 })
    );
    torusMesh.position.set(5, -2.5, -3);
    shapesGroup.add(torusMesh);

    // Icosahedron
    const icoMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.6, 1),
        new THREE.MeshBasicMaterial({ color: 0xff4ecd, wireframe: true, transparent: true, opacity: 0.18 })
    );
    icoMesh.position.set(4, 3.5, -4.5);
    shapesGroup.add(icoMesh);

    // Octahedron
    const octMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.2, 0),
        new THREE.MeshBasicMaterial({ color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.20 })
    );
    octMesh.position.set(-3.5, -3, -3);
    shapesGroup.add(octMesh);

    scene.add(shapesGroup);
    camera.position.z = 6;

    // Mouse reaction
    let mouseX  = 0, mouseY  = 0;
    let targetX = 0, targetY = 0;

    window.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / window.innerWidth)  - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
    });

    let scrollY = 0;
    window.addEventListener("scroll", () => { scrollY = window.scrollY; });

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        particlesMesh.rotation.y = t * 0.022;
        particlesMesh.rotation.x = t * 0.012;

        dodecaMesh.rotation.x = t * 0.17;
        dodecaMesh.rotation.y = t * 0.21;

        torusMesh.rotation.x = t * 0.14;
        torusMesh.rotation.z = t * 0.17;

        icoMesh.rotation.y = t * 0.10;
        icoMesh.rotation.z = t * 0.12;

        octMesh.rotation.x = t * 0.12;
        octMesh.rotation.y = t * 0.08;

        // Smooth camera follow
        targetX += (mouseX - targetX) * 0.04;
        targetY += (mouseY - targetY) * 0.04;

        camera.position.x = targetX * 1.6;
        camera.position.y = -targetY * 1.6 - scrollY * 0.0008;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }
    animate();
}

window.addEventListener("DOMContentLoaded", init3DScene);


// ============================================================
// 4. 3D CARD TILT + MOUSE SPOTLIGHT
// ============================================================

function initCardTilt() {
    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .timeline-content, .experience-card, .certificate-card, .stat-box, .contact-info, .contact-form, .resume-card"
    );

    cards.forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // CSS var spotlight
            card.style.setProperty("--mouse-x", `${(x / rect.width)  * 100}%`);
            card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);

            // 3D tilt physics
            const cx = rect.width  / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -6;
            const ry = ((x - cx) / cx) *  6;

            card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale3d(1.02,1.02,1.02)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
        });
    });
}


// ============================================================
// 5. GLOWING CURSOR FOLLOWER
// ============================================================

function initCursorGlow() {
    const cursor = document.getElementById("cursor-glow");
    if (!cursor) return;

    let cx = window.innerWidth  / 2;
    let cy = window.innerHeight / 2;
    let mx = cx, my = cy;

    window.addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });

    function loop() {
        cx += (mx - cx) * 0.11;
        cy += (my - cy) * 0.11;
        cursor.style.left = `${cx}px`;
        cursor.style.top  = `${cy}px`;
        requestAnimationFrame(loop);
    }
    loop();
}


// ============================================================
// 6. PROJECT CATEGORY FILTERS
// ============================================================

function initProjectFilters() {
    const filterBtns  = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".projects .project-card");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.getAttribute("data-filter");

            projectCards.forEach((card, i) => {
                const cats = card.getAttribute("data-category")?.trim().split(/\s+/) || [];
                const show = filter === "all" || cats.includes(filter);

                clearTimeout(Number(card.dataset.filterTimer));

                if (show) {
                    card.style.display = "flex";
                    card.dataset.filterTimer = setTimeout(() => {
                        card.style.opacity   = "1";
                        card.style.transform = "";
                    }, 50 + i * 30);
                } else {
                    card.style.opacity   = "0";
                    card.style.transform = "perspective(1000px) scale(0.88)";
                    card.dataset.filterTimer = setTimeout(() => {
                        card.style.display = "none";
                    }, 320);
                }
            });
        });
    });
}


// ============================================================
// 7. ANIMATED STATS COUNTER
// ============================================================

function initStatsCounter() {
    const statBoxes  = document.querySelectorAll(".stat-box h2");
    const statsSection = document.querySelector(".stats");
    if (!statsSection) return;

    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !animated) {
            animated = true;

            statBoxes.forEach(stat => {
                const raw     = stat.innerText.trim();
                const match   = raw.match(/(\d+)(\+?)/);
                if (!match) return;

                const target = parseInt(match[1]);
                const suffix = match[2] || "";
                let   cur    = 0;
                const step   = Math.max(1, Math.floor(target / 40));

                const timer = setInterval(() => {
                    cur += step;
                    if (cur >= target) {
                        stat.innerText = target + suffix;
                        clearInterval(timer);
                    } else {
                        stat.innerText = cur + suffix;
                    }
                }, 32);
            });
        }
    }, { threshold: 0.35 });

    observer.observe(statsSection);
}


// ============================================================
// 8. SCROLL REVEAL — STAGGERED
// ============================================================

function initScrollReveal() {
    const revealEls = document.querySelectorAll(
        ".project-card, .skill-card, .certificate-card, .stat-box, .timeline-item, .experience-card, .resume-card, .contact-info, .contact-form, .about-info div"
    );

    revealEls.forEach(el => {
        el.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Stagger siblings in same parent
                const siblings = [...entry.target.parentElement.children].filter(c =>
                    c.classList.contains("reveal") && !c.classList.contains("visible")
                );
                siblings.indexOf(entry.target) !== -1
                    ? setTimeout(() => entry.target.classList.add("visible"), siblings.indexOf(entry.target) * 80)
                    : entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.10 });

    revealEls.forEach(el => observer.observe(el));
}


// ============================================================
// 9. ACTIVE NAV LINK ON SCROLL
// ============================================================

function initActiveNav() {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(sec => {
            if (window.scrollY >= sec.offsetTop - 130) {
                current = sec.getAttribute("id") || "";
            }
        });
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });
}


// ============================================================
// 10. MOBILE MENU — CLOSE ON LINK CLICK
// ============================================================

function initMobileMenu() {
    const toggle   = document.getElementById("menu-toggle");
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (toggle) toggle.checked = false;
        });
    });
}


// ============================================================
// 11. SCROLL TO TOP BUTTON
// ============================================================

function initScrollTop() {
    const scrollBtn = document.querySelector(".scroll-top");
    if (!scrollBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add("visible");
        } else {
            scrollBtn.classList.remove("visible");
        }
    });
}


// ============================================================
// 12. TOAST NOTIFICATION + CONTACT FORM
// ============================================================

const toastContainer = document.getElementById("toast-container");

function showToast(message, icon = "fa-circle-check") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fas ${icon}"></i><span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity   = "0";
        toast.style.transform = "translateY(20px)";
        setTimeout(() => toast.remove(), 420);
    }, 3800);
}

function initContactForm() {
    const form = document.querySelector(".contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = form.querySelector("button[type='submit']");
        if (btn) {
            btn.textContent = "Sending…";
            btn.disabled    = true;
        }
        setTimeout(() => {
            showToast("Message sent! Shaurya will respond soon. 🚀");
            form.reset();
            if (btn) {
                btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                btn.disabled  = false;
            }
        }, 900);
    });
}


// ============================================================
// 13. FOOTER YEAR
// ============================================================

const copyright = document.querySelector(".copyright");
if (copyright) {
    copyright.innerHTML = `© ${new Date().getFullYear()} Shaurya Pandey. All Rights Reserved.`;
}


// ============================================================
// 14. INIT ALL ON DOM READY
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    initCardTilt();
    initCursorGlow();
    initProjectFilters();
    initStatsCounter();
    initScrollReveal();
    initActiveNav();
    initMobileMenu();
    initScrollTop();
    initContactForm();
});
