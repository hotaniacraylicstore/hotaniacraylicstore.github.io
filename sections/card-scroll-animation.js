
/* ==========================================
   HOTANI ACRYLIC STORE
   PROFESSIONAL FULL CARD SCROLL ANIMATION

   ROW 1: RIGHT TO LEFT
   ROW 2: LEFT TO RIGHT
   REPEATS ON SCROLL UP AND DOWN

   FULL CARD CONTENT MOVES TOGETHER
========================================== */

(function () {
    "use strict";

    const SELECTORS = [
        ".product-card",
        ".category-card",
        ".review-card",
        ".benefit-item",
        ".why-choose-card",
        ".video-placeholder",
        ".custom-design-container",
        ".stock-announcement-content",
        ".newsletter-container"
    ];

    const CARD_SELECTOR = SELECTORS.join(",");

    const GRID_SELECTOR = [
        ".product-grid",
        ".category-grid",
        ".reviews-grid",
        ".review-grid",
        ".benefits-container",
        ".why-choose-grid",
        ".why-grid",
        ".video-grid"
    ].join(",");

    const ROW_TOLERANCE = 15;

    const observedCards = new WeakSet();
    const allCards = new Set();

    let updateScheduled = false;

    /* ======================================
       REDUCED MOTION SUPPORT
    ====================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {

        document.querySelectorAll(CARD_SELECTOR).forEach(card => {
            card.classList.add(
                "hotani-scroll-card",
                "hotani-card-visible"
            );
        });

        const motionObserver = new MutationObserver(() => {

            document.querySelectorAll(CARD_SELECTOR).forEach(card => {
                card.classList.add(
                    "hotani-scroll-card",
                    "hotani-card-visible"
                );
            });

        });

        motionObserver.observe(document.body, {
            childList: true,
            subtree: true
        });

        return;
    }

    /* ======================================
       INTERSECTION OBSERVER
       REPLAY ON EVERY SCROLL ENTRY
    ====================================== */

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                const card = entry.target;

                if (entry.isIntersecting) {

                    card.classList.add("hotani-card-visible");

                } else {

                    card.classList.remove("hotani-card-visible");

                }

            });

        },
        {
            threshold: 0.08,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    /* ======================================
       COLLECT COMPLETE OUTER CARDS
    ====================================== */

    function collectCards(root = document) {

        const foundCards = [];

        if (
            root.nodeType === 1 &&
            root.matches &&
            root.matches(CARD_SELECTOR)
        ) {
            foundCards.push(root);
        }

        if (root.querySelectorAll) {

            root.querySelectorAll(CARD_SELECTOR).forEach(card => {
                foundCards.push(card);
            });

        }

        foundCards.forEach(card => {

            if (!allCards.has(card)) {

                allCards.add(card);

                // Animation applies to the complete outer card
                card.classList.add("hotani-scroll-card");

            }

        });

    }

    /* ======================================
       FIND GRID
    ====================================== */

    function getGrid(card) {

        return card.closest(GRID_SELECTOR) || card.parentElement;

    }

    /* ======================================
       ASSIGN ALTERNATING ROW DIRECTIONS
    ====================================== */

    function assignAlternatingRows() {

        const groups = new Map();

        allCards.forEach(card => {

            if (!card.isConnected) {

                allCards.delete(card);

                return;
            }

            if (
                card.getClientRects().length === 0 ||
                card.offsetWidth === 0
            ) {
                return;
            }

            const grid = getGrid(card);

            if (!grid) return;

            if (!groups.has(grid)) {
                groups.set(grid, []);
            }

            const rect = card.getBoundingClientRect();

            groups.get(grid).push({
                card: card,
                top: rect.top,
                left: rect.left
            });

        });

        groups.forEach(cards => {

            cards.sort((a, b) => {

                return a.top - b.top || a.left - b.left;

            });

            const rows = [];

            cards.forEach(item => {

                let matchingRow = rows.find(row => {

                    return Math.abs(row.top - item.top) <= ROW_TOLERANCE;

                });

                if (!matchingRow) {

                    matchingRow = {
                        top: item.top,
                        cards: []
                    };

                    rows.push(matchingRow);

                }

                matchingRow.cards.push(item);

            });

            rows.sort((a, b) => a.top - b.top);

            rows.forEach((row, rowIndex) => {

                // Row 1: Right to Left
                // Row 2: Left to Right
                // Row 3: Right to Left

                const fromLeft = rowIndex % 2 === 1;

                row.cards.forEach(item => {

                    item.card.classList.toggle(
                        "hotani-from-left",
                        fromLeft
                    );

                });

            });

        });

    }

    /* ======================================
       OBSERVE COMPLETE CARDS
    ====================================== */

    function observeCards() {

        allCards.forEach(card => {

            if (!observedCards.has(card)) {

                observedCards.add(card);

                revealObserver.observe(card);

            }

        });

    }

    /* ======================================
       UPDATE ANIMATION
    ====================================== */

    function scheduleUpdate() {

        if (updateScheduled) return;

        updateScheduled = true;

        requestAnimationFrame(() => {

            updateScheduled = false;

            collectCards();

            assignAlternatingRows();

            observeCards();

        });

    }

    /* ======================================
       DYNAMIC PRODUCTS AND CONTENT
    ====================================== */

    const mutationObserver = new MutationObserver(mutations => {

        let shouldUpdate = false;

        mutations.forEach(mutation => {

            mutation.addedNodes.forEach(node => {

                if (node.nodeType === 1) {

                    collectCards(node);

                    shouldUpdate = true;

                }

            });

        });

        if (shouldUpdate) {

            scheduleUpdate();

        }

    });

    mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

    /* ======================================
       RESIZE SUPPORT
    ====================================== */

    window.addEventListener("resize", scheduleUpdate, {
        passive: true
    });

    /* ======================================
       INITIAL SETUP
    ====================================== */

    collectCards();

    scheduleUpdate();

    window.addEventListener("load", scheduleUpdate);

})();
