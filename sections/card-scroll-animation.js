
/* ==========================================
   HOTANI ACRYLIC STORE
   PROFESSIONAL FULL CARD SCROLL ANIMATION

   ROW 1: RIGHT TO LEFT
   ROW 2: LEFT TO RIGHT
   ROW 3: RIGHT TO LEFT

   COMPLETE CARD CONTENT MOVES TOGETHER
   REPLAY ON SCROLL UP AND DOWN
========================================== */

(function () {

    "use strict";


    /* ======================================
       ANIMATION SELECTORS
    ====================================== */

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
       ANIMATION SETTINGS
    ====================================== */

    const ROW_TOLERANCE = 15;

    const observedCards = new WeakSet();

    const allCards = new Set();

    let updateScheduled = false;

    let revealObserver = null;

    let mutationObserver = null;

    let initialized = false;


    /* ======================================
       REDUCED MOTION SUPPORT
    ====================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* ======================================
       COLLECT ALL CARDS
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
       FIND CARD GRID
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

            // Sort cards by vertical and horizontal position

            cards.sort((a, b) => {

                return a.top - b.top || a.left - b.left;

            });


            const rows = [];


            // Group cards into visual rows

            cards.forEach(item => {

                let matchingRow = rows.find(row => {

                    return Math.abs(
                        row.top - item.top
                    ) <= ROW_TOLERANCE;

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


            // Sort rows from top to bottom

            rows.sort((a, b) => {

                return a.top - b.top;

            });


            // Apply alternating directions

            rows.forEach((row, rowIndex) => {

                /*
                   ROW 1 = RIGHT TO LEFT
                   ROW 2 = LEFT TO RIGHT
                   ROW 3 = RIGHT TO LEFT
                */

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
       REVEAL OBSERVER
       REPLAY ON SCROLL UP AND DOWN
    ====================================== */

    function createRevealObserver() {

        if (revealObserver) {

            revealObserver.disconnect();

        }


        if (reduceMotion.matches) {

            allCards.forEach(card => {

                card.classList.add(
                    "hotani-scroll-card",
                    "hotani-card-visible"
                );

            });

            return;

        }


        revealObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    const card = entry.target;


                    if (entry.isIntersecting) {

                        // Show complete card and its contents

                        card.classList.add(
                            "hotani-card-visible"
                        );

                    } else {

                        // Hide card when it leaves the screen
                        // So animation can replay on next entry

                        card.classList.remove(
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
       OBSERVE ALL CARDS
    ====================================== */

    function observeCards() {

        if (!revealObserver) return;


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


            if (reduceMotion.matches) {

                allCards.forEach(card => {

                    card.classList.add(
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
       DYNAMIC PRODUCTS AND CONTENT
    ====================================== */

    function observeDynamicContent() {

        if (mutationObserver) {

            mutationObserver.disconnect();

        }


        mutationObserver = new MutationObserver(mutations => {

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

    }


    /* ======================================
       RESIZE SUPPORT
    ====================================== */

    function handleResize() {

        scheduleUpdate();

    }


    window.addEventListener(
        "resize",
        handleResize,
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

        if (initialized) {

            scheduleUpdate();

            return;

        }


        initialized = true;


        // Collect existing website cards

        collectCards();


        // Assign alternating row directions

        assignAlternatingRows();


        // Create scroll observer

        createRevealObserver();


        // Watch dynamically added products and sections

        observeDynamicContent();


        // Initial animation setup

        scheduleUpdate();


        // Recheck after complete page load

        window.addEventListener(
            "load",
            scheduleUpdate
        );


        console.log(
            "HOTANI: Professional card scroll animation initialized."
        );

    }


    /* ======================================
       GLOBAL INITIALIZATION FUNCTION
       USED BY MAIN SCRIPT.JS
    ====================================== */

    window.HOTANI_INIT_SCROLL_ANIMATION = function () {

        initialize();

    };


    /* ======================================
       AUTOMATIC INITIALIZATION
    ====================================== */

    initialize();


})();
