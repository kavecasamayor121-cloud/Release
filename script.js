
// ======================================
// BALTHAZAR RELEASE CONFIGURATION
// ======================================

// January 1, 2027 - 12:00 AM Philippine Time
const RELEASE_DATE = new Date("2027-01-01T00:00:00+08:00").getTime();

// CHANGE THIS TO YOUR ROBLOX GAME LINK
const ROBLOX_GAME_LINK = "https://www.roblox.com/games/116261397381351/Skwela";

// ======================================
// COUNTDOWN SYSTEM
// ======================================

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdown = document.getElementById("countdown");
const released = document.getElementById("released");
const gameButton = document.getElementById("gameButton");

gameButton.href = ROBLOX_GAME_LINK;

let hasRedirected = false;

function updateCountdown() {

    const now = Date.now();
    const difference = RELEASE_DATE - now;

    if (difference <= 0) {

        countdown.classList.add("hidden");
        released.classList.remove("hidden");

        if (!hasRedirected) {
            hasRedirected = true;

            // Automatically open the Roblox game
            window.location.replace(ROBLOX_GAME_LINK);
        }

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
