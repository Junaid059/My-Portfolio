/* =============================================
   JUNAID KHALID — Portfolio
   Small, dependency-free enhancements shared by every page:
   - mobile navigation toggle
   - current-section highlight in the nav
   - local time in Islamabad (hero spec sheet)
   - platform-correct shortcut label (⌘K / Ctrl K)
   Smooth scrolling is handled in CSS (and disabled for reduced motion).
   ============================================= */

(() => {
    document.documentElement.classList.add('js');

    /* ---- Mobile navigation ------------------------------------------- */
    const menuBtn = document.querySelector('.menu-btn');
    const nav = document.getElementById('siteNav');

    if (menuBtn && nav) {
        const setOpen = (open) => {
            menuBtn.setAttribute('aria-expanded', String(open));
            nav.classList.toggle('is-open', open);
        };
        menuBtn.addEventListener('click', () => {
            setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
        });
        nav.addEventListener('click', (e) => {
            if (e.target.closest('a')) setOpen(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                setOpen(false);
                menuBtn.focus();
            }
        });
        const desktop = window.matchMedia('(min-width: 900px)');
        const onChange = () => { if (desktop.matches) setOpen(false); };
        if (desktop.addEventListener) desktop.addEventListener('change', onChange);
    }

    /* ---- Shortcut label ---------------------------------------------- */
    const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');
    document.querySelectorAll('[data-kbd]').forEach((el) => {
        el.textContent = isMac ? '⌘K' : 'Ctrl K';
    });

    /* ---- Local time (Asia/Karachi) ----------------------------------- */
    const timeEl = document.querySelector('[data-local-time]');
    const timeWrap = document.querySelector('[data-local-time-wrap]');
    if (timeEl && timeWrap && window.Intl) {
        try {
            const fmt = new Intl.DateTimeFormat('en-GB', {
                hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Karachi'
            });
            const tick = () => { timeEl.textContent = fmt.format(new Date()); };
            tick();
            timeWrap.hidden = false;
            setInterval(tick, 30000);
        } catch { /* unsupported time zone: leave hidden */ }
    }

    /* ---- Current section in nav -------------------------------------- */
    const sectionLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
    if (sectionLinks.length && 'IntersectionObserver' in window) {
        const byId = new Map(sectionLinks.map((a) => [a.getAttribute('href').slice(1), a]));
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                sectionLinks.forEach((a) => a.removeAttribute('aria-current'));
                const link = byId.get(entry.target.id);
                if (link) link.setAttribute('aria-current', 'location');
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        byId.forEach((_, id) => {
            const section = document.getElementById(id);
            if (section) observer.observe(section);
        });
    }

    /* ---- Project index in the sticky Selected work column ----------- */
    const indexLinks = Array.from(document.querySelectorAll('.work-index a[href^="#"]'));
    if (indexLinks.length && 'IntersectionObserver' in window) {
        const linkFor = new Map(indexLinks.map((a) => [a.getAttribute('href').slice(1), a]));
        const projectObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                indexLinks.forEach((a) => a.removeAttribute('aria-current'));
                const link = linkFor.get(entry.target.id);
                if (link) link.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-35% 0px -60% 0px' });
        linkFor.forEach((_, id) => {
            const project = document.getElementById(id);
            if (project) projectObserver.observe(project);
        });
    }
})();
