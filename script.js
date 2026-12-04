console.log("JavaScript is connected!");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");
    menuToggle.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

document.addEventListener("click", function (event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

const rotatingWord = document.querySelector(".rotating-word");

const words = [
    "magnetic",
    "unmissable",
    "human",
    "extraordinary"
];
let wordIndex = 0;

setInterval(function () {

    rotatingWord.classList.add("fade-out");

    setTimeout(function () {

        wordIndex = (wordIndex + 1) % words.length;

        rotatingWord.textContent = words[wordIndex];

        rotatingWord.classList.remove("fade-out");

    }, 400);

}, 2500);

const revealElements = document.querySelectorAll(
    ".about-content, .project-card, .service-item, .contact"
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
});
const revealObserver = new IntersectionObserver(function(entries, observer) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }

    });
    }, {
    threshold: 0.15
});

revealElements.forEach(function(element) {
    revealObserver.observe(element);
});

const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
