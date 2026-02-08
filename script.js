const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".btn[alt='Yes']");

const title = document.getElementById("letter-title");
const photo = document.getElementById("letter-photo");
const buttons = document.getElementById("letter-buttons");

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letter.style.display = "flex";

    setTimeout(() => {
        document.querySelector(".letter-window").classList.add("open");
    }, 50);
});

noBtn.addEventListener("mouseover", () => {
    const distance = 200;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

const popup = document.getElementById("ne-popup");
noBtn.addEventListener("click", () => {
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 2000);
});

yesBtn.addEventListener("click", () => {
    title.textContent = "Ačiū, meile!🥰";
    photo.src = "Tauras.jpg";
    document.querySelector(".letter-window").classList.add("final");
    buttons.style.display = "none";
});
