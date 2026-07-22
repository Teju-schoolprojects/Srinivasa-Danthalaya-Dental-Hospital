document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. MOBILE MENU TOGGLE
  // ==========================================
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileNavMenu = document.getElementById('mobile-nav-menu');
  
  if (hamburgerBtn && mobileNavMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      const isVisible = mobileNavMenu.style.display === 'flex';
      mobileNavMenu.style.display = isVisible ? 'none' : 'flex';
    });

    // Close mobile nav when clicking a link
    const mobileLinks = mobileNavMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        mobileNavMenu.style.display = 'none';
      });
    });
  }

  // ==========================================
  // 2. REVIEWS SLIDER / CAROUSEL
  // ==========================================
  const slides = document.querySelectorAll('.review-slide');
  const dots = document.querySelectorAll('.slider-dot');
  let currentSlideIndex = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlideIndex = index;
  }

  function nextSlide() {
    let nextIndex = (currentSlideIndex + 1) % slides.length;
    showSlide(nextIndex);
  }

  function startSlideShow() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000); // Change slides every 5 seconds
  }

  if (slides.length > 0 && dots.length > 0) {
    // Add click listeners to dots
    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        const targetIndex = parseInt(e.target.getAttribute('data-index'));
        showSlide(targetIndex);
        startSlideShow(); // Reset interval
      });
    });

    // Initialize first slide and start slideshow
    showSlide(0);
    startSlideShow();
  }

  // ==========================================
  // 3. INTERACTIVE LIGHTBOX GALLERY
  // ==========================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxMainImg = document.getElementById('lightbox-main-img');
  const lightboxCaptionTxt = document.getElementById('lightbox-caption-txt');
  const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
  const lightboxPrevBtn = document.getElementById('lightbox-prev-btn');
  const lightboxNextBtn = document.getElementById('lightbox-next-btn');
  
  let activeGalleryIndex = 0;
  const galleryImagesData = [];

  // Parse gallery items data
  galleryItems.forEach((item, index) => {
    galleryImagesData.push({
      src: item.getAttribute('data-src'),
      caption: item.getAttribute('data-caption') || '',
      alt: item.querySelector('img').alt
    });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  function openLightbox(index) {
    activeGalleryIndex = index;
    lightboxMainImg.src = galleryImagesData[index].src;
    lightboxMainImg.alt = galleryImagesData[index].alt;
    lightboxCaptionTxt.textContent = galleryImagesData[index].caption;
    
    lightboxModal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Lock background scroll
  }

  function closeLightbox() {
    lightboxModal.style.display = 'none';
    document.body.style.overflow = ''; // Unlock background scroll
  }

  function navigateLightbox(direction) {
    let newIndex = activeGalleryIndex + direction;
    if (newIndex >= galleryImagesData.length) newIndex = 0;
    if (newIndex < 0) newIndex = galleryImagesData.length - 1;
    
    // Smooth transition simulation
    lightboxMainImg.style.opacity = '0.3';
    setTimeout(() => {
      openLightbox(newIndex);
      lightboxMainImg.style.opacity = '1';
    }, 150);
  }

  if (lightboxModal) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxPrevBtn.addEventListener('click', () => navigateLightbox(-1));
    lightboxNextBtn.addEventListener('click', () => navigateLightbox(1));

    // Close lightbox on clicking dark backdrop
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (lightboxModal.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
      }
    });
  }




  // ==========================================
  // 4. APPOINTMENT BOOKING FORM VALIDATION
  // ==========================================
  const appointmentForm = document.getElementById('appointment-form');
  const dateInput = document.getElementById('booking-date');
  const formSuccessBox = document.getElementById('form-success-box');
  const successFeedbackText = document.getElementById('success-feedback-text');
  const successCloseBtn = document.getElementById('success-close-btn');

  // Set minimum date constraint on date input (prevent booking past dates)
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    
    const minDate = `${yyyy}-${mm}-${dd}`;
    dateInput.min = minDate;
  }

  // Validate form fields helper
  function validateField(inputElement, errorElement, validationFn) {
    const isValid = validationFn(inputElement.value.trim());
    if (isValid) {
      inputElement.classList.remove('invalid');
      errorElement.classList.remove('visible');
      return true;
    } else {
      inputElement.classList.add('invalid');
      errorElement.classList.add('visible');
      return false;
    }
  }

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('patient-name');
      const phoneInput = document.getElementById('patient-phone');
      const emailInput = document.getElementById('patient-email');
      const dateValInput = document.getElementById('booking-date');
      const timeSelect = document.getElementById('booking-time');
      
      const nameError = document.getElementById('name-error');
      const phoneError = document.getElementById('phone-error');
      const emailError = document.getElementById('email-error');
      const dateError = document.getElementById('date-error');
      const timeError = document.getElementById('time-error');

      // Validation logic
      const isNameValid = validateField(nameInput, nameError, val => val.length > 1);
      const isPhoneValid = validateField(phoneInput, phoneError, val => /^[6-9]\d{9}$/.test(val)); // Valid Indian mobile check
      const isEmailValid = emailInput.value.trim() === "" || validateField(emailInput, emailError, val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
      const isDateValid = validateField(dateValInput, dateError, val => val !== "");
      const isTimeValid = validateField(timeSelect, timeError, val => val !== "");

      if (isNameValid && isPhoneValid && isEmailValid && isDateValid && isTimeValid) {
        // Collect form data
        const formData = {
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          email: emailInput.value.trim(),
          date: dateValInput.value,
          time: timeSelect.value,
          service: document.getElementById('booking-service').value,
          doctor: document.getElementById('booking-doctor').value,
          message: document.getElementById('booking-msg').value.trim()
        };

        const submitBtn = document.getElementById('form-submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing request...';

        try {
          // Submit request via AJAX to our server
          const response = await fetch('/api/book-appointment', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
          });

          const result = await response.json();

          if (response.ok && result.success) {
            // Show Success screen feedback
            successFeedbackText.textContent = result.message;
            formSuccessBox.classList.add('visible');
            appointmentForm.reset();
          } else {
            alert(result.message || 'Error occurred while scheduling. Please try again.');
          }
        } catch (error) {
          console.error('Submission error:', error);
          alert('Network issue or server down. Unable to process request.');
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Booking Request';
        }
      }
    });

    // Close success overlay on button click
    if (successCloseBtn) {
      successCloseBtn.addEventListener('click', () => {
        formSuccessBox.classList.remove('visible');
      });
    }
  }
});
