document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION DRAWER
       ========================================================================== */
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            mobileDrawer.classList.toggle('open');
            mobileToggle.classList.toggle('active');
            
            // Animate toggle lines
            const lineTop = mobileToggle.querySelector('.line-top');
            const lineMid = mobileToggle.querySelector('.line-mid');
            const lineBot = mobileToggle.querySelector('.line-bot');
            
            if (mobileDrawer.classList.contains('open')) {
                lineTop.style.transform = 'translateY(6px) rotate(45deg)';
                lineMid.style.opacity = '0';
                lineBot.style.transform = 'translateY(-6px) rotate(-45deg)';
                document.body.style.overflow = 'hidden'; // Prevents background scroll
            } else {
                lineTop.style.transform = 'none';
                lineMid.style.opacity = '1';
                lineBot.style.transform = 'none';
                document.body.style.overflow = '';
            }
        });

        // Close drawer when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileDrawer.classList.remove('open');
                document.body.style.overflow = '';
                
                // Reset menu icon
                const lineTop = mobileToggle.querySelector('.line-top');
                const lineMid = mobileToggle.querySelector('.line-mid');
                const lineBot = mobileToggle.querySelector('.line-bot');
                lineTop.style.transform = 'none';
                lineMid.style.opacity = '1';
                lineBot.style.transform = 'none';
            });
        });
    }

    /* ==========================================================================
       NAVBAR SCROLL EFFECT
       ========================================================================== */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    /* ==========================================================================
       SCROLL REVEAL ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Optional: Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Offset trigger point slightly
    });

    revealElements.forEach(element => {
        revealOnScroll.observe(element);
    });

    /* ==========================================================================
       CONTACT FORM SUBMISSION (Simulated)
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather form data (could be sent to an API)
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            console.log('Form Submitted:', { name, email, message });
            
            // Show toast notification
            toast.classList.remove('hidden');
            
            // Reset form
            contactForm.reset();
            
            // Hide toast after 4 seconds
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 4000);
        });
    }

    /* ==========================================================================
       CV MODAL CONTROLS
       ========================================================================== */
    const downloadCvBtn = document.getElementById('download-cv-btn');
    const cvModal = document.getElementById('cv-modal');
    const cvModalClose = document.querySelector('.cv-modal-close');

    if (downloadCvBtn && cvModal && cvModalClose) {
        downloadCvBtn.addEventListener('click', () => {
            cvModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // Prevent main page scrolling
        });

        cvModalClose.addEventListener('click', () => {
            cvModal.classList.add('hidden');
            document.body.style.overflow = '';
        });

        // Close on clicking outside the CV box
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) {
                cvModal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !cvModal.classList.contains('hidden')) {
                cvModal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }
});
