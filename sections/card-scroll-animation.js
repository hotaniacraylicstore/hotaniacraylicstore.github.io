
/* ==========================================
   HOTANI ACRYLIC STORE
   COMPLETE WEBSITE SCROLL ANIMATION

   SECTION HEADINGS + PARAGRAPHS
   PRODUCT CARDS + CATEGORY CARDS
   REVIEWS + BENEFITS + OTHER CONTENT

   ROW 1: RIGHT TO LEFT
   ROW 2: LEFT TO RIGHT
   REPLAY ON SCROLL UP AND DOWN
========================================== */

(function () {

    "use strict";

    /* ======================================
       ALL ANIMATION ELEMENTS
    ====================================== */

    const SELECTORS = [

        // SECTION HEADINGS AND TEXT
        ".section-heading",
        ".hero-content",

        // PRODUCT AND CATEGORY CARDS
        ".product-card",
        ".category-card",

        // BENEFITS
        ".benefit-item",

        // REVIEWS
        ".review-card",

        // WHY CHOOSE US
        ".why-choose-card",

        // VIDEO
        ".video-placeholder",

        // CUSTOM DESIGN
        ".custom-design-container",

        // STOCK ANNOUNCEMENT
        ".stock-announcement-content",

        // NEWSLETTER
        ".newsletter-container"

    ];

    const CARD_SELECTOR = SELECTORS.join(",");


    /* ======================================
       GRID SELECTORS
    ====================================== */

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


    /* ======================================
       SETTINGS
    ====================================== */

    const ROW_TOLERANCE = 15;

    const allCards = new Set();

    const observedCards = new WeakSet();

    let updateScheduled = false;

    let revealObserver = null;

    let mutationObserver = null;


    /* ======================================
       REDUCED MOTION
    ====================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ======================================
       COLLECT ANIMATION ELEMENTS
    ====================================== */

    function collectCards(root = document) {

        const found = [];

        if (
            root.nodeType === 1 &&
            root.matches &&
            root.matches(CARD_SELECTOR)
        ) {

            found.push(root);

        }

        if (root.querySelectorAll) {

            root.querySelectorAll(CARD_SELECTOR).forEach(element => {

                found.push(element);

            });

        }

        found.forEach(element => {

            if (!allCards.has(element)) {

                allCards.add(element);

                element.classList.add("hotani-scroll-card");

            }

        });

    }


    /* ======================================
       FIND GRID OR PARENT GROUP
    ====================================== */

    function getGrid(element) {

        return element.closest(GRID_SELECTOR) || element.parentElement;

    }


    /* ======================================
       ALTERNATING ROW DIRECTIONS
    ====================================== */

    function assignAlternatingRows() {

        const groups = new Map();

        allCards.forEach(element => {

            if (!element.isConnected) {

                allCards.delete(element);

                return;

            }

            if (
                element.getClientRects().length === 0 ||
                element.offsetWidth === 0
            ) {

                return;

            }

            const grid = getGrid(element);

            if (!grid) return;

            if (!groups.has(grid)) {

                groups.set(grid, []);

            }

            const rect = element.getBoundingClientRect();

            groups.get(grid).push({

                element: element,

                top: rect.top,

                left: rect.left

            });

        });


        groups.forEach(elements => {

            elements.sort((a, b) => {

                return a.top - b.top || a.left - b.left;

            });

            const rows = [];

            elements.forEach(item => {

                let row = rows.find(existing => {

                    return Math.abs(
                        existing.top - item.top
                    ) <= ROW_TOLERANCE;

                });

                if (!row) {

                    row = {

                        top: item.top,

                        elements: []

                    };

                    rows.push(row);

                }

                row.elements.push(item);

            });


            rows.sort((a, b) => a.top - b.top);


            rows.forEach((row, index) => {

                // First row: Right to Left
                // Second row: Left to Right
                // Third row: Right to Left

                const fromLeft = index % 2 === 1;

                row.elements.forEach(item => {

                    item.element.classList.toggle(
                        "hotani-from-left",
                        fromLeft
                    );

                });

            });

        });

    }


    /* ======================================
       OBSERVE ELEMENTS
    ====================================== */

    function observeCards() {

        if (!revealObserver) return;

        allCards.forEach(element => {

            if (!observedCards.has(element)) {

                observedCards.add(element);

                revealObserver.observe(element);

            }

        });

    }


    /* ======================================
       CREATE INTERSECTION OBSERVER
    ====================================== */

    function createRevealObserver() {

        if (revealObserver) {

            revealObserver.disconnect();

        }

        if (reduceMotion.matches) {

            allCards.forEach(element => {

                element.classList.add(
                    "hotani-scroll-card",
                    "hotani-card-visible"
                );

            });

            return;

        }


        revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    const element = entry.target;

                    if (entry.isIntersecting) {

                        element.classList.add(
                            "hotani-card-visible"
                        );

                    } else {

                        element.classList.remove(
                            "hotani-card-visible"
                        );

                    }

                });

            },

            {

                threshold: 0.08,

                rootMargin: "0px 0px -30px 0px"

            }

        );

        observeCards();

    }


    /* ======================================
       UPDATE ANIMATIONS
    ====================================== */

    function scheduleUpdate() {

        if (updateScheduled) return;

        updateScheduled = true;

        requestAnimationFrame(() => {

            updateScheduled = false;

            collectCards();

            assignAlternatingRows();

            if (reduceMotion.matches) {

                allCards.forEach(element => {

                    element.classList.add(
                        "hotani-scroll-card",
                        "hotani-card-visible"
                    );

                });

                return;

            }

            observeCards();

        });

    }


    /* ======================================
       DYNAMIC CONTENT OBSERVER
    ====================================== */

    function observeDynamicContent() {

        if (mutationObserver) {

            mutationObserver.disconnect();

        }

        mutationObserver = new MutationObserver(mutations => {

            let changed = false;

            mutations.forEach(mutation => {

                mutation.addedNodes.forEach(node => {

                    if (node.nodeType === 1) {

                        collectCards(node);

                        changed = true;

                    }

                });

            });

            if (changed) {

                scheduleUpdate();

            }

        });

        mutationObserver.observe(document.body, {

            childList: true,

            subtree: true

        });

    }


    /* ======================================
       RESIZE SUPPORT
    ====================================== */

    window.addEventListener(
        "resize",
        scheduleUpdate,
        { passive: true }
    );


    /* ======================================
       REDUCED MOTION CHANGE
    ====================================== */

    function handleMotionChange() {

        createRevealObserver();

        scheduleUpdate();

    }

    if (typeof reduceMotion.addEventListener === "function") {

        reduceMotion.addEventListener(
            "change",
            handleMotionChange
        );

    } else if (typeof reduceMotion.addListener === "function") {

        reduceMotion.addListener(handleMotionChange);

    }


    /* ======================================
       INITIALIZE ANIMATION
    ====================================== */

    function initialize() {

        collectCards();

        assignAlternatingRows();

        createRevealObserver();

        observeDynamicContent();

        scheduleUpdate();

        window.addEventListener(
            "load",
            scheduleUpdate
        );

        console.log(
            "HOTANI: All section headings and cards animation ready."
        );

    }


    /* ======================================
       GLOBAL INITIALIZER
    ====================================== */

    window.HOTANI_INIT_SCROLL_ANIMATION = function () {

        scheduleUpdate();

    };


    /* ======================================
       START
    ====================================== */

    initialize();

})();
