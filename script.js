/* =============================================
   JUNAID KHALID — Portfolio Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ======== PRELOADER ======== */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        const hidePreloader = () => setTimeout(() => preloader.classList.add('hidden'), 1400);
        if (document.readyState === 'complete') hidePreloader();
        else window.addEventListener('load', hidePreloader);
    }

    /* ======== SCROLL PROGRESS BAR ======== */
    const scrollProgress = document.getElementById('scrollProgress');
    function updateScrollProgress() {
        if (!scrollProgress) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        scrollProgress.style.height = percent + '%';
    }
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();

    /* ======== RIGHT-SIDE MENU PANEL ======== */
    const menuToggle = document.getElementById('menuToggle');
    const menuPanel = document.getElementById('menuPanel');
    const menuBackdrop = document.getElementById('menuBackdrop');
    let menuOpen = false;

    function openMenu() {
        menuOpen = true;
        menuPanel.classList.remove('closing');
        menuPanel.classList.add('open');
        menuBackdrop.classList.add('open');
        menuToggle.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
        if (!menuOpen) return;
        menuOpen = false;
        menuPanel.classList.add('closing');
        menuPanel.classList.remove('open');
        menuBackdrop.classList.remove('open');
        menuToggle.classList.remove('open');
        document.body.style.overflow = '';
        // Remove closing class after animation ends
        menuPanel.addEventListener('transitionend', function handler() {
            menuPanel.classList.remove('closing');
            menuPanel.removeEventListener('transitionend', handler);
        });
    }

    if (menuToggle) menuToggle.addEventListener('click', () => {
        menuOpen ? closeMenu() : openMenu();
    });
    if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);

    // Close on link click
    if (menuPanel) {
        menuPanel.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    /* ======== SCROLL REVEAL — IntersectionObserver ======== */
    const animElements = document.querySelectorAll('.anim-up');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });
    animElements.forEach(el => revealObserver.observe(el));

    /* ======== SECTION TITLES ======== */
    const sectionTitles = document.querySelectorAll('.section-title');
    const titleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            } else {
                entry.target.classList.remove('visible');
            }
        });
    }, { threshold: 0.2 });
    sectionTitles.forEach(el => titleObserver.observe(el));

    /* ======== ABOUT QUOTE ======== */
    const aboutQuote = document.querySelector('.about-quote');
    if (aboutQuote) {
        const quoteObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, { threshold: 0.15 });
        quoteObserver.observe(aboutQuote);
    }

    /* ======== CONTACT CTA ======== */
    const contactCta = document.querySelector('.contact-cta');
    if (contactCta) {
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.remove('visible');
                }
            });
        }, { threshold: 0.2 });
        ctaObserver.observe(contactCta);
    }

    /* ======== STAGGERED STACK CATEGORIES + ITEMS ======== */
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => { lastScrollY = window.scrollY; }, { passive: true });

    const stackCategories = document.querySelectorAll('.stack-category');
    stackCategories.forEach(category => {
        const items = category.querySelectorAll('.stack-item');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    items.forEach((item, i) => {
                        item.classList.remove('fall-out');
                        setTimeout(() => item.classList.add('visible'), 200 + i * 120);
                    });
                } else {
                    entry.target.classList.remove('visible');
                    // Items disappear one by one with stagger
                    const len = items.length;
                    items.forEach((item, i) => {
                        const delay = (len - 1 - i) * 100;
                        setTimeout(() => {
                            item.classList.add('fall-out');
                            item.classList.remove('visible');
                        }, delay);
                    });
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -200px 0px' });
        observer.observe(category);
    });

    /* ======== EXPERIENCE ITEMS - stagger ======== */
    const expItems = document.querySelectorAll('.exp-item');
    if (expItems.length) {
        const expObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.remove('fall-out');
                    entry.target.classList.add('visible');
                } else {
                    entry.target.classList.add('fall-out');
                    entry.target.classList.remove('visible');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -200px 0px' });
        expItems.forEach(item => expObserver.observe(item));
    }

    /* ======== PROJECT ROWS - stagger ======== */
    const projectRowsAll = document.querySelectorAll('.project-row');
    const projectsList = document.querySelector('.projects-list');
    if (projectsList) {
        const projectListObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    projectRowsAll.forEach((row, i) => {
                        setTimeout(() => row.classList.add('visible'), i * 250);
                    });
                } else {
                    projectRowsAll.forEach(row => row.classList.remove('visible'));
                }
            });
        }, { threshold: 0.05 });
        projectListObserver.observe(projectsList);
    }

    /* ======== COUNTER ANIMATION ======== */
    const counters = document.querySelectorAll('.stat-num[data-count]');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count, 10);
                const duration = 1800;
                const start = performance.now();

                function update(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const ease = 1 - (1 - progress) * (1 - progress);
                    el.textContent = Math.floor(ease * target);
                    if (progress < 1) requestAnimationFrame(update);
                    else el.textContent = target;
                }
                requestAnimationFrame(update);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* ======== PROJECT HOVER IMAGE (follows cursor) ======== */
    const projectRows = document.querySelectorAll('.project-row');
    const hoverImg = document.getElementById('projectHoverImg');
    const hoverImgSrc = document.getElementById('projectHoverImgSrc');

    if (hoverImg && hoverImgSrc && projectRows.length) {
        let mouseX = 0, mouseY = 0;
        let imgX = 0, imgY = 0;
        let isHovering = false;
        let rafId = null;

        function animateHoverImg() {
            imgX += (mouseX - imgX) * 0.12;
            imgY += (mouseY - imgY) * 0.12;
            hoverImg.style.left = imgX + 'px';
            hoverImg.style.top = imgY + 'px';
            if (isHovering) rafId = requestAnimationFrame(animateHoverImg);
        }

        projectRows.forEach(row => {
            row.addEventListener('mouseenter', (e) => {
                const thumb = row.getAttribute('data-thumbnail');
                if (thumb) {
                    hoverImgSrc.src = thumb;
                    hoverImg.classList.add('visible');
                    isHovering = true;
                    mouseX = e.clientX + 20;
                    mouseY = e.clientY - 100;
                    imgX = mouseX;
                    imgY = mouseY;
                    if (rafId) cancelAnimationFrame(rafId);
                    rafId = requestAnimationFrame(animateHoverImg);
                }
            });

            row.addEventListener('mousemove', (e) => {
                mouseX = e.clientX + 20;
                mouseY = e.clientY - 100;
            });

            row.addEventListener('mouseleave', () => {
                hoverImg.classList.remove('visible');
                isHovering = false;
                if (rafId) cancelAnimationFrame(rafId);
            });
        });
    }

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

});
