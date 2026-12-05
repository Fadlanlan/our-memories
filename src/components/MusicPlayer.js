
const MUSIC_PATH = `${import.meta.env.BASE_URL}audio/romantic-music.mp3`;

const DEFAULT_VOLUME = 0.7;
const VOLUME_KEY = "our-memories-music-volume-v1";

/* =========================================
   MUSIC PLAYER COMPONENT
========================================= */

export function MusicPlayer() {
    return `
        <div class="music-player" id="music-player">

            <audio
                id="background-music"
                src="${MUSIC_PATH}"
                loop
                preload="auto"
            ></audio>

            <div class="music-player-info">
                <span class="music-player-icon" aria-hidden="true">
                    ♫
                </span>

                <div class="music-player-text">
                    <span class="music-player-title">
                        Our Special Song
                    </span>

                    <span
                        class="music-player-status"
                        id="music-status"
                        aria-live="polite"
                    >
                        Menyiapkan musik...
                    </span>
                </div>
            </div>

            <div class="music-player-controls">

                <button
                    type="button"
                    class="music-toggle-button"
                    id="music-toggle"
                    aria-label="Putar musik"
                    aria-pressed="false"
                >
                    <span id="music-toggle-icon" aria-hidden="true">
                        ▶
                    </span>
                </button>

                <div class="music-volume-control">
                    <span aria-hidden="true">♪</span>

                    <input
                        type="range"
                        id="music-volume"
                        min="0"
                        max="100"
                        value="70"
                        aria-label="Volume musik"
                    >

                    <span id="music-volume-value">70%</span>
                </div>

            </div>

        </div>
    `;
}

/* =========================================
   INITIALIZE MUSIC PLAYER
========================================= */

export function initializeMusicPlayer() {

    const audio = document.getElementById("background-music");
    const toggleButton = document.getElementById("music-toggle");
    const toggleIcon = document.getElementById("music-toggle-icon");
    const status = document.getElementById("music-status");
    const volumeInput = document.getElementById("music-volume");
    const volumeValue = document.getElementById("music-volume-value");

    if (
        !audio ||
        !toggleButton ||
        !toggleIcon ||
        !status ||
        !volumeInput ||
        !volumeValue
    ) {
        console.error("Music Player elements tidak ditemukan.");
        return;
    }

    /* LOAD SAVED VOLUME */

    let savedVolume = DEFAULT_VOLUME;

    try {
        const storedVolume = localStorage.getItem(VOLUME_KEY);

        if (storedVolume !== null) {
            const parsedVolume = Number(storedVolume);

            if (
                Number.isFinite(parsedVolume) &&
                parsedVolume >= 0 &&
                parsedVolume <= 1
            ) {
                savedVolume = parsedVolume;
            }
        }
    } catch (error) {
        console.warn("Pengaturan volume tidak dapat dibaca.", error);
    }

    audio.volume = savedVolume;

    volumeInput.value = String(Math.round(savedVolume * 100));
    volumeValue.textContent = `${volumeInput.value}%`;

    /* UPDATE PLAYER DISPLAY */

    function updatePlayerState(isPlaying) {

        toggleIcon.textContent = isPlaying ? "Ⅱ" : "▶";

        toggleButton.setAttribute(
            "aria-label",
            isPlaying ? "Jeda musik" : "Putar musik"
        );

        toggleButton.setAttribute(
            "aria-pressed",
            String(isPlaying)
        );

        status.textContent = isPlaying
            ? "Sedang diputar"
            : "Musik dijeda";

        document
            .getElementById("music-player")
            ?.classList.toggle("is-playing", isPlaying);
    }

    /* PLAY MUSIC */

    async function playMusic() {

        try {
            await audio.play();
            updatePlayerState(true);
            return true;

        } catch (error) {
            updatePlayerState(false);

            console.warn("Musik belum dapat diputar:", error);

            return false;
        }
    }

    /* AUTOMATIC PLAYBACK FALLBACK */

    let interactionStarted = false;

    async function startAfterInteraction() {

        if (interactionStarted || !audio.paused) {
            return;
        }

        interactionStarted = true;

        const success = await playMusic();

        if (!success) {
            status.textContent = "Tekan tombol untuk memutar musik";
        }

        document.removeEventListener("click", startAfterInteraction);
        document.removeEventListener("touchstart", startAfterInteraction);
        document.removeEventListener("keydown", startAfterInteraction);
    }

    /* TRY AUTOPLAY */

    document.addEventListener("click", startAfterInteraction);
    document.addEventListener("touchstart", startAfterInteraction);
    document.addEventListener("keydown", startAfterInteraction);

    playMusic().then((success) => {

        if (!success) {
            status.textContent = "Sentuh halaman untuk memutar musik";
        }

    });

    /* PLAY / PAUSE BUTTON */

    toggleButton.addEventListener("click", async () => {

        if (audio.paused) {
            await playMusic();
        } else {
            audio.pause();
            updatePlayerState(false);
        }

    });

    /* VOLUME CONTROL */

    volumeInput.addEventListener("input", () => {

        const volume = Number(volumeInput.value) / 100;

        audio.volume = volume;

        volumeValue.textContent = `${volumeInput.value}%`;

        try {
            localStorage.setItem(VOLUME_KEY, String(volume));
        } catch (error) {
            console.warn("Pengaturan volume tidak dapat disimpan.", error);
        }

    });

    /* AUDIO EVENTS */

    audio.addEventListener("play", () => {
        updatePlayerState(true);
    });

    audio.addEventListener("pause", () => {
        updatePlayerState(false);
    });

    audio.addEventListener("ended", () => {
        updatePlayerState(false);
    });

    audio.addEventListener("error", () => {

        updatePlayerState(false);

        status.textContent = "File musik tidak ditemukan";

        console.error("Audio gagal dimuat:", MUSIC_PATH);

    });

    /* MOBILE EXPAND / COLLAPSE */

    const player = document.getElementById("music-player");

    function isMobile() {
        return window.matchMedia("(max-width: 600px)").matches;
    }

    // Klik pada ikon musik (bukan tombol play) untuk expand/collapse
    const playerIcon = player.querySelector(".music-player-icon");

    if (playerIcon) {
        playerIcon.style.cursor = "pointer";
        playerIcon.setAttribute("title", "Buka / tutup player");

        playerIcon.addEventListener("click", () => {
            if (!isMobile()) return;
            player.classList.toggle("is-expanded");
        });
    }

    // Tutup otomatis saat klik di luar player (mobile)
    document.addEventListener("click", (e) => {
        if (!isMobile()) return;
        if (!player.contains(e.target)) {
            player.classList.remove("is-expanded");
        }
    });

    console.log("Music Player initialized.");
}
