/* ============================================
   JUNAID KHALID - Portfolio
   JavaScript - Animations & Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all modules
    initPreloader();
    initCustomCursor();
    initNavbar();
    initMobileMenu();
    initRevealAnimations();
    initCounterAnimations();
    initHorizontalScroll();
    initProjectCardAnimations();
    initSmoothScroll();
    initContactForm();
    initParallaxOrbs();

});

/* ============================================
   Preloader
   ============================================ */
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    
    if (!preloader) return;
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        
        // Trigger hero animations
        animateHero();
    }, 2000);
}

function animateHero() {
    const titleWords = document.querySelectorAll('.title-word');
    const badge = document.querySelector('.hero-badge');
    const description = document.querySelector('.hero-description');
    const cta = document.querySelector('.hero-cta');
    const stats = document.querySelectorAll('.stat');
    
    // Animate title words with stagger
    titleWords.forEach((word, index) => {
        word.style.opacity = '0';
        word.style.transform = 'translateY(100px) rotateX(-20deg)';
        
        setTimeout(() => {
            word.style.transition = 'all 1s cubic-bezier(0.19, 1, 0.22, 1)';
            word.style.opacity = '1';
            word.style.transform = 'translateY(0) rotateX(0)';
        }, 300 + index * 100);
    });
    
    // Animate other elements
    const elements = [badge, description, cta];
    elements.forEach((el, index) => {
        if (el) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 800 + index * 150);
        }
    });
    
    // Animate stats
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            stat.style.transition = 'all 0.6s cubic-bezier(0.19, 1, 0.22, 1)';
            stat.style.opacity = '1';
            stat.style.transform = 'translateY(0)';
        }, 1200 + index * 100);
    });
}

/* ============================================
   Custom Cursor
   ============================================ */
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower || window.innerWidth <= 1024) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Smooth cursor animation
    function updateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        followerX += (mouseX - followerX) * 0.08;
        followerY += (mouseY - followerY) * 0.08;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';
        
        requestAnimationFrame(updateCursor);
    }
    updateCursor();
    
    // Hover effects
    const hoverElements = document.querySelectorAll('a, button, .project-card-horizontal, .service-card, input, textarea');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

/* ============================================
   Navbar
   ============================================ */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ============================================
   Mobile Menu
   ============================================ */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (!menuToggle || !mobileMenu) return;
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    mobileLinks.forEach((link, index) => {
        link.style.transitionDelay = `${0.1 + index * 0.05}s`;
        
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ============================================
   Reveal Animations on Scroll
   ============================================ */
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal-up');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

/* ============================================
   Counter Animations
   ============================================ */
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                const duration = 2000;
                const start = performance.now();
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function for smooth animation
                    const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                    const current = Math.floor(easeOutExpo * target);
                    
                    counter.textContent = current;
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }
                
                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

/* ============================================
   Horizontal Scroll Projects
   ============================================ */
function initHorizontalScroll() {
    const track = document.querySelector('.projects-horizontal-track');
    
    if (!track) return;
    
    // Mouse wheel horizontal scroll
    track.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            track.scrollLeft += e.deltaY * 2;
        }
    }, { passive: false });
    
    // Touch drag for mobile
    let isDown = false;
    let startX;
    let scrollLeft;
    
    track.addEventListener('mousedown', (e) => {
        isDown = true;
        track.style.cursor = 'grabbing';
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });
    
    track.addEventListener('mouseleave', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mouseup', () => {
        isDown = false;
        track.style.cursor = 'grab';
    });
    
    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 2;
        track.scrollLeft = scrollLeft - walk;
    });
    
    // Set initial cursor
    track.style.cursor = 'grab';
}

/* ============================================
   Project Card Scroll Animations
   ============================================ */
function initProjectCardAnimations() {
    const cards = document.querySelectorAll('.project-card-horizontal');
    const track = document.querySelector('.projects-horizontal-track');
    
    if (!cards.length || !track) return;
    
    function updateCardAnimations() {
        const trackRect = track.getBoundingClientRect();
        const trackCenter = trackRect.left + trackRect.width / 2;
        
        cards.forEach((card, index) => {
            const cardRect = card.getBoundingClientRect();
            const cardCenter = cardRect.left + cardRect.width / 2;
            const distance = Math.abs(trackCenter - cardCenter);
            const maxDistance = trackRect.width / 2;
            
            // Calculate scale and opacity based on distance from center
            const scale = Math.max(0.85, 1 - (distance / maxDistance) * 0.15);
            const opacity = Math.max(0.5, 1 - (distance / maxDistance) * 0.5);
            const rotateY = ((cardCenter - trackCenter) / maxDistance) * 5;
            
            card.style.transform = `scale(${scale}) perspective(1000px) rotateY(${rotateY}deg)`;
            card.style.opacity = opacity;
            card.style.transition = 'transform 0.3s ease-out, opacity 0.3s ease-out';
        });
    }
    
    // Update on scroll
    track.addEventListener('scroll', updateCardAnimations);
    
    // Initial update
    updateCardAnimations();
    
    // Update on window resize
    window.addEventListener('resize', updateCardAnimations);
    
    // Intersection Observer for initial card reveal
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const card = entry.target;
                card.style.opacity = '0';
                card.style.transform = 'translateX(100px) scale(0.8)';
                
                setTimeout(() => {
                    card.style.transition = 'all 0.8s cubic-bezier(0.19, 1, 0.22, 1)';
                    card.style.opacity = '1';
                    card.style.transform = 'translateX(0) scale(1)';
                }, index * 100);
                
                cardObserver.unobserve(card);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

/* ============================================
   Smooth Scroll
   ============================================ */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ============================================
   Contact Form
   ============================================ */
function initContactForm() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = form.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        // Loading state
        submitBtn.innerHTML = `
            <span>Sending...</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
                <circle cx="12" cy="12" r="10"/>
            </svg>
        `;
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        
        try {
            const formData = new FormData(form);
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                // Success state
                submitBtn.innerHTML = `
                    <span>Message Sent!</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"/>
                    </svg>
                `;
                submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
                
                form.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                    submitBtn.style.background = '';
                }, 3000);
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            // Error state
            submitBtn.innerHTML = `
                <span>Failed. Try Again</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="6" x2="6" y2="18"/>
                    <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
            
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
                submitBtn.style.background = '';
            }, 3000);
        }
    });
}

/* ============================================
   Parallax Background Orbs
   ============================================ */
function initParallaxOrbs() {
    const orbs = document.querySelectorAll('.orb');
    
    if (!orbs.length || window.innerWidth <= 768) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    
    function animateOrbs() {
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;
        
        orbs.forEach((orb, index) => {
            const speed = (index + 1) * 20;
            const x = targetX * speed;
            const y = targetY * speed;
            
            orb.style.transform = `translate(${x}px, ${y}px)`;
        });
        
        requestAnimationFrame(animateOrbs);
    }
    
    animateOrbs();
}

/* ============================================
   Add spin animation for loading
   ============================================ */
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    .spin {
        animation: spin 1s linear infinite;
    }
`;
document.head.appendChild(style);
