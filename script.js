// 1. Generar corazones aleatorios para el árbol
const heartsBox = document.getElementById('hearts-box');
const totalHearts = 50;

for (let i = 0; i < totalHearts; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    
    // Posiciones aleatorias en forma circular/corazón
    const left = Math.random() * 150 + 25;
    const top = Math.random() * 150;
    const delay = Math.random() * 3; // Para que no salgan todos a la vez
    
    heart.style.left = `${left}px`;
    heart.style.top = `${top}px`;
    heart.style.animationDelay = `${delay}s`;
    
    heartsBox.appendChild(heart);
}

// 2. Efecto de texto escrito (Typewriter)
const message = "Para el amor de mi vida: \n Y si dudas de mi amor por ti, te buscaré y te amare en cada una de mis vidas. \n Cuanto más tiempo estoy contigo más te amo. \n Gracias por existir y hacer mi vida tan hermosa. \n I Love You!";
let index = 0;
function typeText() {
    if (index < message.length) {
        document.getElementById("typed-text").innerHTML += message.charAt(index);
        index++;
        setTimeout(typeText, 70);
    }
}
typeText();

// 3. Contador de tiempo (Personaliza tu fecha aquí)
const startDate = new Date("2025-10-24T00:00:00").getTime(); // Cambia esta fecha

setInterval(() => {
    const now = new Date().getTime();
    const diff = now - startDate;

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = d;
    document.getElementById("hours").innerText = h;
    document.getElementById("minutes").innerText = m;
    document.getElementById("seconds").innerText = s;
}, 1000);