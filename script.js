
/* =====================================
   BIRTHDAY WEBSITE — SHARED JAVASCRIPT
===================================== */

function initializeBirthdayWebsite() {

    /* =================================
       INTRO PAGE — FLOATING PARTICLES
    ================================= */

    const particleContainer = document.getElementById("particles");

    // Only create particles if this page has a particle container.
    // msg.html does not need one.
    if (particleContainer) {

        const particleCount = 35;

        for (let i = 0; i < particleCount; i++) {

            const particle = document.createElement("div");

            particle.classList.add("particle");

            particle.style.left = Math.random() * 100 + "%";

            const size = Math.random() * 3 + 2;

            particle.style.width = size + "px";
            particle.style.height = size + "px";

            const duration = Math.random() * 8 + 6;

            particle.style.animationDuration = duration + "s";

            particle.style.animationDelay =
                Math.random() * 8 + "s";

            particleContainer.appendChild(particle);
        }

        console.log("Birthday magic activated! 🌙");
    }


    /* =================================
       MESSAGE PAGE — VINTAGE LETTER
    ================================= */

    const envelope = document.getElementById("envelope");
    const letterPaper = document.getElementById("letterPaper");
    const closeLetter = document.getElementById("closeLetter");
    const introText = document.getElementById("introText");

    // Only run this section on the message page.
    if (envelope && letterPaper && closeLetter && introText) {

        let isOpening = false;

        // OPEN THE ENVELOPE
        envelope.addEventListener("click", function () {

            if (isOpening || letterPaper.classList.contains("is-readable")) {
                return;
            }

            isOpening = true;

            console.log("Envelope clicked!");

            // Start envelope opening animation
            envelope.classList.add("is-open");

            envelope.setAttribute("aria-expanded", "true");

            // Hide the introduction text
            introText.style.opacity = "0";

            // Reveal the letter after the envelope opens
            setTimeout(function () {

                letterPaper.classList.add("is-readable");

                isOpening = false;

            }, 1100);

        });


        // CLOSE THE LETTER
        closeLetter.addEventListener("click", function () {

            letterPaper.classList.remove("is-readable");

            setTimeout(function () {

                envelope.classList.remove("is-open");

                envelope.setAttribute("aria-expanded", "false");

                introText.style.opacity = "1";

            }, 700);

        });

        console.log("Vintage letter system activated! 💌");
    }

}


// Run after the HTML elements are ready.
if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeBirthdayWebsite
    );

} else {

    initializeBirthdayWebsite();

}

