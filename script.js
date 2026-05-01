/* =============================================
   JUNAID KHALID — Portfolio Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ======== PRELOADER ======== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => preloader.classList.add('hidden'), 1600);
        });
        // Fallback if load already fired
        if (document.readyState === 'complete') {
            setTimeout(() => preloader.classList.add('hidden'), 1600);
        }
    }

    /* ======== CUSTOM CURSOR ======== */
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    if (cursorDot && cursorRing) {
        let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });
        (function animateRing() {
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        })();

        // Hover effect on interactive elements
        const interactives = document.querySelectorAll('a, button, .project-card, .stack-item, .form-field input, .form-field textarea');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.classList.add('hover');
                cursorRing.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                cursorDot.classList.remove('hover');
                cursorRing.classList.remove('hover');
            });
        });
    }

    /* ======== TYPEWRITER EFFECT ======== */
    const typewriterEl = document.getElementById('typewriter');
    if (typewriterEl) {
        const roles = [
            'Full Stack Developer',
            'AI Engineer',
            'MERN Stack Developer',
            'DevOps Engineer',
            'Python Developer'
        ];
        let roleIdx = 0, charIdx = 0, isDeleting = false;
        const TYPING_SPEED = 90;
        const DELETING_SPEED = 50;
        const PAUSE_END = 1800;
        const PAUSE_START = 400;

        function typeWrite() {
            const current = roles[roleIdx];
            if (!isDeleting) {
                typewriterEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) {
                    isDeleting = true;
                    setTimeout(typeWrite, PAUSE_END);
                    return;
                }
                setTimeout(typeWrite, TYPING_SPEED);
            } else {
                typewriterEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) {
                    isDeleting = false;
                    roleIdx = (roleIdx + 1) % roles.length;
                    setTimeout(typeWrite, PAUSE_START);
                    return;
                }
                setTimeout(typeWrite, DELETING_SPEED);
            }
        }
        setTimeout(typeWrite, 800);
    }

    /* ======== NAVBAR SCROLL ======== */
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function onScroll() {
        const scrollY = window.scrollY;

        // Header background
        if (header) {
            if (scrollY > 60) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }

        // Active nav link
        sections.forEach(section => {
            const top = section.offsetTop - 150;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < bottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ======== MOBILE MENU ======== */
    const navHamburger = document.getElementById('navHamburger');
    const navMenu = document.getElementById('navMenu');
    if (navHamburger && navMenu) {
        navHamburger.addEventListener('click', () => {
            navHamburger.classList.toggle('open');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navHamburger.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    /* ======== SCROLL REVEAL (IntersectionObserver) ======== */
    const revealElements = document.querySelectorAll('.anim-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));

    /* ======== STAGGERED REVEAL — TECH STACK ITEMS ======== */
    const stackCategories = document.querySelectorAll('.stack-category');
    stackCategories.forEach(category => {
        const items = category.querySelectorAll('.anim-reveal-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    items.forEach((item, i) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, i * 100);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        observer.observe(category);
    });

    /* ======== COUNTER ANIMATION ======== */
    const counters = document.querySelectorAll('.about-stat-num[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                const duration = 1800;
                const start = performance.now();

                function updateCounter(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // ease-out quad
                    const ease = 1 - (1 - progress) * (1 - progress);
                    el.textContent = Math.floor(ease * target);
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = target;
                    }
                }
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* ======== SMOOTH SCROLL ======== */
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ======== CONTACT FORM ======== */
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            const btn = document.getElementById('submitBtn');
            if (btn) {
                btn.textContent = 'Sending...';
                btn.disabled = true;
                btn.style.opacity = '.7';
            }
            // Web3Forms handles submission natively via form action
            // Re-enable after some time in case of network issues
            setTimeout(() => {
                if (btn) {
                    btn.textContent = 'Send Message';
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }
            }, 5000);
        });
    }

});
