
/* =====================================
   HARSHVARDHAN PORTFOLIO
   JAVASCRIPT INTERACTIONS
===================================== */

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "BSc IT Student",
    "Cloud Computing Enthusiast",
    "Aspiring Developer",
    "Technology Explorer"
];

let roleIndex = 0;
let charIndex = roles[0].length;
let deleting = false;

function typingAnimation() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingElement.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;

        roleIndex++;

        if (roleIndex >= roles.length) {
            roleIndex = 0;
        }

        speed = 400;

    }

    setTimeout(typingAnimation, speed);

}

setTimeout(typingAnimation, 1500);


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("show");

    });

}


// SCROLL PROGRESS BAR

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", function () {

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const currentPosition = window.scrollY;

    const percentage =
        totalHeight > 0
        ? (currentPosition / totalHeight) * 100
        : 0;

    progressBar.style.width = percentage + "%";

}, { passive: true });


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// PROJECT LINKS

document.querySelectorAll(".project-link").forEach(function (link) {

    link.addEventListener("click", function (event) {

        if (link.getAttribute("href") === "#") {

            event.preventDefault();

            alert("Add your project repository or live project URL here.");

        }

    });

});


// NAVIGATION ACTIVE SECTION

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(function (link) {

                        link.classList.remove("current");

                        if (
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        ) {

                            link.classList.add("current");

                        }

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}
