
import { MemoryTimeline } from "./MemoryTimeline.js";

const BASE_URL = import.meta.env.BASE_URL;

const FAVORITES_KEY = "our-memories-favorites-v1";

const memories = [
    {
        id: 1,
        src: `${BASE_URL}assets/image/memories/memory-1.jpeg`,
        title: "A Beautiful Beginning",
        caption: "Every story has a beginning.",
        story: "Sebuah awal dari cerita yang menyimpan banyak kenangan indah. Momen sederhana yang menjadi bagian penting dari perjalanan kita."
    },
    {
        id: 2,
        src: `${BASE_URL}assets/image/memories/memory-2.jpeg`,
        title: "Little Moments",
        caption: "Small moments, big memories.",
        story: "Terkadang kebahagiaan hadir dari hal-hal kecil. Momen sederhana seperti ini menjadi sesuatu yang selalu ingin dikenang."
    },
    {
        id: 3,
        src: `${BASE_URL}assets/image/memories/memory-3.jpeg`,
        title: "A Day to Remember",
        caption: "One day, one beautiful memory.",
        story: "Hari yang mungkin terlihat biasa, tetapi memiliki cerita tersendiri. Setiap detailnya menjadi bagian dari kenangan yang berharga."
    },
    {
        id: 4,
        src: `${BASE_URL}assets/image/memories/memory-4.jpeg`,
        title: "Sweet Memories",
        caption: "A memory worth keeping.",
        story: "Ada banyak hal yang membuat sebuah momen terasa spesial. Salah satunya adalah kenangan yang tercipta tanpa perlu direncanakan."
    },
    {
        id: 5,
        src: `${BASE_URL}assets/image/memories/memory-5.jpeg`,
        title: "Happiness",
        caption: "Your smile makes it special.",
        story: "Senyum dan kebahagiaan sederhana yang membuat sebuah foto memiliki cerita lebih dari sekadar gambar."
    },
    {
        id: 6,
        src: `${BASE_URL}assets/image/memories/memory-6.jpeg`,
        title: "Unforgettable",
        caption: "Some moments stay forever.",
        story: "Ada kenangan yang tidak mudah dilupakan. Momen ini menjadi salah satu cerita yang ingin disimpan baik-baik."
    },
    {
        id: 7,
        src: `${BASE_URL}assets/image/memories/memory-7.jpeg`,
        title: "Together",
        caption: "Better moments together.",
        story: "Kebersamaan membuat hal sederhana terasa lebih bermakna. Semoga selalu ada cerita baik yang bisa dikenang."
    },
    {
        id: 8,
        src: `${BASE_URL}assets/image/memories/memory-8.jpeg`,
        title: "A Special Moment",
        caption: "A little piece of happiness.",
        story: "Satu momen spesial yang menjadi bagian dari kumpulan cerita kita. Tidak harus sempurna untuk menjadi kenangan yang indah."
    },
    {
        id: 9,
        src: `${BASE_URL}assets/image/memories/memory-9.jpeg`,
        title: "Beautiful Days",
        caption: "Collecting beautiful days.",
        story: "Hari-hari yang menyenangkan selalu punya tempat tersendiri dalam ingatan. Foto ini menjadi pengingat kecil tentangnya."
    },
    {
        id: 10,
        src: `${BASE_URL}assets/image/memories/memory-10.jpeg`,
        title: "Our Story",
        caption: "Another page of our story.",
        story: "Setiap foto adalah halaman kecil dari sebuah cerita. Masih banyak halaman lain yang menunggu untuk diisi."
    },
    {
        id: 11,
        src: `${BASE_URL}assets/image/memories/memory-11.jpeg`,
        title: "Forever Remembered",
        caption: "Keep this moment close.",
        story: "Kenangan ini mungkin sudah berlalu, tetapi cerita dan perasaan baik di dalamnya tetap layak untuk dikenang."
    },
    {
        id: 12,
        src: `${BASE_URL}assets/image/memories/memory-12.jpeg`,
        title: "More Stories Ahead",
        caption: "The best is yet to come.",
        story: "Dua belas foto, banyak cerita, dan masih banyak momen indah yang mungkin akan hadir di masa depan."
    }
];

function getFavorites() {
    try {
        const stored = JSON.parse(
            localStorage.getItem(FAVORITES_KEY) || "[]"
        );

        if (!Array.isArray(stored)) {
            return [];
        }

        return stored.filter(id =>
            memories.some(memory => memory.id === id)
        );
    } catch {
        return [];
    }
}

function saveFavorites(favorites) {
    try {
        localStorage.setItem(
            FAVORITES_KEY,
            JSON.stringify(favorites)
        );
    } catch (error) {
        console.warn("Favorites could not be saved:", error);
    }
}

