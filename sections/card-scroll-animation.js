
/* ==========================================
   HOTANI - COMPLETE CARD SCROLL ANIMATION
   SMOOTH RIGHT TO LEFT REVEAL
========================================== */

(function () {

    const cardSelectors = [

        // PRODUCT CARDS
        ".product-card",

        // CATEGORY CARDS
        ".category-card",

        // CUSTOMER REVIEWS
        ".review-card",

        // SHOPPING BENEFITS
        ".benefit-item",

        // WHY CHOOSE US
        ".why-choose-card",

        // VIDEO SECTION
        ".video-placeholder",

        // CUSTOM DESIGN
        ".custom-design-container",

        // STOCK ANNOUNCEMENT
        ".stock-announcement-content",

        // NEWSLETTER
        ".newsletter-container"

    ];

    const selector = cardSelectors.join(",");

    if (!("IntersectionObserver" in window)) {

        document.querySelectorAll(selector).forEach(card => {
            card.classList.add("hotani-card-visible");
        });

        return;
    }


    /* ==========================================
       OBSERVE CARDS
    ========================================== */

    const observer = new IntersectionObserver(function (entries, obs) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("hotani-card-visible");

                obs.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px"

    });


    /* ==========================================
       FIND AND REGISTER CARDS
    ========================================== */

    function observeCards(root) {

        if (!root || root.nodeType !== 1 && root.nodeType !== 9) {
            return;
        }

        if (root.nodeType === 1 && root.matches(selector)) {

            if (!root.classList.contains("hotani-scroll-card")) {

                root.classList.add("hotani-scroll-card");

                observer.observe(root);

            }

        }

        if (root.querySelectorAll) {

            root.querySelectorAll(selector).forEach(card => {

                if (!card.classList.contains("hotani-scroll-card")) {

                    card.classList.add("hotani-scroll-card");

                    observer.observe(card);

                }

            });

        }

    }


    /* ==========================================
       INITIAL CARDS
    ========================================== */

    observeCards(document);


    /* ==========================================
       AUTOMATICALLY DETECT NEW CARDS
    ========================================== */

    const mutationObserver = new MutationObserver(function (mutations) {

        mutations.forEach(mutation => {

            mutation.addedNodes.forEach(node => {

                if (node.nodeType === 1) {

                    observeCards(node);

                }

            });

        });

    });


    mutationObserver.observe(document.body, {

        childList: true,
        subtree: true

    });


    console.log("HOTANI: All card animations initialized.");

})();
