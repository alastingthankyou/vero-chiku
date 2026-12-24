
/* =========================================================
   A LASTING THANK YOU
   Christmas 2026 | Veronica & Chiku

   Main JavaScript
========================================================= */


/* =========================================================
   1. SELECT WEBSITE ELEMENTS
========================================================= */

const openGiftButton = document.getElementById("openGift");

const musicToggle = document.getElementById("musicToggle");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");

const backgroundMusic = document.getElementById("backgroundMusic");

const dedicationSection = document.getElementById("dedication");

const backToTopButton = document.getElementById("backToTop");


/* =========================================================
   2. ACCESSIBILITY PREFERENCES
========================================================= */

const reducedMotionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function getScrollBehaviour() {

    return reducedMotionPreference.matches ? "auto" : "smooth";

}


/* =========================================================
   3. OPENING EXPERIENCE
========================================================= */

if (openGiftButton && dedicationSection) {

    openGiftButton.addEventListener("click", function () {

        dedicationSection.scrollIntoView({
            behavior: getScrollBehaviour(),
            block: "start"
        });

    });

}


/* =========================================================
   4. SCROLL REVEAL ANIMATIONS
========================================================= */

const animatedSections = document.querySelectorAll(
    ".dedication-section, .letter-section, .blessing-section, .closing-section"
);


/*
   Add reveal classes to selected elements.
*/

animatedSections.forEach(function (section) {

    const elements = section.querySelectorAll(
        ".section-eyebrow, .section-heading, .dedication-text, " +
        ".dedication-highlight, .letter-card, .blessing-introduction, " +
        ".scripture-quote, .blessing-closing, .closing-content > *"
    );

    elements.forEach(function (element, index) {

        element.classList.add("reveal");

        element.style.transitionDelay = Math.min(
            index * 0.08,
            0.4
        ) + "s";

    });

});


/*
   Observe elements as they enter the viewport.
*/

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    document.querySelectorAll(".reveal").forEach(function (element) {

        revealObserver.observe(element);

    });

} else {

    document.querySelectorAll(".reveal").forEach(function (element) {

        element.classList.add("visible");

    });

}


/* =========================================================
   5. BACKGROUND PIANO MUSIC
========================================================= */


/*
   Music is deliberately not played automatically.

   Visitors must click the music button to start playback.
*/

let musicIsPlaying = false;


function updateMusicButton(isPlaying) {

    musicIsPlaying = isPlaying;

    if (!musicToggle || !musicIcon || !musicText) {
        return;
    }

    if (isPlaying) {

        musicIcon.textContent = "♫";
        musicText.textContent = "Pause Piano Music";

        musicToggle.classList.add("playing");

        musicToggle.setAttribute(
            "aria-label",
            "Pause background piano music"
        );

        musicToggle.setAttribute("aria-pressed", "true");

    } else {

        musicIcon.textContent = "♪";
        musicText.textContent = "Play Piano Music";

        musicToggle.classList.remove("playing");

        musicToggle.setAttribute(
            "aria-label",
            "Play background piano music"
        );

        musicToggle.setAttribute("aria-pressed", "false");

    }

}


if (musicToggle && backgroundMusic) {

    musicToggle.addEventListener("click", async function () {

        if (!musicIsPlaying) {

            try {

                // Set a comfortable listening volume.
                backgroundMusic.volume = 0.35;

                await backgroundMusic.play();

                updateMusicButton(true);

            } catch (error) {

                console.error(
                    "Unable to play the piano music:",
                    error
                );

                updateMusicButton(false);

                alert(
                    "The piano music could not be played. " +
                    "Please check that the music file has been added."
                );

            }

        } else {

            backgroundMusic.pause();

            updateMusicButton(false);

        }

    });


    // Keep the button state accurate if playback changes.

    backgroundMusic.addEventListener("pause", function () {

        updateMusicButton(false);

    });

    backgroundMusic.addEventListener("play", function () {

        updateMusicButton(true);

    });

    backgroundMusic.addEventListener("ended", function () {

        updateMusicButton(false);

    });

}


/* =========================================================
   6. HANDLE MISSING MUSIC FILE
========================================================= */

if (backgroundMusic) {

    backgroundMusic.addEventListener("error", function () {

        console.warn(
            "Piano music file is unavailable. " +
            "Add piano-instrumental.mp3 to assets/audio/."
        );

        updateMusicButton(false);

    });

}


/* =========================================================
   7. BACK TO TOP BUTTON
========================================================= */

function updateBackToTopButton() {

    if (!backToTopButton) {
        return;
    }

    if (window.scrollY > 300) {

        backToTopButton.classList.add("visible");

    } else {

        backToTopButton.classList.remove("visible");

    }

}


// Check visibility immediately.
updateBackToTopButton();


// Monitor scrolling, including mobile scrolling.
window.addEventListener(
    "scroll",
    updateBackToTopButton,
    { passive: true }
);


// Also check after page layout and restoration.
window.addEventListener(
    "load",
    updateBackToTopButton
);

window.addEventListener(
    "pageshow",
    updateBackToTopButton
);


// Return to the top when clicked.
if (backToTopButton) {

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: getScrollBehaviour()
        });

    });

}


/* =========================================================
   8. INITIALISE WEBSITE
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    updateBackToTopButton();

    console.log(
        "A Lasting Thank You website initialised successfully."
    );

    console.log(
        "Prepared with love for Veronica and Chiku."
    );

});
