// Carousel functionality
document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.carousel-track');
    const cards = document.querySelectorAll('.value-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    console.log('Track:', track);
    console.log('Cards:', cards);
    console.log('PrevBtn:', prevBtn);
    console.log('NextBtn:', nextBtn);

    if (!track || !cards.length || !prevBtn || !nextBtn) {
        console.error('Carousel elements not found');
        return;
    }

    let index = 0;

    function updateCarousel() {
        console.log('Updating carousel to index:', index);
        // Move o track lateralmente
        track.style.transform = `translateX(-${index * 100}%)`;

        // Atualiza classe ativa para opacidade
        cards.forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }

    nextBtn.addEventListener('click', () => {
        console.log('Next button clicked');
        index = (index + 1) % cards.length;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        console.log('Prev button clicked');
        index = (index - 1 + cards.length) % cards.length;
        updateCarousel();
    });

    // Initialize
    updateCarousel();

    setInterval(() => nextBtn.click(), 5000);
});