function createMemoryCard(memory, favorites) {
    const isFavorite = favorites.includes(memory.id);

    return `
        <article class="memory-card" data-memory-card="${memory.id}">
            <div class="memory-photo-frame">

                <span class="memory-tape" aria-hidden="true"></span>

                <button
                    type="button"
                    class="memory-favorite-button ${isFavorite ? "is-favorite" : ""}"
                    data-favorite="${memory.id}"
                    aria-label="${isFavorite ? "Hapus dari favorit" : "Tambahkan ke favorit"}"
                    aria-pressed="${isFavorite}"
                >
                    <span aria-hidden="true">♥</span>
                </button>

                <button
                    type="button"
                    class="memory-photo-button"
                    data-detail="${memory.id}"
                    aria-label="Lihat cerita ${memory.title}"
                >
                    <img
                        src="${memory.src}"
                        alt="${memory.title}"
                        loading="lazy"
                    >
                </button>

                <div class="memory-card-caption">
                    <span class="memory-card-number">
                        MEMORY ${String(memory.id).padStart(2, "0")}
                    </span>

                    <h3>${memory.title}</h3>
                    <p>${memory.caption}</p>
                </div>

                <button
                    type="button"
                    class="memory-detail-button"
                    data-detail="${memory.id}"
                >
                    Read the story <span aria-hidden="true">♡</span>
                </button>

            </div>
        </article>
    `;
}

export function MemoriesGallery() {
    const favorites = getFavorites();

    return `
        <section id="memories-gallery" class="memories-section">

            <div class="memories-container">

                <div class="memories-heading">
                    <span class="section-eyebrow">
                        A COLLECTION OF MOMENTS
                    </span>

                    <h2>
                        Our Beautiful
                        <span>Memories</span>
                    </h2>

                    <p>
                        Every picture tells a story.
                        Every story holds a memory.
                    </p>
                </div>

                <div class="scrapbook-intro">
                    <span class="scrapbook-sticker sticker-one">♡</span>
                    <span class="scrapbook-sticker sticker-two">✦</span>

                    <p>
                        A little scrapbook filled with
                        moments I never want to forget.
                    </p>
                </div>

                <div class="favorite-summary">
                    <div class="favorite-summary-icon" aria-hidden="true">
                        ♥
                    </div>

                    <div>
                        <span class="favorite-summary-label">
                            Favorite memories
                        </span>

                        <strong id="favorite-count">
                            ${favorites.length}
                        </strong>
                    </div>

                    <span class="favorite-summary-note">
                        saved with love
                    </span>
                </div>

                <div class="favorites-filter" role="group" aria-label="Filter memories">

                    <button
                        type="button"
                        class="memory-filter-button is-active"
                        data-filter="all"
                        aria-pressed="true"
                    >
                        All Memories
                    </button>

                    <button
                        type="button"
                        class="memory-filter-button"
                        data-filter="favorites"
                        aria-pressed="false"
                    >
                        <span aria-hidden="true">♥</span>
                        Favorites
                    </button>

                </div>

                <div class="memories-grid" id="memories-grid">
                    ${memories.map(memory =>
                        createMemoryCard(memory, favorites)
                    ).join("")}
                </div>

                <p
                    class="favorites-empty"
                    id="favorites-empty"
                    hidden
                >
                    Belum ada kenangan favorit.
                    Tekan ikon hati pada foto yang kamu sukai ♡
                </p>

                <div class="memories-ending">
                    <span aria-hidden="true">♡</span>
                    <p>
                        These moments are little pieces of happiness.
                    </p>
                    <span aria-hidden="true">♡</span>
                </div>

                ${MemoryTimeline()}

            </div>

            <div
                class="memory-detail-modal"
                id="memory-detail-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="memory-detail-title"
                aria-hidden="true"
                hidden
            >
                <div class="memory-modal-backdrop" data-close-modal></div>

                <div class="memory-modal-content">

                    <button
                        type="button"
                        class="memory-modal-close"
                        data-close-modal
                        aria-label="Tutup detail kenangan"
                    >
                        &times;
                    </button>

                    <div class="memory-modal-image-wrapper">
                        <img
                            id="memory-detail-image"
                            src=""
                            alt=""
                        >
                    </div>

                    <div class="memory-modal-text">

                        <span class="section-eyebrow">
                            A MEMORY TO KEEP
                        </span>

                        <h2 id="memory-detail-title"></h2>

                        <p
                            class="memory-detail-caption"
                            id="memory-detail-caption"
                        ></p>

                        <p
                            class="memory-detail-story"
                            id="memory-detail-story"
                        ></p>

                        <button
                            type="button"
                            class="memory-modal-favorite"
                            id="memory-modal-favorite"
                        >
                            <span aria-hidden="true">♥</span>
                            <span id="memory-modal-favorite-text">
                                Add to Favorites
                            </span>
                        </button>

                    </div>
                </div>
            </div>

        </section>
    `;
}

