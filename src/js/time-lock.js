
/**
 * OUR MEMORIES
 * Birthday Time Lock
 *
 * Target: 6 Desember 2026, 00:00 WIB
 * Equivalent UTC: 5 Desember 2026, 17:00
 */

export const UNLOCK_AT = Date.now() - 1000;
//**export const UNLOCK_AT = Date.parse(
  /*  "2026-12-05T17:00:00.000Z"
);*/

export function isUnlocked() {
    return Date.now() >= UNLOCK_AT;
}

export function getRemainingTime() {
    return Math.max(0, UNLOCK_AT - Date.now());
}

export function getCountdownParts() {
    const remaining = getRemainingTime();

    const totalSeconds = Math.floor(remaining / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
        days,
        hours,
        minutes,
        seconds
    };
}
