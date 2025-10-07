 const track = document.getElementById('slideTrack');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');
    let index = 0;

    function updateSlider() {
      const screenWidth = window.innerWidth;
      const visibleSlides = screenWidth <= 760 ? 1 : 2;
      const slideWidth = slides[0].offsetWidth + 20;
      const totalSlides = slides.length;

      if (index >= totalSlides) index = 0;
      if (index < 0) index = totalSlides - visibleSlides;

      track.style.transform = `translateX(-${index * slideWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
      index++;
      updateSlider();
    });

    prevBtn.addEventListener('click', () => {
      index--;
      updateSlider();
    });

    window.addEventListener('resize', updateSlider);
    updateSlider();