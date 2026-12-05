
export function LoveLetter() {
    return `
        <section class="love-letter-section" id="love-letter">

            <div class="letter-heading">
                <p class="letter-eyebrow">A little message from my heart</p>

                <h2 class="letter-title">
                    A Letter for You
                    <span>♡</span>
                </h2>

                <p class="letter-description">
                    Ada sesuatu yang ingin kusampaikan.
                    Bukalah surat kecil ini.
                </p>
            </div>

            <div class="envelope-wrapper" id="envelope-wrapper">

                <div class="envelope-scene">

                    <div class="letter-paper">
                        <div class="letter-paper-content">

                            <p class="letter-date">
                                December 6, 2026
                            </p>

                            <h3>To My Favorite Person ♡</h3>

                            <p>
                               selamat ulang tahun yaa sayangg akuu,
                               saat pertama kita berjumpa aku tidak pernah terfikirkan bahwa kita akan bersama 
                               seperti saat ini namun tuhan menjumpai kita dalam keadaan sama sama rapuh, 
                               mungkin itu sebab kita di pertemukan
                            </p>

                            <p>
                                sekarang umur kita udah berbeda, 
                                namun aku akan selalu bersamamu, menyayangi dan melindungi mu sayang,
                                mungkin aku belum sempurna masih banyak hal yang perlu ku pelajari tentang mu dan aku juga bukan cinta pertamamu, 
                                namun aku berjanji dan yakin padamu dan juga pada diriku bahwa kau lah cinta pertama dan terakhir ku
                            </p>

                            <p>
                                 maaf juga ya aku sering cemburu 
                                 dengan hal hal yang tidak seharusnya ku cemburukan
                            </p>

                            <p>
                                aku belum pernah merasakan cinta dari perempuan selain keluargaku
                                 dan kau lah Wanita pertama yang memberikan ku cinta selain keluarga ku
                            </p>

                            <p>
                               makasih yaa sayang telah memberikan ku cinta ini,
                                aku selalu mencintaimu dan mendo'akanmu terus kuat dan sehat selalu,
                                aku yakin dan percaya padamu bahwa kau itu hebat dan kuat sayang
                            </p>

                            <p class="letter-closing">
                                i will always love you,
                                <span>i want to love you forever ♡</span>
                            </p>

                        </div>
                    </div>

                    <div class="envelope">
                        <div class="envelope-back"></div>
                        <div class="envelope-pocket"></div>
                        <div class="envelope-flap"></div>

                        <div class="envelope-seal" aria-hidden="true">
                            ♡
                        </div>
                    </div>

                </div>

                <button
                    type="button"
                    class="envelope-open-button"
                    id="open-letter-button"
                    aria-expanded="false"
                    aria-controls="envelope-wrapper"
                >
                    <span class="envelope-button-text">
                        Open My Letter
                    </span>
                    <span aria-hidden="true">♡</span>
                </button>

            </div>

            <div class="letter-next" id="letter-next">
                <p>
                    I hope these words make you smile.
                </p>

                <a href="#memories-preview" class="letter-next-button">
                    Continue to Our Memories
                    <span aria-hidden="true">♡</span>
                </a>
            </div>

        </section>

        <section class="memories-preview" id="memories-preview">
            <p class="memories-preview-label">
                The story continues
            </p>
            <h2>Our Beautiful Memories ♡</h2>
            <p>
                Masih ada banyak kenangan yang ingin
                kutunjukkan kepadamu.
            </p>
        </section>
    `;
}

export function initializeLoveLetter() {
    const wrapper = document.querySelector("#envelope-wrapper");
    const button = document.querySelector("#open-letter-button");

    if (!wrapper || !button) return;

    button.addEventListener("click", () => {
        const isOpen = wrapper.classList.toggle("is-open");

        button.setAttribute("aria-expanded", String(isOpen));

        const buttonText = button.querySelector(".envelope-button-text");

        if (buttonText) {
            buttonText.textContent = isOpen
                ? "Close My Letter"
                : "Open My Letter";
        }
    });
}
