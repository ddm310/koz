const card = document.getElementById('card');
const wishText = document.getElementById('wish');

const wishes = [
    "Сияй и вдохновляй каждый день! ✨",
    "Пусть весна всегда цветёт в твоём сердце! 🌸",
    "Самых ярких эмоций и море цветов! 💖",
    "Ты прекрасна, как первый весенний цветок! 🌹",
    "Пусть сбываются даже самые смелые мечты! 🌷",
    "Мира, любви и бесконечного счастья! ✨"
];

// 1. МЯГКИЙ ПАРАЛЛАКС (без тряски)
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
    const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

    // Наклон ограничен 8 градусами для максимальной плавности
    card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
});

// Сброс наклона, когда мышь уходит
document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});


// 2. МОЩНОЕ КОНФЕТТИ
function spawnJoy() {
    // Меняем текст пожелания
    wishText.style.opacity = '0';
    setTimeout(() => {
        wishText.innerText = wishes[Math.floor(Math.random() * wishes.length)];
        wishText.style.opacity = '1';
    }, 200);

    const count = 120; // Огромное количество частиц
    const icons = ['🌸', '✨', '💖', '🌷', '🌹', '🦋', '🎈', '☀️', '💎'];

    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.innerText = icons[Math.floor(Math.random() * icons.length)];

        // Начальный стиль частицы
        p.style.cssText = `
            position: fixed;
            left: 50%;
            top: 50%;
            font-size: ${Math.random() * 25 + 15}px;
            user-select: none;
            pointer-events: none;
            z-index: 100;
            filter: drop-shadow(0 2px 5px rgba(0,0,0,0.1));
        `;

        document.body.appendChild(p);

        // Расчет траектории (взрыв во все стороны)
        const angle = Math.random() * Math.PI * 2;
        const velocity = 300 + Math.random() * 800; // Большая дистанция разлета
        const x = Math.cos(angle) * velocity;
        const y = Math.sin(angle) * velocity;
        const rotation = Math.random() * 1000 - 500;

        // Анимация вылета
        p.animate([
            {
                transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${Math.random() * 1.8 + 0.5}) rotate(${rotation}deg)`,
                opacity: 0
            }
        ], {
            duration: 2000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' // Эффект замедления
        }).onfinish = () => p.remove();
    }
}

// Запускаем магию один раз автоматически при загрузке
window.onload = () => {
    setTimeout(spawnJoy, 500);
};
