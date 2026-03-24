document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile navigation toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // --- Subtly revealing elements on scroll (Fade-in effect) ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply fading to elements
    const elementsToFade = document.querySelectorAll('.fade-on-scroll');
    elementsToFade.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add active class to current nav item based on URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    links.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });

    // --- Stats Counter Animation ---
    const statsObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // ~ 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, statsObserverOptions);

    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // --- Testimonial Slider ---
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    let currentSlide = 0;
    let slideInterval;

    if (slides.length > 0) {
        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].classList.add('active');
            if (dots[index]) dots[index].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        }

        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 6000);
        }

        if (prevBtn && nextBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });

            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }
        
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
                resetInterval();
            });
        });
        
        slideInterval = setInterval(nextSlide, 6000); // Auto slide every 6s
    }

    // --- Language Toggle Logic ---
    const langToggle = document.getElementById('langToggle');
    let currentLang = localStorage.getItem('hoistLang') || 'ja';

    function updateLanguage(lang) {
        document.documentElement.lang = lang;
        
        // Update toggle button text 
        if (langToggle) {
            langToggle.textContent = lang === 'ja' ? 'EN' : 'JP';
        }

        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                    if (el.hasAttribute('placeholder')) {
                        el.placeholder = translations[lang][key];
                    }
                } else if (el.tagName === 'OPTION') {
                     el.textContent = translations[lang][key];
                } else {
                    el.innerHTML = translations[lang][key];
                }
            }
        });
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'ja' ? 'en' : 'ja';
            localStorage.setItem('hoistLang', currentLang);
            updateLanguage(currentLang);
        });
    }

    // Initial load
    if (typeof translations !== 'undefined') {
        updateLanguage(currentLang);
    }
});

// --- Accordion Logic ---
document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const accordionContentInner = accordionItem.querySelector('.accordion-content-inner');
            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            // Single-open behavior: Close all other open items
            document.querySelectorAll('.accordion-header').forEach(otherHeader => {
                if (otherHeader !== header) {
                    otherHeader.setAttribute('aria-expanded', 'false');
                    otherHeader.parentElement.querySelector('.accordion-content').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isExpanded) {
                header.setAttribute('aria-expanded', 'false');
                accordionContent.style.maxHeight = null;
            } else {
                header.setAttribute('aria-expanded', 'true');
                accordionContent.style.maxHeight = accordionContentInner.scrollHeight + "px";
            }
        });
    });
});

// --- Contact Form Async Submission ---
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const submitText = document.getElementById('submitText');
            
            // Transform button to loading state
            submitBtn.disabled = true;
            submitText.textContent = typeof window.currentLang !== 'undefined' && window.currentLang === 'en' ? 'Processing...' : '送信中...';
            
            // Inject CSS spinner
            const spinner = document.createElement('span');
            spinner.className = 'spinner';
            submitBtn.insertBefore(spinner, submitText);
            
            // Simulate 1.5s server latency
            setTimeout(() => {
                // Hide form elements
                contactForm.style.display = 'none';
                const formTitle = document.getElementById('formTitle');
                if (formTitle) formTitle.style.display = 'none';
                
                // Display success card with animation
                const successCard = document.getElementById('successCard');
                successCard.style.display = 'block';
                
                // Trigger reflow
                successCard.offsetHeight;
                
                successCard.style.opacity = '1';
                successCard.style.transform = 'translateY(0)';
            }, 1500);
        });
    }
});
