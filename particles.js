const particleContainer = document.getElementById("particles");

const symbols = ["✦", "✧", "⋆", "★", "♡", "⊹", "𖤓"];

function createParticle() {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.animationDuration =
        (Math.random() * 8 + 5) + "s";

    particle.style.fontSize =
        (Math.random() * 15 + 10) + "px";

    particleContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 13000);
}

setInterval(createParticle, 500);