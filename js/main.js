/* Hero Carousel */

const slides = document.querySelectorAll(".carousel-image");
const projectName = document.querySelector("#project-name");
const carouselCounter = document.querySelector("#carousel-counter");
const carouselRegion = document.querySelector(".hero-image");

const prevButton = document.querySelector(".carousel-prev");
const nextButton = document.querySelector(".carousel-next");
const toggleButton = document.querySelector(".carousel-toggle");

const carousel = document.querySelector(".carousel");

const projects = [
    "CASA HORIZONTE",
    "CASA RAIZ",
    "CASA BRISA",
    "CASA PÁTIO"
];

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;



let currentSlide = 0;
let isPlaying = !prefersReducedMotion;

/* Update Slide */

function showSlide(index) {
    slides[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    
    slides.forEach(function (slide, index) {
        slide.setAttribute("aria-hidden", index !== currentSlide);
    });

    projectName.textContent = projects[currentSlide];

    carouselCounter.textContent =
        String(currentSlide + 1).padStart(2, "0") + " — " +
        String(slides.length).padStart(2, "0");
}
/* Navigation */

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}
/* Automatic Playback */

let carouselInterval = null;
let isHovering = carousel.matches(":hover");

if (!isPlaying) {
    toggleButton.textContent = "▶";
    toggleButton.setAttribute("aria-label", "Retomar reprodução automática");
}



function resetInterval() {
    clearInterval(carouselInterval);

    if (isPlaying && !isHovering && !document.hidden) {
        carouselInterval = setInterval(nextSlide, 6000);
    }
}

/* Playback Control */

function togglePlayback() {
    isPlaying = !isPlaying;

    if (isPlaying) {
        toggleButton.textContent = "\u275A\u275A";
        toggleButton.setAttribute("aria-label", "Pausar reprodução automática");


        resetInterval();
    } else {
        toggleButton.textContent = "▶";
        toggleButton.setAttribute("aria-label", "Retomar reprodução automática");

        clearInterval(carouselInterval);
    }
}

/* Click Events */
nextButton.addEventListener("click", function () {
    nextSlide();
    resetInterval();
});

prevButton.addEventListener("click", function () {
    prevSlide();
    resetInterval();
});

toggleButton.addEventListener("click", togglePlayback);

/* Carousel Interactions */

carousel.addEventListener("mouseenter", function () {
    isHovering = true;
    resetInterval();
});

carousel.addEventListener("mouseleave", function (){
    isHovering = false;
    resetInterval();
});

/* Page Visibility */
document.addEventListener("visibilitychange", function (){
    resetInterval();
});

/* Keyboard Accessibility */

carouselRegion.addEventListener("focusin", function (event) {
    if (
        isPlaying &&
        event.target.matches(":focus-visible") &&
        !carouselRegion.contains(event.relatedTarget)
    ) {
        togglePlayback();
    }
});

/* Initialization */
showSlide(0);
resetInterval();

/* Scroll Reveal System */
const revealElements = document.querySelectorAll("[data-reveal]");

if (!prefersReducedMotion && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if(entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    revealObserver.unobserve(entry.target);

                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
}

