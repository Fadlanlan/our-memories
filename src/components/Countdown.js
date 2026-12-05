
export function Countdown() {
    return `
        <div class="countdown-container" aria-label="Hitung mundur ulang tahun">

            <div class="countdown-item">
                <span id="countdown-days">00</span>
                <small>Hari</small>
            </div>

            <div class="countdown-separator">:</div>

            <div class="countdown-item">
                <span id="countdown-hours">00</span>
                <small>Jam</small>
            </div>

            <div class="countdown-separator">:</div>

            <div class="countdown-item">
                <span id="countdown-minutes">00</span>
                <small>Menit</small>
            </div>

            <div class="countdown-separator">:</div>

            <div class="countdown-item">
                <span id="countdown-seconds">00</span>
                <small>Detik</small>
            </div>

        </div>
    `;
}
