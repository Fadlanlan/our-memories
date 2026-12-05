
const BASE_URL = import.meta.env.BASE_URL;

const openingPhotos = [
    {
        src: `${BASE_URL}assets/image/opening/opening-1.jpeg`,
        alt: "Sebuah kenangan indah",
        caption: "A little moment to remember",
        rotation: "-5deg",
    },
    {
        src: `${BASE_URL}assets/image/opening/opening-2.jpeg`,
        alt: "Kenangan yang berharga",
        caption: "One of my favorite days",
        rotation: "4deg",
    },
    {
        src: `${BASE_URL}assets/image/opening/opening-3.jpeg`,
        alt: "Momen kebersamaan",
        caption: "A memory worth keeping",
        rotation: "-3deg",
    },
    {
        src: `${BASE_URL}assets/image/opening/opening-4.jpeg`,
        alt: "Satu cerita yang indah",
        caption: "And many more to come",
        rotation: "5deg",
    },
];

export function OpeningPhotos() {
    return `
        <div class="opening-photos">
            ${openingPhotos.map((photo, index) => `
                <figure
                    class="polaroid-card polaroid-${index + 1}"
                    style="--photo-rotation: ${photo.rotation}"
                >
                    <div class="polaroid-image">
                        <img
                            src="${photo.src}"
                            alt="${photo.alt}"
                            loading="eager"
                        >
                        <span class="photo-placeholder" aria-hidden="true">
                            ♡
                        </span>
                    </div>
                    <figcaption>${photo.caption}</figcaption>
                </figure>
            `).join("")}
        </div>
    `;
}

export function initializeOpeningPhotos() {
    document.querySelectorAll(".polaroid-card img").forEach((image) => {
        const handleImageError = () => {
            image.closest(".polaroid-card")?.classList.add("image-missing");
        };

        image.addEventListener("error", handleImageError, { once: true });

        if (image.complete && image.naturalWidth === 0) {
            handleImageError();
        }
    });
}
