// Hide loader after 2.5 seconds
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);
});

// Show sections when button is clicked
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.querySelector(".gift-section").classList.remove("hidden");
    document.querySelector(".gallery").classList.remove("hidden");
    document.querySelector(".letter").classList.remove("hidden");
    document.querySelector(".timer").classList.remove("hidden");
    document.querySelector(".final").classList.remove("hidden");

    startBtn.style.display = "none";

    document.getElementById("bgMusic").play();

    typeLetter();
});

// Floating hearts
setInterval(() => {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = Math.random() > 0.5 ? "💖" : "🌹";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}, 250);

// Typing effect
const message =
`My Love,

Thank you for making every day brighter.

Your smile is my favourite place,
your laugh is my favourite sound,
and your happiness is my biggest wish.

Happy Girlfriend's Day ❤️

I love you today,
tomorrow,
and forever.

❤️`;

let index = 0;

function typeLetter() {

    if (index < message.length) {

        document.getElementById("typing").innerHTML += message.charAt(index);

        index++;

        setTimeout(typeLetter, 35);

    }

}

// Relationship timer
const startDate = new Date("2024-07-22");

function updateTimer() {

    const now = new Date();

    let diff = now - startDate;

    let days = Math.floor(diff / (1000 * 60 * 60 * 24));

    let years = Math.floor(days / 365);

    days %= 365;

    let months = Math.floor(days / 30);

    days %= 30;

    let hours = Math.floor((diff / (1000 * 60 * 60)) % 24);

    document.getElementById("loveTimer").innerHTML =
        years + " Years • " +
        months + " Months • " +
        days + " Days • " +
        hours + " Hours";

}

setInterval(updateTimer, 1000);

updateTimer();