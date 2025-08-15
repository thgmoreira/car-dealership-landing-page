const list = document.querySelector('.list');
const items = document.querySelectorAll('.item');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const fill = document.querySelector('.fill');

let active = 0;
const total = items.length;

// Atualiza o carrossel
function updateCarousel() {
    list.style.transform = `translateX(-${active * 100}%)`;
}

// Reseta a barra de progresso
function resetProgress() {
    fill.style.transition = 'none';
    fill.style.width = '0%';

    setTimeout(() => {
        fill.style.transition = 'width 5s linear';
        fill.style.width = '100%';
    }, 50);
}

// Botões
nextBtn.addEventListener('click', () => {
    active = (active + 1) % total;
    updateCarousel();
    resetProgress();
});

prevBtn.addEventListener('click', () => {
    active = (active - 1 + total) % total;
    updateCarousel();
    resetProgress();
});

// Auto Play
setInterval(() => {
    active = (active + 1) % total;
    updateCarousel();
    resetProgress();
}, 5000);

// Inicializa
updateCarousel();
resetProgress();
