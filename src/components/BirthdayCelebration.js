
export function BirthdayCelebration() {
    return `
        <section
            class="birthday-section"
            id="birthday-celebration"
        >

            <div class="birthday-background-hearts" aria-hidden="true">
                <span>♡</span>
                <span>♡</span>
                <span>♡</span>
                <span>♡</span>
                <span>♡</span>
                <span>♡</span>
            </div>

            <div class="birthday-content">

                <span class="birthday-eyebrow">
                    TODAY IS ALL ABOUT YOU
                </span>

                <h2 class="birthday-title">
                    Happy Birthday
                    <span>Sayang ♡</span>
                </h2>

                <p class="birthday-description">
                    Today is a celebration of you,
                    your beautiful soul, and all the
                    happiness you bring into this world.
                </p>

                <div class="birthday-cake-wrapper">

                    <div class="birthday-cake">

                        <div class="cake-candles">

                            <div class="candle">
                                <div class="candle-flame"></div>
                            </div>

                            <div class="candle">
                                <div class="candle-flame"></div>
                            </div>

                            <div class="candle">
                                <div class="candle-flame"></div>
                            </div>

                        </div>

                        <div class="cake-top"></div>
                        <div class="cake-middle"></div>
                        <div class="cake-bottom"></div>

                        <div class="cake-plate"></div>

                    </div>

                </div>

                <p class="birthday-wish">
                    Make a wish and let your dreams
                    find their way to you.
                </p>

                <button
                    type="button"
                    class="birthday-wish-button"
                    id="birthday-wish-button"
                >
                    Tiup Lilinnya
                    <span aria-hidden="true">♡</span>
                </button>

                <div
                    class="birthday-final-message"
                    id="birthday-final-message"
                    aria-live="polite"
                    hidden
                >
                    <h3>May All Your Wishes Come True ♡</h3>

                    <p>
                        I hope your days are always filled
                        with love, laughter, and happiness.
                    </p>
                </div>

            </div>

            <div
                class="birthday-confetti"
                id="birthday-confetti"
                aria-hidden="true"
            ></div>

        </section>
    `;
}


export function initializeBirthdayCelebration() {
    const button = document.getElementById("birthday-wish-button");
    const message = document.getElementById("birthday-final-message");
    const confettiContainer = document.getElementById("birthday-confetti");

    if (!button || !message || !confettiContainer) {
        console.error("Birthday Celebration elements tidak ditemukan.");
        return;
    }

    let celebrated = false;

    button.addEventListener("click", () => {
        if (celebrated) return;

        celebrated = true;

        // Padamkan lilin satu per satu berurutan seperti ditiup
        const flames = document.querySelectorAll(".candle-flame");

        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.classList.add("flame-extinguished");
            }, index * 180);
        });

        // Tampilkan pesan setelah semua lilin padam
        const allExtinguishedDelay = flames.length * 180 + 400;

        setTimeout(() => {
            message.hidden = false;
        }, allExtinguishedDelay);

        button.textContent = "Wish Made ♡";
        button.disabled = true;

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 70; i++) {
            const piece = document.createElement("span");

            piece.className = "confetti-piece";

            piece.style.left = `${Math.random() * 100}%`;
            piece.style.animationDelay = `${Math.random() * 2}s`;
            piece.style.animationDuration = `${2 + Math.random() * 3}s`;
            piece.style.setProperty(
                "--confetti-rotation",
                `${Math.random() * 360}deg`
            );

            fragment.appendChild(piece);
        }

        confettiContainer.appendChild(fragment);

        console.log("Birthday celebration activated.");
    });
}