export function initializeMemoriesGallery() {
    const section = document.querySelector(".memories-section");

    if (!section) return;

    const favoriteCount = section.querySelector("#favorite-count");
    const grid = section.querySelector("#memories-grid");
    const emptyMessage = section.querySelector("#favorites-empty");

    const modal = section.querySelector("#memory-detail-modal");
    const modalImage = section.querySelector("#memory-detail-image");
    const modalTitle = section.querySelector("#memory-detail-title");
    const modalCaption = section.querySelector("#memory-detail-caption");
    const modalStory = section.querySelector("#memory-detail-story");

    const modalFavorite = section.querySelector("#memory-modal-favorite");
    const modalFavoriteText = section.querySelector("#memory-modal-favorite-text");
    // Pindahkan modal ke body agar tidak terpotong oleh container galeri.
document.body.appendChild(modal);

    let favorites = getFavorites();
    let currentFilter = "all";
    let activeMemoryId = null;
    let lastFocusedElement = null;

    function updateFavoriteButtons() {
        section.querySelectorAll("[data-favorite]").forEach(button => {
            const id = Number(button.dataset.favorite);
            const isFavorite = favorites.includes(id);

            button.classList.toggle("is-favorite", isFavorite);
            button.setAttribute("aria-pressed", String(isFavorite));

            button.setAttribute(
                "aria-label",
                isFavorite
                    ? "Hapus dari favorit"
                    : "Tambahkan ke favorit"
            );
        });
    }

    function updateFavoriteCount() {
        favoriteCount.textContent = favorites.length;
    }

    function updateModalFavoriteButton() {
        if (activeMemoryId === null) return;

        const isFavorite = favorites.includes(activeMemoryId);

        modalFavorite.classList.toggle("is-favorite", isFavorite);

        modalFavoriteText.textContent = isFavorite
            ? "Remove from Favorites"
            : "Add to Favorites";
    }

    function updateDisplay() {
        updateFavoriteButtons();
        updateFavoriteCount();
        updateModalFavoriteButton();

        section.querySelectorAll("[data-memory-card]").forEach(card => {
            const id = Number(card.dataset.memoryCard);

            const shouldShow =
                currentFilter === "all" ||
                favorites.includes(id);

            card.hidden = !shouldShow;
        });

        const noFavorites =
            currentFilter === "favorites" &&
            favorites.length === 0;

        emptyMessage.hidden = !noFavorites;
    }

    function toggleFavorite(id) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(item => item !== id);
        } else {
            favorites.push(id);
        }

        saveFavorites(favorites);
        updateDisplay();
    }

    function setFilter(filter) {
        currentFilter = filter;

        section.querySelectorAll("[data-filter]").forEach(button => {
            const isActive = button.dataset.filter === filter;

            button.classList.toggle("is-active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });

        updateDisplay();
    }

    function openDetail(id, trigger) {
        const memory = memories.find(item => item.id === id);

        if (!memory) return;

        activeMemoryId = id;
        lastFocusedElement = trigger || document.activeElement;

        modalImage.src = memory.src;
        modalImage.alt = memory.title;

        modalTitle.textContent = memory.title;
        modalCaption.textContent = memory.caption;
        modalStory.textContent = memory.story;

        updateModalFavoriteButton();

        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");

        document.body.classList.add("memory-modal-active");

        modal.querySelector(".memory-modal-close").focus();
    }

    function closeDetail() {
        if (modal.hidden) return;

        modal.hidden = true;
        modal.setAttribute("aria-hidden", "true");

        document.body.classList.remove("memory-modal-active");

        activeMemoryId = null;

        if (lastFocusedElement && document.contains(lastFocusedElement)) {
            lastFocusedElement.focus();
        }
    }

    grid.addEventListener("click", event => {
        const favoriteButton = event.target.closest("[data-favorite]");
        const detailButton = event.target.closest("[data-detail]");

        if (favoriteButton) {
            const id = Number(favoriteButton.dataset.favorite);
            toggleFavorite(id);
            return;
        }

        if (detailButton) {
            const id = Number(detailButton.dataset.detail);
            openDetail(id, detailButton);
        }
    });

    section.querySelectorAll("[data-filter]").forEach(button => {
        button.addEventListener("click", () => {
            setFilter(button.dataset.filter);
        });
    });

    modal.addEventListener("click", event => {
        if (event.target.closest("[data-close-modal]")) {
            closeDetail();
        }
    });

    modalFavorite.addEventListener("click", () => {
        if (activeMemoryId !== null) {
            toggleFavorite(activeMemoryId);
        }
    });

    document.addEventListener("keydown", event => {
        if (modal.hidden) return;

        if (event.key === "Escape") {
            closeDetail();
        }
    });

    updateDisplay();
}
