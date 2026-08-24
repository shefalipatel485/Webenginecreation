// ========================================
// MOBILE MENU
// ========================================

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

    });

}


// ========================================
// TYPING EFFECT
// ========================================

const typingText = document.getElementById("typingText");

const technologies = [
    "Java + Spring Boot",
    "Python + FastAPI",
    "React + Next.js",
    "Selenium + Playwright",
    "Gemini + Generative AI",
    "Microservices + AWS"
];

let techIndex = 0;
let charIndex = 0;
let deleting = false;


function typeEffect() {

    if (!typingText) return;

    const current =
        technologies[techIndex];

    if (!deleting) {

        typingText.textContent =
            current.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === current.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        typingText.textContent =
            current.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            techIndex++;

            if (techIndex >= technologies.length) {
                techIndex = 0;
            }

        }

    }

    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );

}

typeEffect();


// ========================================
// ANIMATED COUNTERS
// ========================================

const counters =
    document.querySelectorAll(".counter");


const startCounter = (counter) => {

    const target =
        Number(counter.dataset.target);

    let current = 0;

    const increment =
        Math.max(1, Math.ceil(target / 60));

    const update = () => {

        current += increment;

        if (current >= target) {

            current = target;

            counter.textContent =
                current + "+";

            return;
        }

        counter.textContent =
            current;

        requestAnimationFrame(update);
    };

    update();

};


// ========================================
// START COUNTERS WHEN VISIBLE
// ========================================

const observer =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    startCounter(entry.target);

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.5
        }
    );


counters.forEach(counter => {

    observer.observe(counter);

});


// ========================================
// SCROLL REVEAL
// ========================================

const revealElements =
    document.querySelectorAll(
        ".course-card, .project-card, .why-card, .stat-card"
    );


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "all 0.7s ease";

    revealObserver.observe(element);

});


// ========================================
// CLOSE MOBILE MENU AFTER CLICK
// ========================================

const navLinks =
    document.querySelectorAll("#nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

    });

});