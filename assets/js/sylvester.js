let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');

// Reset all slides to their original position
function resetSlides() {
    slides.forEach((slide, index) => {
        slide.style.transform = `translateX(${index * 100}%)`;
    });
}

// Initialize the slides
resetSlides();

document.querySelector('.next').addEventListener('click', () => {
    if (currentSlide < slides.length - 1) {
        currentSlide++;
    } else {
        currentSlide = 0;
    }
    moveCarousel();
});

document.querySelector('.prev').addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
    } else {
        currentSlide = slides.length - 1;
    }
    moveCarousel();
});

function moveCarousel() {
    slides.forEach((slide, index) => {
        slide.style.transform = `translateX(${(index - currentSlide) * 100}%)`;
    });
}
