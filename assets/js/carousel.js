document.addEventListener("DOMContentLoaded", function() {
  const carousels = document.querySelectorAll('.carousel');

  carousels.forEach(carousel => {
    const images = carousel.querySelectorAll('.carousel-image');
    if (images.length < 2) return;

    let currentIndex = 0;
    carousel.tabIndex = 0;
    carousel.setAttribute('role', 'button');

    function describeCurrentImage() {
      carousel.setAttribute('aria-label', `Next image. Showing ${images[currentIndex].alt}, ${currentIndex + 1} of ${images.length}.`);
    }

    function showNextImage() {
      images[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % images.length;
      images[currentIndex].classList.add('active');
      describeCurrentImage();
    }

    describeCurrentImage();
    carousel.addEventListener('click', showNextImage);
    carousel.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        showNextImage();
      }
    });
  });
});
