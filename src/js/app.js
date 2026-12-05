
import { Background } from "../components/Background.js";
import { Countdown } from "../components/Countdown.js";

import {
    OpeningPhotos,
    initializeOpeningPhotos
} from "../components/OpeningPhotos.js";

import {
    LoveLetter,
    initializeLoveLetter
} from "../components/LoveLetter.js";

import {
    MemoriesGallery,
    initializeMemoriesGallery
} from "../components/MemoriesGallery.js";

import {
    MusicPlayer,
    initializeMusicPlayer
} from "../components/MusicPlayer.js";

import {
    BirthdayCelebration,
    initializeBirthdayCelebration
} from "../components/BirthdayCelebration.js";

import {
    isUnlocked,
    getCountdownParts
} from "./time-lock.js";


let countdownInterval = null;


/* =========================================
   STAGE 3 - COUNTDOWN
========================================= */

function updateCountdown() {
    const countdown = getCountdownParts();

    const days = document.getElementById("countdown-days");
    const hours = document.getElementById("countdown-hours");
    const minutes = document.getElementById("countdown-minutes");
    const seconds = document.getElementById("countdown-seconds");

    if (!days || !hours || !minutes || !seconds) {
        return;
    }

    days.textContent = String(countdown.days).padStart(2, "0");
    hours.textContent = String(countdown.hours).padStart(2, "0");
    minutes.textContent = String(countdown.minutes).padStart(2, "0");
    seconds.textContent = String(countdown.seconds).padStart(2, "0");
}


/* =========================================
   LOCKED PAGE
========================================= */

function renderLockedPage(app) {
    app.innerHTML = `
        ${Background()}

        <main class="locked-page">

            <section class="locked-content">

                <div class="locked-decoration" aria-hidden="true">
                    ♡
                </div>

                <span class="section-eyebrow">
                    A LITTLE SURPRISE FOR YOU
                </span>

                <h1 class="locked-title">
                    Something
                    <span>Special</span>
                    is Waiting
                </h1>

                <p class="locked-description">
                    There is a little surprise waiting
                    for you. Just a little more time
                    until the special moment arrives.
                </p>

                <div class="countdown-wrapper">
                    ${Countdown()}
                </div>

                <p class="locked-date">
                    6 December 2026 · 00:00 WIB
                </p>

                <div class="locked-footer">
                    Made with love <span>♡</span>
                </div>

            </section>

        </main>
    `;

    updateCountdown();

    countdownInterval = setInterval(() => {
        if (isUnlocked()) {
            clearInterval(countdownInterval);
            countdownInterval = null;

            renderApp();
            return;
        }

        updateCountdown();
    }, 1000);
}


/* =========================================
   UNLOCKED PAGE

   STAGE 4  - WELCOME SCREEN
   STAGE 5  - LOVE LETTER
   STAGE 6  - MEMORIES GALLERY
   STAGE 7  - INTERACTIVE MEMORIES
   STAGE 8A - BACKGROUND MUSIC
   STAGE 8B - BIRTHDAY CELEBRATION
========================================= */

function renderUnlockedPage(app) {
    app.innerHTML = `

        ${Background()}


        <!-- STAGE 8A: BACKGROUND MUSIC -->

        ${MusicPlayer()}


        <main class="main-page">


            <!-- =================================
                 STAGE 4: WELCOME SCREEN
            ================================== -->

            <section
                class="welcome-section"
                id="welcome"
            >

                <div class="welcome-content">

                    <span class="section-eyebrow">
                        A SPECIAL DAY FOR SOMEONE SPECIAL
                    </span>

                    <h1 class="welcome-title">
                        Our Memories
                        <span>♡</span>
                    </h1>

                    <p class="welcome-description">
                        A little collection of moments,
                        stories, and memories that
                        deserve to be remembered.
                    </p>

                    <div class="welcome-divider">
                        <span>♡</span>
                    </div>

                    <p class="welcome-subtitle">
                        This little space is made just for you.
                    </p>

                </div>


                <div class="opening-photos-wrapper">
                    ${OpeningPhotos()}
                </div>


                <a
                    href="#love-letter"
                    class="welcome-scroll-button"
                >
                    Discover Our Story
                    <span aria-hidden="true">↓</span>
                </a>

            </section>


            <!-- =================================
                 STAGE 5: LOVE LETTER
            ================================== -->

            ${LoveLetter()}


            <!-- =================================
                 STAGE 6 & 7:
                 MEMORIES GALLERY
                 INTERACTIVE MEMORIES
            ================================== -->

            ${MemoriesGallery()}


            <!-- =================================
                 STAGE 8B:
                 BIRTHDAY CELEBRATION
            ================================== -->

            ${BirthdayCelebration()}


        </main>
    `;


    /* =========================================
       INITIALIZE ALL COMPONENTS
    ========================================= */

    // Stage 4
    initializeOpeningPhotos();

    // Stage 5
    initializeLoveLetter();

    // Stage 6 & 7
    initializeMemoriesGallery();

    // Stage 8A
    initializeMusicPlayer();

    // Stage 8B
    initializeBirthdayCelebration();


    console.log("All unlocked components initialized.");
}


/* =========================================
   MAIN APPLICATION
========================================= */

export function renderApp() {

    const app = document.getElementById("app");


    if (!app) {
        console.error("Element #app tidak ditemukan.");
        return;
    }


    // Bersihkan countdown sebelumnya jika ada.

    if (countdownInterval !== null) {
        clearInterval(countdownInterval);
        countdownInterval = null;
    }


    // Periksa status Birthday Time Lock.

    if (isUnlocked()) {

        renderUnlockedPage(app);

    } else {

        renderLockedPage(app);

    }


    console.log("Our Memories application initialized.");
}
