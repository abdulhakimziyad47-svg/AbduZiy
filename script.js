        document.querySelectorAll('.image-slider').forEach((slider) => {
            const track = slider.querySelector('.image-track');
            const images = Array.from(track.children);
            const prevButton = slider.querySelector('.slider-prev');
            const nextButton = slider.querySelector('.slider-next');
            let currentIndex = 0;
            let timer;

            function visibleCount() {
                if (!images.length) return 1;
                const sliderWidth = slider.clientWidth;
                const imageWidth = images[0].getBoundingClientRect().width;
                return Math.max(1, Math.floor(sliderWidth / (imageWidth + 20)));
            }

            function maxIndex() {
                return Math.max(0, images.length - visibleCount());
            }

            function showSlide(index) {
                currentIndex = Math.max(0, Math.min(index, maxIndex()));
                const step = images[0].getBoundingClientRect().width + 20;
                track.style.transform = `translateX(-${currentIndex * step}px)`;
            }

            function moveNext() {
                showSlide(currentIndex >= maxIndex() ? 0 : currentIndex + 1);
            }

            function restartTimer() {
                clearInterval(timer);
                timer = setInterval(moveNext, 3000);
            }

            prevButton.addEventListener('click', () => {
                showSlide(currentIndex <= 0 ? maxIndex() : currentIndex - 1);
                restartTimer();
            });

            nextButton.addEventListener('click', () => {
                moveNext();
                restartTimer();
            });

            slider.addEventListener('mouseenter', () => clearInterval(timer));
            slider.addEventListener('mouseleave', restartTimer);

            window.addEventListener('resize', () => showSlide(currentIndex));
            restartTimer();
        });
    