/* =====================================
   PHOTO PAGE — INTERACTIVE GALLERY
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const photoCards = document.querySelectorAll(".photo-card");
    const photoViewer = document.getElementById("photoViewer");
    const viewerImage = document.getElementById("viewerImage");
    const viewerCaption = document.getElementById("viewerCaption");
    const viewerClose = document.getElementById("viewerClose");
    const viewerPrev = document.getElementById("viewerPrev");
    const viewerNext = document.getElementById("viewerNext");

    // Stop if this is not the photo page
    if (
        !photoCards.length ||
        !photoViewer ||
        !viewerImage ||
        !viewerCaption ||
        !viewerClose ||
        !viewerPrev ||
        !viewerNext
    ) {
        return;
    }

    let currentPhoto = 0;

    const photos = Array.from(photoCards).map(function (card) {
        return {
            image: card.querySelector("img").src,
            caption: card.querySelector(".photo-caption").textContent
        };
    });

    // OPEN PHOTO
    function openPhoto(index) {
        currentPhoto = index;

        viewerImage.src = photos[currentPhoto].image;
        viewerCaption.textContent = photos[currentPhoto].caption;

        photoViewer.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    // CLOSE PHOTO
    function closePhoto() {
        photoViewer.classList.remove("active");
        document.body.style.overflow = "";
    }

    // NEXT PHOTO
    function nextPhoto() {
        currentPhoto = (currentPhoto + 1) % photos.length;
        openPhoto(currentPhoto);
    }

    // PREVIOUS PHOTO
    function previousPhoto() {
        currentPhoto =
            (currentPhoto - 1 + photos.length) % photos.length;

        openPhoto(currentPhoto);
    }

    // CLICK EACH POLAROID
    photoCards.forEach(function (card, index) {
        card.addEventListener("click", function () {
            openPhoto(index);
        });
    });

    // VIEWER BUTTONS
    viewerClose.addEventListener("click", closePhoto);
    viewerNext.addEventListener("click", nextPhoto);
    viewerPrev.addEventListener("click", previousPhoto);

    // CLICK OUTSIDE THE PHOTO TO CLOSE
    photoViewer.addEventListener("click", function (event) {
        if (event.target === photoViewer) {
            closePhoto();
        }
    });

    // KEYBOARD CONTROLS
    document.addEventListener("keydown", function (event) {

        if (!photoViewer.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closePhoto();
        }

        if (event.key === "ArrowRight") {
            nextPhoto();
        }

        if (event.key === "ArrowLeft") {
            previousPhoto();
        }
    });

    console.log("Midnight Memories gallery activated! 📸");
});
// =================================
// VIDEO PAGE - MEMORY ALBUM
// =================================

const openAlbum = document.getElementById("openAlbum");
const closeAlbum = document.getElementById("closeAlbum");
const albumCover = document.getElementById("albumCover");

const spreadOne = document.getElementById("spreadOne");
const spreadTwo = document.getElementById("spreadTwo");

const previousSpread = document.getElementById("previousSpread");
const nextSpread = document.getElementById("nextSpread");
const spreadCounter = document.getElementById("spreadCounter");

const videoViewer = document.getElementById("videoViewer");
const memoryVideo = document.getElementById("memoryVideo");
const videoSource = document.getElementById("videoSource");
const videoTitle = document.getElementById("videoTitle");
const viewerClose = document.getElementById("viewerClose");

const videoParticles = document.getElementById("videoParticles");


// Create floating particles

if (videoParticles) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement("span");

        particle.classList.add("video-particle");

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.animationDuration =
            (7 + Math.random() * 6) + "s";

        videoParticles.appendChild(particle);
    }
}


// Open album

if (openAlbum && albumCover && closeAlbum) {

    openAlbum.addEventListener("click", function () {

        albumCover.classList.add("is-open");

        openAlbum.style.display = "none";
        closeAlbum.style.display = "inline-block";

    });

}


// Close album

if (closeAlbum && albumCover && openAlbum) {

    closeAlbum.addEventListener("click", function () {

        albumCover.classList.remove("is-open");

        closeAlbum.style.display = "none";
        openAlbum.style.display = "inline-block";

    });

}


// Change album spread

let currentSpread = 1;

function showSpread(number) {

    if (!spreadOne || !spreadTwo || !spreadCounter) return;

    currentSpread = number;

    spreadOne.classList.remove("active-spread");
    spreadTwo.classList.remove("active-spread");

    if (number === 1) {
        spreadOne.classList.add("active-spread");
    } else {
        spreadTwo.classList.add("active-spread");
    }

    spreadCounter.textContent = number + " / 2";

    if (previousSpread) {
        previousSpread.disabled = number === 1;
    }

    if (nextSpread) {
        nextSpread.disabled = number === 2;
    }

}


// Previous page

if (previousSpread) {

    previousSpread.addEventListener("click", function () {

        if (currentSpread > 1) {
            showSpread(currentSpread - 1);
        }

    });

}


// Next page

if (nextSpread) {

    nextSpread.addEventListener("click", function () {

        if (currentSpread < 2) {
            showSpread(currentSpread + 1);
        }

    });

}


// Open video viewer

const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const videoNumber = card.dataset.video;

        if (!videoViewer || !memoryVideo || !videoSource) return;

        videoSource.src = "videos/video" + videoNumber + ".mp4";

        videoTitle.textContent =
            "Memory No. " + videoNumber + " ♡";

        memoryVideo.load();

        videoViewer.classList.add("show-viewer");

    });

});


// Close video viewer

function closeVideoViewer() {

    if (!videoViewer || !memoryVideo) return;

    memoryVideo.pause();
    memoryVideo.removeAttribute("src");
    memoryVideo.load();

    videoViewer.classList.remove("show-viewer");

}


if (viewerClose) {

    viewerClose.addEventListener("click", closeVideoViewer);

}


// Close viewer by clicking outside the video

if (videoViewer) {

    videoViewer.addEventListener("click", function (event) {

        if (event.target === videoViewer) {
            closeVideoViewer();
        }

    });

}


// Close viewer with Escape key

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeVideoViewer();
    }

});


// Start with first spread

showSpread(1);

/* =========================================
   BIRTHDAY CAKE PAGE
   One big cake slice version
========================================= */

