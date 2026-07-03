// ==========================
// CREATE STARS
// ==========================

// Always start from the top after refresh
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

window.onload = function () {
    window.scrollTo(0, 0);
};

const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 150; i++) {

    const star = document.createElement("span");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    const size = Math.random() * 3 + 2;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay = Math.random() * 5 + "s";

    starsContainer.appendChild(star);

}

// ==========================
// ELEMENTS
// ==========================

const startBtn = document.getElementById("startBtn");
const music = document.getElementById("bgMusic");

const video1 = document.getElementById("video1");
const video2 = document.getElementById("video2");
const video3 = document.getElementById("video3");
const video4 = document.getElementById("video4");


const video1Section = document.getElementById("video1Section");
const video2Section = document.getElementById("video2Section");
const video3Section = document.getElementById("video3Section");
const video4Section = document.getElementById("video4Section");


let scrollInterval;

// ==========================
// AUTO SCROLL
// ==========================

function startScrolling() {

    clearInterval(scrollInterval);

    scrollInterval = setInterval(() => {

        window.scrollBy({
            top: 1,
            behavior: "auto"
        });

        checkVideos();

    }, 15);

}

function stopScrolling() {

    clearInterval(scrollInterval);

}

// ==========================
// CHECK VIDEO SECTIONS
// ==========================

let played1 = false;
let played2 = false;
let played3 = false;
let played4 = false;



function checkVideos() {

    if (!played1 && window.scrollY >= video1Section.offsetTop - 120) {

        played1 = true;

        playVideo(video1);

    }

    else if (!played2 && window.scrollY >= video2Section.offsetTop - 120) {

        played2 = true;

        playVideo(video2);

    }

    else if (!played3 && window.scrollY >= video3Section.offsetTop - 120) {

        played3 = true;

        playVideo(video3);


    }

    else if (!played4 && window.scrollY >= video4Section.offsetTop - 120) {

        played4 = true;
        playVideo(video4);

    }

}

// ==========================
// PLAY VIDEO
// ==========================

function playVideo(video) {

    stopScrolling();

    video.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    setTimeout(() => {

        video.muted = false;

        video.play().catch(() => {
            console.log("Autoplay blocked.");
        });

    }, 800);

    video.onended = () => {

        startScrolling();

    };

}

// ==========================
// START BUTTON
// ==========================

startBtn.addEventListener("click", () => {

    if (music) {

        music.volume = 0.4;

        music.play().catch(() => {
            console.log("Music autoplay blocked");
        });

    }

    startScrolling();

});