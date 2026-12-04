// ==========================================
// SOLAR POWER SOLUTIONS - JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if(hamburger) hamburger.classList.remove('active');
            if(navMenu) navMenu.classList.remove('active');
        });
    });

    // ==========================================
    // --- GOOGLE APPS SCRIPT SETUP ---
    // ==========================================
    // ⚠️ IMPORTANT: Paste your deployed Google Web App URL below.
    // It should look like: 'https://script.google.com/macros/s/AKfycb.../exec'
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwMoNTBNlJDI6_M__Mv3A8wbXZPQfpq-huxW2MzhwruzP617LQK26bjn7Y9MjXmvQ/exec';

    // Helper function to handle form submissions to Google Apps Script
    async function submitToGoogleScript(formElement, data, successModalId) {
        const submitBtn = formElement.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(scriptURL, {
                method: 'POST',
                // We use text/plain to avoid CORS preflight issues with Google Apps Script
                headers: {
                    'Content-Type': 'text/plain;charset=utf-8',
                },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (result.result === 'success') {
                const modal = document.getElementById(successModalId);
                if (modal) modal.style.display = 'block';
                formElement.reset();
            } else {
                alert('Submission failed, please try again later.');
                console.error('Server Error:', result.error);
            }
        } catch (error) {
            alert('Network error, please check your connection.');
            console.error('Fetch Error:', error);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }

    // --- Hero Image Slider ---
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 1) {
        let currentSlide = 0;

        setInterval(() => {
            // Remove active class from current slide
            slides[currentSlide].classList.remove('active');

            // Move to next slide (loop back to 0 if at the end)
            currentSlide = (currentSlide + 1) % slides.length;

            // Add active class to new slide
            slides[currentSlide].classList.add('active');
        }, 20000); // Changes image every 4 seconds (4000ms)
    }

    // --- 1. Inquiry Form Handler ---
    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(inquiryForm);
            const data = Object.fromEntries(formData);
            
            // Add a type identifier so you know which form was submitted
            data.formType = 'Inquiry';
            
            // Call the Google Script function
            submitToGoogleScript(inquiryForm, data, 'thankYouModal');
        });
    }

    // --- 2. Registration Form Handler ---
    const registrationForm = document.getElementById('registrationForm');
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(registrationForm);
            const data = Object.fromEntries(formData);
            
            // Handle checkboxes (interests) - FormData only gets one value by default
            const interests = formData.getAll('interests');
            data.interests = interests.join(', ') || 'None selected';
            
            // Add a type identifier
            data.formType = 'Registration';
            
            // Call the Google Script function
            submitToGoogleScript(registrationForm, data, 'confirmationModal');
        });
    }

    // --- 3. Contact Form (Formspree Integration) ---
    // Kept exactly as your original Formspree setup
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);

            // Add a type identifier so the script knows which form was submitted
            data.formType = 'Contact';

            // Call the Google Script function
            submitToGoogleScript(contactForm, data, 'successModal');
        });
    }
//     if (contactForm) {
//         contactForm.addEventListener('submit', function (event) {
//             event.preventDefault();
//
//             const submitBtn = this.querySelector('button[type="submit"]');
//             const originalText = submitBtn.textContent;
//             submitBtn.textContent = 'Sending...';
//             submitBtn.disabled = true;
//
//             const formData = new FormData(contactForm);
//
//             fetch(contactForm.action, {
//                 method: 'POST',
//                 body: formData,
//                 headers: { 'Accept': 'application/json' }
//             }).then(response => {
//                 if (response.ok) {
//                     const modal = document.getElementById('successModal');
//                     if (modal) modal.style.display = 'block';
//                     contactForm.reset();
//                 } else {
//                     response.json().then(data => {
//                         if (Object.hasOwn(data, 'errors')) {
//                             alert(data["errors"].map(error => error["message"]).join(", "));
//                         } else {
//                             alert("Oops! There was a problem submitting your form");
//                         }
//                     });
//                 }
//             }).catch(error => {
//                 alert("Oops! There was a problem submitting your form");
//             }).finally(() => {
//                 submitBtn.textContent = originalText;
//                 submitBtn.disabled = false;
//             });
//         });
//     }

    // --- Modal Logic ---
    window.closeModal = function() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.style.display = 'none');
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modal with X button
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', window.closeModal);
    });

    // --- Counter Animation for Stats ---
    function animateCounter(element, target, prefix, suffix, duration = 2000) {
        const startTime = performance.now();

        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const currentValue = Math.floor(target * progress);

            element.textContent = prefix + currentValue.toLocaleString('en-IN') + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = prefix + target.toLocaleString('en-IN') + suffix;
            }
        }

        requestAnimationFrame(updateCounter);
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const element = entry.target;
            if (element.dataset.animated === 'true') return;
            element.dataset.animated = 'true';

            const originalText = element.textContent.trim();
            const prefixMatch = originalText.match(/^[^\d]*/);
            const suffixMatch = originalText.match(/[^\d]*$/);
            const prefix = prefixMatch ? prefixMatch[0] : '';
            const suffix = suffixMatch ? suffixMatch[0] : '';
            const target = parseInt(originalText.replace(/\D/g, ''), 10);

            if (!Number.isNaN(target)) {
                animateCounter(element, target, prefix, suffix);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statsObserver.observe(stat));

    // --- Schedule Consultation Button Handler ---
    const scheduleButtons = document.querySelectorAll('.cta-button');
    scheduleButtons.forEach(button => {
        // If the button is an <a> tag with an href, let the browser handle it.
        // If it's a <button>, redirect to the inquiry page.
        if (button.tagName.toLowerCase() === 'button') {
            button.addEventListener('click', () => {
                window.location.href = 'inquiry.html';
            });
        }
    });
});
