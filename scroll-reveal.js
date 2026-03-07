/**
 * scroll-reveal.js — Solasta Life Sciences
 * Reliable scroll-based reveal using IntersectionObserver.
 *
 * Usage:
 *   data-reveal="fade-up|fade-down|fade-left|fade-right|zoom-in|fade"
 *   data-stagger   — on a parent, staggers each child
 *   data-delay="300"  — extra delay in ms (optional)
 */
(function () {
    'use strict';

    var INITIAL_DELAY = 200; // ms wait before kicking in (lets page render first)
    var THRESHOLD = 0.12;

    function revealEl(el, extraDelay) {
        var delay = parseInt(el.dataset.delay || 0, 10) + (extraDelay || 0);
        setTimeout(function () {
            el.classList.add('revealed');
        }, delay);
    }

    function initObserver() {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                revealEl(entry.target, 0);
                observer.unobserve(entry.target);
            });
        }, {
            threshold: THRESHOLD,
            rootMargin: '0px 0px -40px 0px'
        });

        // Collect all targets
        var targets = document.querySelectorAll('[data-reveal], [data-stagger]');

        targets.forEach(function (el, idx) {
            // Elements already in the viewport get a staggered intro delay
            var rect = el.getBoundingClientRect();
            var inView = rect.top < window.innerHeight && rect.bottom > 0;
            if (inView) {
                revealEl(el, idx * 60); // stagger in-viewport elements on load
            } else {
                observer.observe(el);
            }
        });
    }

    // Wait a tick after load so CSS is painted first, keeping opacity:0 visible
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(initObserver, INITIAL_DELAY);
        });
    } else {
        setTimeout(initObserver, INITIAL_DELAY);
    }
})();
