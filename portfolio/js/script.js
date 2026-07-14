/* =================================================================
   THASMEER PORTFOLIO — MAIN JAVASCRIPT (script.js)
   Vanilla JS only. No frameworks. No dependencies.
   ----------------------------------------------------------------
   Table of Contents
   1.  Helpers & utilities
   2.  Loading screen
   3.  Theme toggle (with localStorage)
   4.  Sticky navbar + shadow on scroll
   5.  Mobile navigation menu
   6.  Smooth scrolling (anchor links)
   7.  Active nav link highlight (IntersectionObserver)
   8.  Scroll progress bar
   9.  Back-to-top button
   10. Reveal-on-scroll animations
   11. Typing text animation
   12. Skill bars animation
   13. Animated counters
   14. Portfolio filtering
   15. Testimonials slider
   16. Contact form validation
   17. Custom animated cursor
   18. Footer year + lazy-load fallback
   19. Init
   ================================================================= */

(function () {
    'use strict';

    /* =========================================================
       1. HELPERS & UTILITIES
       ========================================================= */
    const $  = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* =========================================================
       2. LOADING SCREEN
       Hide once window fully loads (or after fallback timeout).
       ========================================================= */
    const loader = $('#loader');
    function hideLoader() {
        if (!loader) return;
        loader.classList.add('loader--hidden');
        // Remove from DOM after transition so it can't intercept clicks
        setTimeout(() => loader.remove(), 700);
    }
    window.addEventListener('load', () => setTimeout(hideLoader, 500));
    // Fallback: never leave user stuck on loader
    setTimeout(hideLoader, 3500);

    /* =========================================================
       3. THEME TOGGLE (persisted in localStorage)
       ========================================================= */
    const themeToggle = $('#themeToggle');
    const root = document.documentElement;
    const STORAGE_KEY = 'thasmeer-theme';

    // Apply saved theme ASAP (also set inline to avoid FOUC in HTML head script)
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme) root.setAttribute('data-theme', savedTheme);

    themeToggle?.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        localStorage.setItem(STORAGE_KEY, next);
    });

    /* =========================================================
       4. STICKY NAVBAR (add shadow/solid bg on scroll)
       ========================================================= */
    const navbar = $('#navbar');
    const onNavScroll = () => {
        if (window.scrollY > 40) navbar?.classList.add('scrolled');
        else navbar?.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onNavScroll, { passive: true });
    onNavScroll();

    /* =========================================================
       5. MOBILE NAVIGATION MENU
       ========================================================= */
    const hamburger = $('#hamburger');
    const navMenu = $('#navMenu');
    let backdrop = null;

    function createBackdrop() {
        backdrop = document.createElement('div');
        backdrop.className = 'nav__backdrop';
        document.body.appendChild(backdrop);
        backdrop.addEventListener('click', closeMenu);
    }

    function openMenu() {
        if (!backdrop) createBackdrop();
        navMenu?.classList.add('open');
        hamburger?.classList.add('active');
        hamburger?.setAttribute('aria-expanded', 'true');
        backdrop?.classList.add('show');
        document.body.classList.add('menu-open');
    }

    function closeMenu() {
        navMenu?.classList.remove('open');
        hamburger?.classList.remove('active');
        hamburger?.setAttribute('aria-expanded', 'false');
        backdrop?.classList.remove('show');
        document.body.classList.remove('menu-open');
    }

    function toggleMenu() {
        navMenu?.classList.contains('open') ? closeMenu() : openMenu();
    }

    hamburger?.addEventListener('click', toggleMenu);
    // Close menu when any nav link is clicked
    $$('.nav__link').forEach(link => link.addEventListener('click', closeMenu));
    // Close menu on Escape
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navMenu?.classList.contains('open')) closeMenu();
    });

    /* =========================================================
       6. SMOOTH SCROLLING (progressive enhancement on top of CSS)
       ========================================================= */
    $$('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            const navH = parseInt(getComputedStyle(root).getPropertyValue('--nav-h')) || 72;
            const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;
            window.scrollTo({ top, behavior: prefersReduced ? 'auto' : 'smooth' });
        });
    });

    /* =========================================================
       7. ACTIVE NAV LINK (IntersectionObserver)
       Highlights the nav item for the section currently in view.
       ========================================================= */
    const sections = $$('main section[id]');
    const navLinks = $$('.nav__link');
    const linkMap = {};
    navLinks.forEach(l => { linkMap[l.getAttribute('href').slice(1)] = l; });

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(l => l.classList.remove('active'));
                if (linkMap[id]) linkMap[id].classList.add('active');
            }
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach(s => navObserver.observe(s));

    /* =========================================================
       8. SCROLL PROGRESS BAR
       ========================================================= */
    const progressBar = $('#scrollProgress');
    const updateProgress = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) progressBar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    /* =========================================================
       9. BACK-TO-TOP BUTTON
       ========================================================= */
    const backToTop = $('#backToTop');
    const toggleBackToTop = () => {
        if (window.scrollY > 500) backToTop?.classList.add('show');
        else backToTop?.classList.remove('show');
    };
    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
    window.addEventListener('scroll', toggleBackToTop, { passive: true });

    /* =========================================================
       10. REVEAL-ON-SCROLL ANIMATIONS (IntersectionObserver)
       Adds .visible to .reveal elements. Stagger via transition-delay.
       ========================================================= */
    const revealEls = $$('.reveal');
    if (prefersReduced) {
        revealEls.forEach(el => el.classList.add('visible'));
    } else {
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // Small stagger for grouped items
                    const delay = entry.target.dataset.delay || (i * 60);
                    entry.target.style.transitionDelay = delay + 'ms';
                    entry.target.classList.add('visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

        revealEls.forEach(el => revealObserver.observe(el));
    }

    /* =========================================================
       11. TYPING TEXT ANIMATION
       Cycles through roles in #typedText.
       ========================================================= */
    const typedEl = $('#typedText');
    if (typedEl && !prefersReduced) {
        const phrases = [
            'Full-Stack Web Developer',
            'Front-End Engineer',
            'Back-End Developer',
            'UI/UX Enthusiast',
            'Problem Solver'
        ];
        let phraseIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeLoop() {
            const current = phrases[phraseIndex];
            if (deleting) {
                charIndex--;
            } else {
                charIndex++;
            }
            typedEl.textContent = current.substring(0, charIndex);

            let delay = deleting ? 45 : 90;
            if (!deleting && charIndex === current.length) {
                delay = 1600;   // pause at full word
                deleting = true;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 350;
            }
            setTimeout(typeLoop, delay);
        }
        typeLoop();
    } else if (typedEl) {
        typedEl.textContent = 'Full-Stack Web Developer';
    }

    /* =========================================================
       12. SKILL BARS — animate fill when scrolled into view
       Builds markup from data attributes, then animates width.
       ========================================================= */
    const skillBars = $$('.skill-bar');
    skillBars.forEach(bar => {
        const skill = bar.dataset.skill || '';
        const level = parseInt(bar.dataset.level, 10) || 0;
        bar.innerHTML = `
            <div class="skill-bar__head">
                <span>${skill}</span>
                <span class="skill-bar__pct">0%</span>
            </div>
            <div class="skill-bar__track">
                <div class="skill-bar__fill" style="width:0%"></div>
            </div>
        `;
    });

    const skillObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const bar = entry.target;
            const level = parseInt(bar.dataset.level, 10) || 0;
            const fill = $('.skill-bar__fill', bar);
            const pctEl = $('.skill-bar__pct', bar);

            // Trigger animation on next frame
            requestAnimationFrame(() => {
                if (fill) fill.style.width = level + '%';
            });

            // Animate percentage number
            if (pctEl) animateNumber(pctEl, 0, level, 1400, v => v + '%');

            obs.unobserve(bar);
        });
    }, { threshold: 0.4 });
    skillBars.forEach(b => skillObserver.observe(b));

    /* =========================================================
       13. ANIMATED COUNTERS (stats section)
       ========================================================= */
    function animateNumber(el, start, end, duration, formatter) {
        const startTime = performance.now();
        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // easeOutCubic for a nice deceleration
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.floor(start + (end - start) * eased);
            el.textContent = formatter ? formatter(value) : value;
            if (progress < 1) requestAnimationFrame(step);
            else el.textContent = formatter ? formatter(end) : end;
        };
        requestAnimationFrame(step);
    }

    const counters = $$('.counter');
    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10) || 0;
            const suffix = el.dataset.suffix || '';
            animateNumber(el, 0, target, 2000, v => v + suffix);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));

    /* =========================================================
       14. PORTFOLIO FILTERING
       ========================================================= */
    const filterBtns = $$('.filter-btn');
    const projectCards = $$('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const cat = card.dataset.category;
                const show = filter === 'all' || cat === filter;
                if (show) {
                    card.classList.remove('hide');
                    // Re-trigger reveal
                    card.classList.remove('visible');
                    void card.offsetWidth; // force reflow
                    card.classList.add('visible');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    /* =========================================================
       15. TESTIMONIALS SLIDER
       Auto-advance + manual controls + dots.
       ========================================================= */
    const sliderTrack = $('#sliderTrack');
    const slides = $$('.slide', sliderTrack);
    const prevBtn = $('#sliderPrev');
    const nextBtn = $('#sliderNext');
    const dotsWrap = $('#sliderDots');
    let currentSlide = 0;
    let slideTimer = null;

    if (slides.length && sliderTrack) {
        // Build dots
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'slider__dot' + (i === 0 ? ' active' : '');
            dot.setAttribute('role', 'tab');
            dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
            dot.addEventListener('click', () => goToSlide(i));
            dotsWrap?.appendChild(dot);
        });
        const dots = $$('.slider__dot', dotsWrap);

        function goToSlide(index) {
            currentSlide = (index + slides.length) % slides.length;
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
            resetTimer();
        }
        const nextSlide = () => goToSlide(currentSlide + 1);
        const prevSlide = () => goToSlide(currentSlide - 1);

        function startTimer() {
            if (prefersReduced) return;
            slideTimer = setInterval(nextSlide, 5000);
        }
        function resetTimer() {
            clearInterval(slideTimer);
            startTimer();
        }

        nextBtn?.addEventListener('click', nextSlide);
        prevBtn?.addEventListener('click', prevSlide);

        // Pause on hover
        const slider = $('#testimonialSlider');
        slider?.addEventListener('mouseenter', () => clearInterval(slideTimer));
        slider?.addEventListener('mouseleave', startTimer);

        // Keyboard navigation
        slider?.setAttribute('tabindex', '0');
        slider?.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        });

        // Swipe support (touch)
        let touchStartX = 0;
        slider?.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });
        slider?.addEventListener('touchend', (e) => {
            const diff = e.changedTouches[0].screenX - touchStartX;
            if (Math.abs(diff) > 50) (diff < 0 ? nextSlide() : prevSlide());
        }, { passive: true });

        startTimer();
    }

    /* =========================================================
       16. CONTACT FORM VALIDATION
       Inline validation with accessible error messages.
       ========================================================= */
    const form = $('#contactForm');
    const formSuccess = $('#formSuccess');

    const validators = {
        name: (v) => v.trim().length >= 2 || 'Please enter your name (min 2 characters).',
        email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Please enter a valid email address.',
        subject: (v) => v.trim().length >= 3 || 'Subject must be at least 3 characters.',
        message: (v) => v.trim().length >= 10 || 'Message must be at least 10 characters.'
    };

    function validateField(field) {
        const validator = validators[field.name];
        if (!validator) return true;
        const result = validator(field.value);
        const group = field.closest('.form-group');
        const errorEl = $(`#${field.id}Error`);
        if (result === true) {
            group?.classList.remove('invalid');
            if (errorEl) errorEl.textContent = '';
            return true;
        } else {
            group?.classList.add('invalid');
            if (errorEl) errorEl.textContent = result;
            return false;
        }
    }

    if (form) {
        const fields = $$('input, textarea', form);
        // Validate on blur + clear error on input
        fields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.closest('.form-group')?.classList.contains('invalid')) {
                    validateField(field);
                }
            });
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let allValid = true;
            fields.forEach(field => {
                if (!validateField(field)) allValid = false;
            });

            if (!allValid) {
                // Focus first invalid field
                const firstInvalid = $('.form-group.invalid input, .form-group.invalid textarea', form);
                firstInvalid?.focus();
                return;
            }

            // ---- Simulated submit (no backend) ----
            const submitBtn = $('button[type="submit"]', form);
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span>';

            setTimeout(() => {
                // In a real app, POST to your endpoint here.
                form.reset();
                fields.forEach(f => f.closest('.form-group')?.classList.remove('invalid'));
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                if (formSuccess) {
                    formSuccess.hidden = false;
                    setTimeout(() => { formSuccess.hidden = true; }, 5000);
                }
            }, 1200);
        });
    }

    /* =========================================================
       17. CUSTOM ANIMATED CURSOR (desktop / fine pointer only)
       ========================================================= */
    const cursor = $('#cursor');
    const cursorDot = $('#cursorDot');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (cursor && cursorDot && finePointer && !prefersReduced) {
        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            // Dot follows instantly
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        });

        // Ring trails with slight lag (smoother feel)
        function animateCursor() {
            dotX += (mouseX - dotX) * 0.18;
            dotY += (mouseY - dotY) * 0.18;
            cursor.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Grow on hover over interactive elements
        const hoverables = 'a, button, input, textarea, .filter-btn, .project-card, .skill-card, .service-card';
        document.querySelectorAll(hoverables).forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('is-active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
        });

        // Hide native cursor only on desktop fine-pointer
        document.body.style.cursor = 'none';
        document.querySelectorAll('a, button, input, textarea').forEach(el => {
            el.style.cursor = 'none';
        });
    } else {
        // No custom cursor on touch devices
        cursor?.remove();
        cursorDot?.remove();
    }

    /* =========================================================
       18. FOOTER YEAR + LAZY-LOAD POLYFILL
       ========================================================= */
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Native lazy loading fallback for older browsers
    if ('loading' in HTMLImageElement.prototype === false) {
        // Browser lacks native lazy load — images still load normally,
        // this is just a graceful no-op marker for debugging.
        $$('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
    }

    /* =========================================================
       19. INIT COMPLETE
       ========================================================= */
    console.log('%c Thasmeer Portfolio ', 'background:#00D9FF;color:#00131a;font-weight:bold;padding:4px 8px;border-radius:4px;', 'loaded ✓');
})();
