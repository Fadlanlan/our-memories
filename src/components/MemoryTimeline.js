
const timelineItems = [
    {
        number: "01",
        title: "A Beautiful Beginning",
        description: "Setiap cerita indah selalu memiliki awal. Di sinilah salah satu kenangan kita dimulai."
    },
    {
        number: "02",
        title: "Little Moments",
        description: "Momen sederhana yang mungkin terlihat biasa, tetapi menyimpan cerita tersendiri."
    },
    {
        number: "03",
        title: "Days to Remember",
        description: "Hari-hari yang meninggalkan kesan dan menjadi bagian dari perjalanan kita."
    },
    {
        number: "04",
        title: "A Special Memory",
        description: "Salah satu kenangan yang selalu menyenangkan untuk diingat kembali."
    },
    {
        number: "05",
        title: "Unforgettable Moments",
        description: "Ada banyak hal kecil yang membuat perjalanan ini terasa istimewa."
    },
    {
        number: "06",
        title: "More Stories Ahead",
        description: "Semoga masih ada banyak cerita indah yang menunggu untuk kita tulis."
    }
];

export function MemoryTimeline() {
    return `
        <section class="memory-timeline-section" id="memory-timeline">

            <div class="timeline-heading">
                <p class="timeline-eyebrow">
                    Every moment has a story
                </p>

                <h2 class="timeline-title">
                    Our Little Journey
                    <span>♡</span>
                </h2>

                <p class="timeline-description">
                    Beberapa bagian kecil dari perjalanan
                    yang ingin selalu kuingat.
                </p>
            </div>

            <div class="memory-timeline">

                ${timelineItems.map((item) => `
                    <article class="timeline-item">

                        <div class="timeline-marker">
                            <span>${item.number}</span>
                        </div>

                        <div class="timeline-card">

                            <span class="timeline-number">
                                MEMORY ${item.number}
                            </span>

                            <h3>${item.title}</h3>

                            <p>${item.description}</p>

                        </div>

                    </article>
                `).join("")}

            </div>

        </section>
    `;
}
