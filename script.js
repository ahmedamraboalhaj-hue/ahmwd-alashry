document.addEventListener('DOMContentLoaded', () => {
    // Splash Screen & Loading Bar Logic
    const splash = document.getElementById('splash-screen');
    const loaderBar = document.querySelector('.loader-bar');
    const loaderText = document.querySelector('.loader-percentage');
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;

        loaderBar.style.width = `${progress}%`;
        loaderText.innerText = `${Math.floor(progress)}%`;

        if (progress === 100) {
            clearInterval(interval);
            setTimeout(() => {
                splash.classList.add('fade-out');
            }, 500);
        }
    }, 150);

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('toggle');
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileBtn.classList.remove('toggle');
            }
        });
    });

    // WhatsApp Form Submission
    const contactForm = document.getElementById('whatsapp-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            const whatsappNumber = '201001352771'; // Using engineer number as support placeholder or actual support number
            const encodedMessage = encodeURIComponent(
                `*استفسار جديد من المنصة*\n\n` +
                `*الاسم:* ${name}\n` +
                `*الهاتف:* ${phone}\n` +
                `*الرسالة:* ${message}`
            );

            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-up');
                animateOnScroll.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = [
        '.section-title',
        '.feature-card',
        '.about-text',
        '.about-image',
        '.course-card'
    ];

    animateElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(el => {
            el.style.opacity = '0'; // Initial state
            animateOnScroll.observe(el);
        });
    });

    // Language Switching Logic
    const langToggleBtn = document.getElementById('lang-toggle');
    const langText = document.getElementById('lang-text');
    let currentLang = 'ar';

    const translations = {
        'ar': {
            langText: 'English',
            dir: 'rtl'
        },
        'en': {
            langText: 'العربية',
            dir: 'ltr'
        }
    };

    function toggleLanguage() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        const config = translations[currentLang];

        // Update HTML attributes
        document.documentElement.lang = currentLang;
        document.documentElement.dir = config.dir;

        // Update button text
        langText.innerText = config.langText;

        // Update all elements with data attributes
        document.querySelectorAll('[data-ar]').forEach(el => {
            const text = el.getAttribute(`data-${currentLang}`);
            if (text) {
                // If it contains tags (like <span class='highlight'>), use innerHTML
                if (text.includes('<')) {
                    el.innerHTML = text;
                } else {
                    el.innerText = text;
                }
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-placeholder-ar]').forEach(el => {
            const placeholder = el.getAttribute(`data-placeholder-${currentLang}`);
            if (placeholder) {
                el.placeholder = placeholder;
            }
        });

        // Special handling for icons that should flip in LTR
        const arrows = document.querySelectorAll('.fas.fa-arrow-left, .fas.fa-chevron-left');
        arrows.forEach(arrow => {
            if (currentLang === 'en') {
                arrow.classList.replace('fa-arrow-left', 'fa-arrow-right');
                arrow.classList.replace('fa-chevron-left', 'fa-chevron-right');
            } else {
                arrow.classList.replace('fa-arrow-right', 'fa-arrow-left');
                arrow.classList.replace('fa-chevron-right', 'fa-chevron-left');
            }
        });

        // Save preference
        localStorage.setItem('preferredLang', currentLang);
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', toggleLanguage);
    }

    // Check for saved preference
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang && savedLang !== currentLang) {
        toggleLanguage();
    }

    // Stage Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const courseCards = document.querySelectorAll('.course-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            courseCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300);
            });
        });
    });

    // Refresh animation for new exercise cards
    document.querySelectorAll('.exercise-card').forEach(el => {
        el.style.opacity = '0';
        animateOnScroll.observe(el);
    });
});
