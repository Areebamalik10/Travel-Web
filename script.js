     // Mobile menu toggle
        function toggleMenu() {
            document.querySelector('.nav-links').classList.toggle('active');
        }

        // Carousel functionality
        let slideIndex = 0;
        showSlides(slideIndex);

        function showSlides(index) {
            const slides = document.querySelectorAll('.carousel-item');
            if (index >= slides.length) slideIndex = 0;
            if (index < 0) slideIndex = slides.length - 1;
            slides.forEach(slide => slide.classList.remove('active'));
            slides[slideIndex].classList.add('active');
        }

        function nextSlide() {
            showSlides(slideIndex += 1);
        }

        function prevSlide() {
            showSlides(slideIndex -= 1);
        }

        // Auto-switch carousel every 5 seconds
        setInterval(() => {
            nextSlide();
        }, 5000);
    