document.addEventListener('DOMContentLoaded', () => {
    // Header background change on scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(26, 26, 26, 0.98)';
            header.style.padding = '15px 0';
        } else {
            header.style.background = 'rgba(26, 26, 26, 0.95)';
            header.style.padding = '20px 0';
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Booking form handling
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect form data
            const formData = new FormData(bookingForm);
            const data = Object.fromEntries(formData.entries());
            
            console.log('Booking Data:', data);
            
            // Show success message (placeholder)
            alert(`Thank you, ${data.name}! Your booking request for ${data.service} on ${data.date} at ${data.time} has been sent. We will contact you shortly to confirm.`);
            
            bookingForm.reset();
        });
    }

    // Scroll reveal animations (simple implementation)
    const revealElements = document.querySelectorAll('section');
    const revealOnScroll = () => {
        for (let i = 0; i < revealElements.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = revealElements[i].getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                revealElements[i].classList.add('active');
            }
        }
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
