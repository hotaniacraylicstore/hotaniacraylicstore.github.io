
/* ==========================================
   HOTANI - CARD SCROLL REVEAL ANIMATION
========================================== */

(function () {

    const cardSelectors = [
        ".product-card",
        ".category-card",
        ".review-card",
        ".benefit-card",
        ".why-card",
        ".video-card",
        ".custom-design-card",
        ".stock-card",
        ".collection-card",
        ".service-card",
        ".feature-card",
        ".testimonial-card"
    ];

    const selector = cardSelectors.join(",");

    if (!("IntersectionObserver" in window)) {
        document.querySelectorAll(selector).forEach(card => {
            card.classList.add("hotani-card-visible");
        });
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("hotani-card-visible");

                obs.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });


    function observeCards(root) {

        if (root.matches && root.matches(selector)) {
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


    observeCards(document);

    const mutationObserver = new MutationObserver(mutations => {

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

    console.log("HOTANI: Card scroll animation loaded.");

})();
