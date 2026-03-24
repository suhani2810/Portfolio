document.addEventListener('DOMContentLoaded', () => {

    // Initialize EmailJS
    if (typeof emailjs !== 'undefined') {
        emailjs.init("1YmIzupYktlE_x53l");
    }

    // 1. Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const menuClose = document.querySelector('.menu-close');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu .nav-link, .mobile-menu .btn');

    if (menuToggle && menuClose && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            document.body.style.overflow = 'hidden';
        });

        const closeMenu = () => {
            mobileMenu.classList.remove('open');
            document.body.style.overflow = '';
        };

        menuClose.addEventListener('click', closeMenu);
        mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
    }

    // 2. Scroll Reveal & Nav Highlighting
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.navbar .nav-links .nav-link');
    const revealElements = document.querySelectorAll('.reveal');
    const skillBadges = document.querySelectorAll('.skill-badge');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.12
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Scroll reveal
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('reveal')) {
                    entry.target.classList.add('visible');
                }
                
                // If it's a skill row, trigger badge pop animations
                if (entry.target.classList.contains('skill-row')) {
                    const badges = entry.target.querySelectorAll('.skill-badge');
                    badges.forEach(badge => badge.classList.add('pop-in'));
                }
            }

            // Sync Nav Active State (track actual sections)
            if (entry.isIntersecting && entry.target.tagName.toLowerCase() === 'section' && entry.target.id) {
                let currentId = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    revealElements.forEach(el => sectionObserver.observe(el));
    sections.forEach(sec => sectionObserver.observe(sec));

    // 3. Contact Form Submission Mockup
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.innerHTML;
            
            // Set loading state
            btn.classList.add('loading');
            
            try {
                // Send form using EmailJS explicitly passing public key and valid form node
                emailjs.sendForm('service_yk8tunu', 'template_bhcslrn', contactForm, '1YmIzupYktlE_x53l')
                    .then(() => {
                        // Success state
                        btn.classList.remove('loading');
                        btn.classList.add('success');
                        btn.innerHTML = '✓ Message sent successfully!';
                        contactForm.reset();
    
                        // Revert after 4s
                        setTimeout(() => {
                            btn.classList.remove('success');
                            btn.innerHTML = originalText;
                        }, 4000);
                    }, (error) => {
                        // Error state
                        console.error('EmailJS Error:', error);
                        btn.classList.remove('loading');
                        // Show the exact EmailJS error text if available, or a generic message
                        const errorMsg = (error && error.text) ? error.text.slice(0, 30) : 'Failed to send';
                        btn.innerHTML = '❌ ' + errorMsg;
                        
                        setTimeout(() => {
                            btn.innerHTML = originalText;
                        }, 5000);
                    });
            } catch (err) {
                console.error('JS Error:', err);
                btn.classList.remove('loading');
                btn.innerHTML = '❌ An error occurred.';
                setTimeout(() => {
                    btn.innerHTML = originalText;
                }, 4000);
            }
        });
    }

});
