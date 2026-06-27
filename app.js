/* Custom JS for Lawctopus Contract Drafting Landing Page */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    if (mobileMenuToggle && mobileNav) {
        const menuToggleIcon = mobileMenuToggle.querySelector('i');
        mobileMenuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
            
            // Toggle icon bars vs x
            if (mobileNav.classList.contains('active')) {
                menuToggleIcon.className = 'fa-solid fa-xmark';
            } else {
                menuToggleIcon.className = 'fa-solid fa-bars';
            }
        });

        // Close mobile nav when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileNav.classList.remove('active');
                menuToggleIcon.className = 'fa-solid fa-bars';
            });
        });
    }

    // Initialize Accordions (close all initially, except maybe first curriculum module)
    const activeAccordions = document.querySelectorAll('.accordion-item.active');
    activeAccordions.forEach(item => {
        const content = item.querySelector('.accordion-content');
        if (content) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
    });

    // 2. Testimonial Slider
    const testimonialCards = document.querySelectorAll('#testimonialTrack .testimonial-card');
    const dots = document.querySelectorAll('#sliderDots .dot');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;

    function showSlide(index) {
        // Wrap around logic
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }

        // Update cards classes
        testimonialCards.forEach((card, idx) => {
            if (idx === currentSlide) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });

        // Update dots classes
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });

        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });
        
        // Auto slide every 6 seconds
        let autoSlideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 6000);

        // Pause auto slide on hover/interaction
        const sliderContainer = document.querySelector('.testimonial-slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => {
                clearInterval(autoSlideInterval);
            });
            sliderContainer.addEventListener('mouseleave', () => {
                autoSlideInterval = setInterval(() => {
                    showSlide(currentSlide + 1);
                }, 6000);
            });
        }
    }

    // Expose goToSlide function globally for dots clicking
    window.goToSlide = function(index) {
        showSlide(index);
    };

    // 3. Scrollspy active header links
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 100; // Offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 3.1 Enrollment Modal Event Handlers
    const enrollModal = document.getElementById('enrollModal');
    const closeModal = document.getElementById('closeModal');
    const enrollForm = document.getElementById('enrollForm');
    const enrollTriggers = document.querySelectorAll('.enroll-trigger');

    if (enrollModal && closeModal) {
        // Open modal
        enrollTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                enrollModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable page scrolling
            });
        });

        // Close modal helper
        const closeEnrollModal = () => {
            enrollModal.classList.remove('active');
            document.body.style.overflow = ''; // Enable page scrolling
        };

        // Close on close button click
        closeModal.addEventListener('click', closeEnrollModal);

        // Close on backdrop overlay click
        enrollModal.addEventListener('click', (e) => {
            if (e.target === enrollModal) {
                closeEnrollModal();
            }
        });

        // Close on Esc keypress
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && enrollModal.classList.contains('active')) {
                closeEnrollModal();
            }
        });
    }

    if (enrollForm) {
        enrollForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('studentName').value;
            const email = document.getElementById('studentEmail').value;
            const phone = document.getElementById('studentPhone').value;
            const profession = document.getElementById('studentProfession').value;
            
            console.log('Enrollment Submission:', { name, email, phone, profession });
            
            // Replace form content with a premium success message
            const container = enrollModal.querySelector('.modal-container');
            const originalHTML = container.innerHTML;
            
            container.innerHTML = `
                <button class="modal-close" id="successCloseModal" aria-label="Close modal">&times;</button>
                <div class="modal-header" style="margin-bottom: 0;">
                    <div style="font-size: 3.5rem; color: #2ecc71; margin-bottom: 1rem;"><i class="fa-solid fa-circle-check"></i></div>
                    <h3 class="modal-title" style="color: #ffffff; font-size: 2.2rem; font-family: var(--font-heading);">Seat Confirmed!</h3>
                    <p class="modal-subtitle" style="color: var(--color-gold-light); font-size: 1.1rem; margin-top: 0.5rem; font-weight: 700;">Thank you, ${name}!</p>
                    <p style="color: var(--text-light-secondary); font-size: 0.9rem; margin-top: 1rem; line-height: 1.5;">
                        We have sent the confirmation invoice and curriculum prep details to <strong style="color: #ffffff;">${email}</strong>.
                    </p>
                    <div style="margin-top: 2rem; padding: 1rem; background: rgba(255,255,255,0.05); border-radius: var(--border-radius-sm); border: 1px solid rgba(212,175,55,0.2);">
                        <p style="font-size: 0.8rem; color: var(--color-gold-light); font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin: 0;">Redirecting to payment gateway...</p>
                    </div>
                </div>
            `;
            
            // Set listener on new success close button
            document.getElementById('successCloseModal').addEventListener('click', () => {
                enrollModal.classList.remove('active');
                document.body.style.overflow = '';
                // Restore form HTML for next use
                setTimeout(() => { container.innerHTML = originalHTML; }, 300);
            });

            // Auto close after 4 seconds
            setTimeout(() => {
                enrollModal.classList.remove('active');
                document.body.style.overflow = '';
                // Restore form HTML
                setTimeout(() => { container.innerHTML = originalHTML; }, 300);
            }, 4000);
        });
    }
});

