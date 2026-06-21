// Sticky fallback: when CSS `position: sticky` fails (due to ancestor overflow/transform),
// this script toggles a `.fixed-sidebar` class and keeps layout by inserting a placeholder.
(function() {
    'use strict';

    function initSidebarFallback() {
        const wrapper = document.querySelector('.sidebar-sticky') || document.querySelector('.side_articles');
        if (!wrapper) return;

        // We will insert a placeholder to preserve layout when the sidebar becomes fixed
        const parent = wrapper.parentElement;
        const placeholder = document.createElement('div');
        placeholder.style.display = 'none';
        placeholder.style.width = 'auto';
        placeholder.style.height = 'auto';
        parent.insertBefore(placeholder, wrapper);

        // Desired top offset (keep in sync with CSS .sidebar-sticky top)
        const TOP_OFFSET = 80;

        let origTop = 0;
        let origLeft = 0;
        let origWidth = 0;
        let ticking = false;

        function recalc() {
            const rect = wrapper.getBoundingClientRect();
            origTop = window.pageYOffset + rect.top;
            origLeft = rect.left;
            origWidth = rect.width;
            // make placeholder match wrapper's size when needed
            placeholder.style.width = origWidth + 'px';
            placeholder.style.height = rect.height + 'px';
        }

        // Stop the sidebar before a specific section (testimonials). If the sidebar would overlap
        // the stop element, we switch the sidebar to absolute positioning inside its parent so
        // it remains just above that element.
        const stopEl = document.querySelector('.reveiw_section');
        const STOP_MARGIN = 0; // px gap above stopEl

        // Track the current behaviour mode to make transitions predictable on scroll up/down
        // modes: 'static' (in-flow), 'fixed' (position:fixed via .fixed-sidebar), 'absolute' (position:absolute inside parent pinned above stopEl)
        let mode = 'static';
        let initialTop = null; // document Y where the sidebar originally sits

        // ensure initialTop is set once (after first recalc)
        function ensureInitialTop() {
            if (initialTop === null) initialTop = origTop;
        }

        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrollY = window.pageYOffset;
                    ensureInitialTop();

                    // where the stop element begins in document coordinates
                    const stopTop = stopEl ? (scrollY + stopEl.getBoundingClientRect().top) : Infinity;
                    const sidebarHeight = wrapper.offsetHeight;

                    if (mode === 'static') {
                        // enter fixed when we scroll past the initial top anchor
                        if (scrollY + TOP_OFFSET > initialTop) {
                            wrapper.classList.add('fixed-sidebar');
                            wrapper.style.width = origWidth + 'px';
                            wrapper.style.left = origLeft - 425 + 'px';
                            placeholder.style.display = '';
                            mode = 'fixed';
                        }
                    } else if (mode === 'fixed') {
                        const fixedBottomInDoc = scrollY + TOP_OFFSET + sidebarHeight;
                        // if fixed would overlap stopEl, switch to absolute pinned inside parent
                        if (fixedBottomInDoc + STOP_MARGIN >= stopTop) {
                            const parentRect = parent.getBoundingClientRect();
                            const parentTopInDoc = scrollY + parentRect.top - 225;
                            const topRelativeToParent = (stopTop - parentTopInDoc) - sidebarHeight - STOP_MARGIN;

                            wrapper.classList.remove('fixed-sidebar');
                            wrapper.style.position = 'absolute';
                            wrapper.style.top = Math.max(0, topRelativeToParent) + 200 + 'px';
                            wrapper.style.left = '20px';
                            wrapper.style.width = origWidth + 'px';
                            placeholder.style.display = '';
                            mode = 'absolute';
                        } else if (scrollY + TOP_OFFSET <= initialTop) {
                            // scroll back above initial anchor -> restore to static flow
                            wrapper.classList.remove('fixed-sidebar');
                            wrapper.style.width = '';
                            wrapper.style.left = '50px';
                            placeholder.style.display = 'none';
                            mode = 'static';
                        } else {
                            // remain fixed; update left in case of horizontal scroll
                            wrapper.style.left = origLeft + 125 + 'px';
                        }
                    } else if (mode === 'absolute') {
                        const fixedBottomInDoc = scrollY + TOP_OFFSET + sidebarHeight;
                        // if we scrolled up enough so fixed state would no longer overlap, go back to fixed
                        if (fixedBottomInDoc + STOP_MARGIN < stopTop) {
                            wrapper.classList.add('fixed-sidebar');
                            wrapper.style.position = '';
                            wrapper.style.top = '';
                            wrapper.style.width = origWidth + 'px';
                            wrapper.style.left = origLeft + 'px';
                            placeholder.style.display = '';
                            mode = 'fixed';
                        }
                        // if user scrolls further up beyond initialTop, the 'fixed' branch will handle
                    }

                    ticking = false;
                });
                ticking = true;
            }
        }

        function onResize() {
            // when viewport/resizes, remove fixed then recalc to avoid wrong left/width values
            if (wrapper.classList.contains('fixed-sidebar')) {
                wrapper.classList.remove('fixed-sidebar');
                wrapper.style.width = '';
                wrapper.style.left = '-200px';
                placeholder.style.display = 'none';
            }
            // small timeout to allow layout to settle
            setTimeout(() => {
                recalc();
                onScroll();
            }, 50);
        }

        // initial calculation
        recalc();

        // run handlers
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onResize);

        // if DOM changes might affect sidebar layout (e.g., images load), recalc later
        window.addEventListener('load', () => {
            recalc();
            onScroll();
        });

        // Observe size/position changes inside the document that may affect the sidebar
        if ('ResizeObserver' in window) {
            const ro = new ResizeObserver(() => {
                recalc();
                onScroll();
            });
            ro.observe(wrapper);
            ro.observe(parent);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSidebarFallback);
    } else {
        initSidebarFallback();
    }

})();