(function () {
    "use strict";

    const balloonScene = document.getElementById("balloonScene");
    const birthdayScene = document.getElementById("birthdayScene");

    // Stop immediately if this is not the cake page.
    if (!balloonScene || !birthdayScene) return;

    const balloons = document.querySelectorAll(".birthday-balloon");
    const balloonProgress = document.getElementById("balloonProgress");

    const cakeParticles = document.getElementById("cakeParticles");
    const cakeCandles = document.getElementById("cakeCandles");
    const birthdayCake = document.getElementById("birthdayCake");
    const cakeSlice = document.getElementById("cakeSlice");
    const slicePlate = document.getElementById("slicePlate");

    const wishStep = document.getElementById("wishStep");
    const countdownStep = document.getElementById("countdownStep");
    const cutStep = document.getElementById("cutStep");
    const finalStep = document.getElementById("finalStep");

    const wishButton = document.getElementById("wishButton");
    const cutButton = document.getElementById("cutButton");

    const countdownNumber = document.getElementById("countdownNumber");
    const countdownText = document.getElementById("countdownText");

    let poppedBalloons = 0;
    let countdownStarted = false;
    let cakeHasBeenCut = false;


    // FLOATING PARTICLES
    if (cakeParticles) {
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("span");

            particle.className = "cake-particle";
            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDelay = Math.random() * 8 + "s";
            particle.style.animationDuration = (7 + Math.random() * 6) + "s";

            cakeParticles.appendChild(particle);
        }
    }


    // CONFETTI EFFECT
    function createConfetti(x, y) {
        const confettiColors = [
            "#f6b8d2",
            "#b8d5f7",
            "#fff0ce",
            "#d9c2f4",
            "#f4a78e"
        ];

        for (let i = 0; i < 16; i++) {
            const piece = document.createElement("span");

            piece.className = "balloon-confetti";
            piece.style.left = x + "px";
            piece.style.top = y + "px";
            piece.style.background =
                confettiColors[Math.floor(Math.random() * confettiColors.length)];

            piece.style.setProperty("--dx", (Math.random() - 0.5) * 180 + "px");
            piece.style.setProperty("--dy", (Math.random() - 0.5) * 180 + "px");

            document.body.appendChild(piece);

            setTimeout(function () {
                piece.remove();
            }, 1000);
        }
    }


    // BALLOON POPPING
    balloons.forEach(function (balloon) {
        balloon.addEventListener("click", function () {
            if (balloon.classList.contains("popped")) return;

            balloon.classList.add("popped");
            balloon.disabled = true;

            poppedBalloons++;

            const rect = balloon.getBoundingClientRect();

            createConfetti(
                rect.left + rect.width / 2,
                rect.top + rect.height / 2
            );

            if (balloonProgress) {
                balloonProgress.textContent =
                    poppedBalloons + " / " + balloons.length + " balloons popped";
            }

            // Reveal the cake after all balloons are popped.
            if (poppedBalloons === balloons.length) {
                setTimeout(function () {
                    balloonScene.style.display = "none";
                    birthdayScene.classList.add("show");
                }, 650);
            }
        });
    });


    // SHOW ONLY THE CURRENT STEP
    function showStep(activeStep) {
        [wishStep, countdownStep, cutStep, finalStep].forEach(function (step) {
            if (step) step.classList.add("hidden");
        });

        if (activeStep) {
            activeStep.classList.remove("hidden");
        }
    }




    // WISH AND CANDLE COUNTDOWNS
    if (wishButton) {
        wishButton.addEventListener("click", function () {
            if (countdownStarted) return;

            countdownStarted = true;
            wishButton.disabled = true;

            showStep(countdownStep);

            let count = 5;

            countdownNumber.textContent = count;
            countdownText.textContent = "Make your wish...";

            const wishTimer = setInterval(function () {
                count--;

                if (count > 0) {
                    countdownNumber.textContent = count;

                    countdownNumber.style.animation = "none";
                    void countdownNumber.offsetWidth;
                    countdownNumber.style.animation = "";
                } else {
                    clearInterval(wishTimer);

                    countdownNumber.textContent = "0";
                    countdownText.textContent = "Your wish is made! ♡";

                    const blowButton = document.createElement("button");
                    blowButton.className = "cake-button";
                    blowButton.textContent = "Blow the Candles ✨";

                    countdownStep.appendChild(blowButton);

                    blowButton.addEventListener("click", function () {
                        blowButton.disabled = true;
                        blowButton.textContent = "Get ready...";

                        let candleCount = 3;

                        countdownNumber.textContent = candleCount;
                        countdownText.textContent = "Get ready to blow!";

                        const candleTimer = setInterval(function () {
                            candleCount--;

                            if (candleCount > 0) {
                                countdownNumber.textContent = candleCount;

                                countdownNumber.style.animation = "none";
                                void countdownNumber.offsetWidth;
                                countdownNumber.style.animation = "";
                            } else {
                                clearInterval(candleTimer);

                                countdownNumber.textContent = "0";
                                countdownText.textContent = "Blow! ✨";

                                // Flames disappear at zero.
                                if (cakeCandles) {
                                    cakeCandles.classList.add("candles-out");
                                }

                                // Remove candles after 2 seconds.
                                setTimeout(function () {
                                    if (cakeCandles) {
                                        cakeCandles.classList.add("removing-candles");

                                        setTimeout(function () {
                                            cakeCandles.remove();
                                        }, 550);
                                    }

                                    if (slicePlate) {
                                        slicePlate.classList.add("show-plate");
                                    }

                                    showStep(cutStep);

                                }, 2000);
                            }
                        }, 1000);
                    });
                }
            }, 1000);
        });
    }


    // CUT ONE BIG SLICE
    function cutTheCake() {
        if (cakeHasBeenCut) return;

        cakeHasBeenCut = true;

        if (cutButton) {
            cutButton.disabled = true;
            cutButton.textContent = "Cutting the cake...";
        }

        if (cakeSlice) {
            cakeSlice.classList.add("slice-moving");
        }

        if (birthdayCake) {
            birthdayCake.classList.add("cake-after-cut");
        }

        // Small celebratory confetti burst.
        const cakeRect = birthdayCake.getBoundingClientRect();

        createConfetti(
            cakeRect.left + cakeRect.width / 2,
            cakeRect.top + cakeRect.height / 2
        );

        // Show the final message after the slice animation.
        setTimeout(function () {
            showStep(finalStep);
        }, 1550);
    }


    if (cutButton) {
        cutButton.addEventListener("click", cutTheCake);
    }

})();