// 4. Accordion Toggle Logic
function toggleAccordion(itemId) {
    const activeItem = document.getElementById(itemId);
    if (!activeItem) return;

    const content = activeItem.querySelector('.accordion-content');
    if (!content) return;

    const isActive = activeItem.classList.contains('active');

    // Close all other items in the same container/parent
    const container = activeItem.parentElement;
    const allItems = container.querySelectorAll('.accordion-item');
    
    allItems.forEach(item => {
        const itemContent = item.querySelector('.accordion-content');
        if (itemContent && item !== activeItem) {
            item.classList.remove('active');
            itemContent.style.maxHeight = '0px';
        }
    });

    // Toggle target item
    if (isActive) {
        activeItem.classList.remove('active');
        content.style.maxHeight = '0px';
    } else {
        activeItem.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
    }
}

/* ==============================================
   WhatsApp Chat Widget Logic
   ============================================== */
(function initWhatsAppWidget() {
    const triggerBtn = document.getElementById('waTriggerBtn');
    const closeBtn   = document.getElementById('waCloseBtn');
    const popup      = document.getElementById('waPopup');
    const timeEl     = document.getElementById('waChatTime');

    if (!triggerBtn || !popup) return;

    // Set chat bubble timestamp
    if (timeEl) {
        const now  = new Date();
        const hrs  = now.getHours();
        const mins = String(now.getMinutes()).padStart(2, '0');
        const ampm = hrs >= 12 ? 'PM' : 'AM';
        timeEl.textContent = `${hrs % 12 || 12}:${mins} ${ampm}`;
    }

    function openWidget() {
        popup.classList.add('is-open');
        popup.setAttribute('aria-hidden', 'false');
        triggerBtn.classList.add('is-open');
        triggerBtn.setAttribute('aria-label', 'Close WhatsApp Chat');
    }

    function closeWidget() {
        popup.classList.remove('is-open');
        popup.setAttribute('aria-hidden', 'true');
        triggerBtn.classList.remove('is-open');
        triggerBtn.setAttribute('aria-label', 'Open WhatsApp Chat');
    }

    function toggleWidget() {
        if (popup.classList.contains('is-open')) {
            closeWidget();
        } else {
            openWidget();
        }
    }

    triggerBtn.addEventListener('click', toggleWidget);

    if (closeBtn) {
        closeBtn.addEventListener('click', closeWidget);
    }

    // Close when clicking outside the widget
    document.addEventListener('click', function(e) {
        const widget = document.getElementById('waWidget');
        if (widget && !widget.contains(e.target)) {
            closeWidget();
        }
    });

    // Dynamic footer overlap avoidance (moves widget up as footer appears)
    function checkFooterOverlap() {
        const footer = document.querySelector('footer');
        const widget = document.getElementById('waWidget');
        if (!footer || !widget) return;

        const footerRect = footer.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        
        const margin = 28;
        const buttonBaseFromViewportTop = viewportHeight - margin;

        if (footerRect.top < buttonBaseFromViewportTop) {
            const overlap = buttonBaseFromViewportTop - footerRect.top;
            widget.style.bottom = `${margin + overlap + 8}px`;
        } else {
            widget.style.bottom = '1.8rem';
        }
    }

    window.addEventListener('scroll', checkFooterOverlap);
    window.addEventListener('resize', checkFooterOverlap);
    checkFooterOverlap();

    // Auto-open after 4 seconds to attract attention
    setTimeout(openWidget, 4000);
})();
