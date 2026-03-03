/* ============================================
   GLOWMOOD ABIDJAN — Slider / Carrousel
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    const slider = document.getElementById('heroSlider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');

    let currentSlide = 0;
    let slideInterval;
    const intervalDuration = 5000; // 5 secondes entre chaque slide

    // === Afficher un slide ===
    function goToSlide(index) {
        // Retirer la classe active de tous les slides et dots
        slides.forEach(function (slide) {
            slide.classList.remove('active');
        });
        dots.forEach(function (dot) {
            dot.classList.remove('active');
        });

        // Gérer le loop
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Activer le slide et le dot correspondant
        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    // === Slide suivant ===
    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    // === Slide précédent ===
    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    // === Auto-play ===
    function startAutoPlay() {
        slideInterval = setInterval(nextSlide, intervalDuration);
    }

    function stopAutoPlay() {
        clearInterval(slideInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // === Événements ===

    // Boutons flèches
    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            nextSlide();
            resetAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            prevSlide();
            resetAutoPlay();
        });
    }

    // Dots
    dots.forEach(function (dot, index) {
        dot.addEventListener('click', function () {
            goToSlide(index);
            resetAutoPlay();
        });
    });

    // Pause au survol
    slider.addEventListener('mouseenter', stopAutoPlay);
    slider.addEventListener('mouseleave', startAutoPlay);

    // Swipe sur mobile
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
    }, { passive: true });

    slider.addEventListener('touchend', function (e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoPlay();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe gauche = suivant
            } else {
                prevSlide(); // Swipe droite = précédent
            }
        }
    }

    // Clavier
    document.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        }
    });

    // === Initialisation ===
    goToSlide(0);
    startAutoPlay();

});