/* =========================================
   SECRET MESSAGE PAGE
   Interactive Vintage Letter
========================================= */

(function () {
    "use strict";

    const envelope = document.getElementById("secretEnvelope");
    const letter = document.getElementById("secretLetter");

    // Do nothing if this is another page.
    if (!envelope || !letter) return;

    const envelopeArea = document.querySelector(".secret-envelope-area");
    const heading = document.getElementById("secretHeading");
    const hint = document.getElementById("secretHint");
    const closeButton = document.getElementById("closeSecretLetter");
    const particles = document.getElementById("secretParticles");

    let isOpening = false;

    // Floating particles
    if (particles) {
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement("span");

            particle.className = "secret-particle";
            particle.style.left = Math.random() * 100 + "%";
            particle.style.animationDelay = Math.random() * 8 + "s";
            particle.style.animationDuration =
                (7 + Math.random() * 6) + "s";

            particles.appendChild(particle);
        }
    }

    // OPEN LETTER
    envelope.addEventListener("click", function () {

        if (isOpening || letter.classList.contains("is-readable")) {
            return;
        }

        isOpening = true;

        envelope.classList.add("is-open");
        envelope.setAttribute("aria-expanded", "true");

        if (envelopeArea) {
            envelopeArea.classList.add("is-opening");
        }

        if (hint) {
            hint.style.opacity = "0";
        }

        if (heading) {
            heading.classList.add("is-hidden");
        }

        // Flap opens, then the letter unfolds.
        setTimeout(function () {
            letter.classList.add("is-readable");

            if (envelopeArea) {
                envelopeArea.style.display = "none";
            }

            isOpening = false;

        }, 1000);
    });

    // CLOSE LETTER
    if (closeButton) {
        closeButton.addEventListener("click", function () {

            letter.classList.remove("is-readable");

            setTimeout(function () {

                if (envelopeArea) {
                    envelopeArea.style.display = "flex";
                    envelopeArea.classList.remove("is-opening");
                }

                envelope.classList.remove("is-open");
                envelope.setAttribute("aria-expanded", "false");

                if (heading) {
                    heading.classList.remove("is-hidden");
                }

                if (hint) {
                    hint.style.opacity = "1";
                }

                isOpening = false;

            }, 850);
        });
    }

})();

