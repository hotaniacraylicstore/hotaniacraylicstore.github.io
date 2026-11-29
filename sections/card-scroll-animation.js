
/* ==========================================
   HOTANI ACRYLIC STORE
   ALTERNATING ROW SCROLL ANIMATION
   ROW 1: RIGHT TO LEFT
   ROW 2: LEFT TO RIGHT
   REPEATS ON SCROLL UP AND DOWN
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

    const ROW_TOLERANCE = 12;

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
       REPLAYS ON EVERY RE-ENTRY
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
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    /* ======================================
       COLLECT CARDS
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
                card.classList.add("hotani-scroll-card");
            }
        });
    }

    /* ======================================
       FIND ROWS INSIDE EACH GRID
    ====================================== */

    function getGrid(card) {
        return card.closest(GRID_SELECTOR) || card.parentElement;
    }

    function assignAlternatingRows() {
        const groups = new Map();

        allCards.forEach(card => {
            if (!card.isConnected) {
                allCards.delete(card);
                return;
            }

            /* Ignore hidden cards until they become visible */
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

        /* Process each grid independently */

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

            /* Alternate direction row by row */

            rows.forEach((row, rowIndex) => {

                const fromLeft = rowIndex % 2 === 1;

                row.cards.forEach(item => {

                    if (fromLeft) {
                        item.card.classList.add("hotani-from-left");
                    } else {
                        item.card.classList.remove("hotani-from-left");
                    }

                });

            });

        });
    }

    /* ======================================
       OBSERVE NEW CARDS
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
       SCHEDULE UPDATE
       PREVENTS REPEATED LAYOUT CALCULATIONS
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
       WATCH DYNAMICALLY ADDED PRODUCTS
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
       WINDOW RESIZE
       RECALCULATE ROWS FOR MOBILE/TABLET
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