/* =========================================
   MEMORY UNIVERSE — COMBINED PAGE
========================================= */

(function () {
  "use strict";

  const hubPage = document.querySelector(".hub-page");
  if (!hubPage) return;

  const particleArea = document.getElementById("hubParticles");

  // Floating pink and white particles
  if (particleArea) {
    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("span");
      particle.className = "hub-particle";

      const size = Math.random() * 4 + 2;
      const duration = Math.random() * 10 + 9;
      const delay = Math.random() * 12;

      particle.style.left = Math.random() * 100 + "%";
      particle.style.width = size + "px";
      particle.style.height = size + "px";
      particle.style.animationDuration = duration + "s";
      particle.style.animationDelay = delay + "s";

      if (i % 3 === 0) {
        particle.style.background = "#ffffff";
        particle.style.boxShadow = "0 0 12px #ffffff";
      }

      particleArea.appendChild(particle);
    }
  }

  // Reveal the scrapbook cards one after another
  const cards = document.querySelectorAll(".hub-card");

  cards.forEach((card, index) => {
    card.animate(
      [
        {
          opacity: 0,
          transform: "translateY(25px) rotate(0deg)"
        },
        {
          opacity: 1,
          transform: "translateY(0) rotate(0deg)"
        }
      ],
      {
        duration: 700,
        delay: 150 + index * 130,
        easing: "ease-out",
        fill: "both"
      }
    );
  });

})();


// ===== BIRTHDAY MUSIC PLAYERS =====

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return `${min}:${String(sec).padStart(2, "0")}`;
}

const musicPlayers = [
    {
        audio: "birthdaySong",
        button: "playMusic",
        vinyl: "vinyl",
        progress: "progressBar",
        current: "currentTime",
        duration: "duration"
    },
    {
        audio: "birthdaySong2",
        button: "playMusic2",
        vinyl: "vinyl2",
        progress: "progressBar2",
        current: "currentTime2",
        duration: "duration2"
    }
];

musicPlayers.forEach((player) => {
    const audio = document.getElementById(player.audio);
    const button = document.getElementById(player.button);
    const vinyl = document.getElementById(player.vinyl);
    const progress = document.getElementById(player.progress);
    const current = document.getElementById(player.current);
    const duration = document.getElementById(player.duration);

    if (!audio || !button || !vinyl || !progress || !current || !duration) {
        console.warn("Music player elements missing:", player);
        return;
    }

    // Play / Pause
    button.addEventListener("click", async () => {
        if (audio.paused) {
            // Pause the other song first
            musicPlayers.forEach((other) => {
                const otherAudio = document.getElementById(other.audio);
                if (otherAudio && otherAudio !== audio) {
                    otherAudio.pause();
                }
            });

            try {
                await audio.play();
            } catch (error) {
                console.error("Music playback failed:", error);
            }
        } else {
            audio.pause();
        }
    });

    // When music starts
    audio.addEventListener("play", () => {
        button.textContent = "❚❚ Pause";
        vinyl.style.animationPlayState = "running";
    });

    // When music pauses
    audio.addEventListener("pause", () => {
        button.textContent = "▶ Play";
        vinyl.style.animationPlayState = "paused";
    });

    // Load song duration
    audio.addEventListener("loadedmetadata", () => {
        duration.textContent = formatTime(audio.duration);
    });

    // Update progress
    audio.addEventListener("timeupdate", () => {
        if (!Number.isFinite(audio.duration)) return;

        progress.value = (audio.currentTime / audio.duration) * 100;
        current.textContent = formatTime(audio.currentTime);
    });

    // Seek through song
    progress.addEventListener("input", () => {
        if (Number.isFinite(audio.duration)) {
            audio.currentTime = (progress.value / 100) * audio.duration;
        }
    });

    // When song ends
    audio.addEventListener("ended", () => {
        button.textContent = "▶ Play";
        vinyl.style.animationPlayState = "paused";
        progress.value = 0;
        current.textContent = "0:00";
    });
});
