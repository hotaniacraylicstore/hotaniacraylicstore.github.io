
/* ==========================================
   HOTANI ACRYLIC STORE
   MAIN WEBSITE LOADER
========================================== */

(function () {

    const scripts = [

        // ======================================
        // PRODUCT DATA
        // ======================================

        "data/products.js",

        // ISLAMIC CALLIGRAPHY - EXISTING PRODUCTS
        "products/islamic-calligraphy/gold-acrylic-bismillah/product.js",
        "products/islamic-calligraphy/round-ayatul-kursi/product.js",
        "products/islamic-calligraphy/mashaallah-gold-acrylic/product.js",
        "products/islamic-calligraphy/mashaallah-la-quwwata/product.js",

        // ISLAMIC CALLIGRAPHY - NEW PRODUCTS
        "products/islamic-calligraphy/horizontal-kalma-tayyiba/product.js",
        "products/islamic-calligraphy/hasbunallahu-wa-nimal-wakeel/product.js",
        "products/islamic-calligraphy/islamic-kitchen-bismillah-alhamdulillah/product.js",
        "products/islamic-calligraphy/islamic-3-frame-vertical-wall-art/product.js",
        "products/islamic-calligraphy/fabi-ayyi-ala-i-rabbikuma-tukazziban/product.js",
        "products/islamic-calligraphy/round-kalma-tayyiba/product.js",
        "products/islamic-calligraphy/mashaallah-islamic-wall-art/product.js",

        // WALL CLOCK PRODUCTS
        "products/wall-clocks/luxury-gold-black-roman-numeral/product.js",

        // MODERN WALL ART PRODUCTS
        "products/modern-wall-art/kashmiri-leaf-wall-decor/product.js",
        "products/modern-wall-art/silver-gold-leaf-mirror-wall-decor/product.js",
        "products/modern-wall-art/gold-acrylic-flower-wall-decor/product.js",

        // ======================================
        // PRODUCT DISPLAY ENGINE
        // ======================================

        "products/render-products.js",

        // ======================================
        // WEBSITE SECTIONS
        // ======================================

        "sections/announcement.js",
        "sections/header.js",
        "sections/navigation.js",
        "sections/hero-slider.js",
        "sections/benefits.js",
        "sections/categories.js",
        "sections/islamic-calligraphy.js",
        "sections/modern-wall-art.js",
        "sections/acrylic-mirrors.js",
        "sections/wall-clocks.js",
        "sections/custom-plates.js",
        "sections/accessories.js",
        "sections/wall-decor.js",
        "sections/stock-announcement.js",
        "sections/reviews.js",
        "sections/why-choose-us.js",
        "sections/video-showcase.js",
        "sections/newsletter.js",
        "sections/footer.js",
        "sections/cart.js",

        // ======================================
        // CARD SCROLL ANIMATION
        // ======================================

        "sections/card-scroll-animation.js"

    ];


    /* ==========================================
       INTERACTIVE GOLDEN GRADIENT
    ========================================== */

    const buttonSelector = [
        ".btn-primary",
        ".btn-outline",
        ".hero-button",
        ".custom-design-button",
        ".stock-button",
        ".view-all-button",
        ".add-to-cart-btn",
        ".checkout-button",
        ".newsletter-form button"
    ].join(",");


    /* ==========================================
       MOUSE MOVEMENT - GRADIENT CONTROL
    ========================================== */

    document.addEventListener("pointermove", function (event) {

        if (event.pointerType !== "mouse") {
            return;
        }

        const target = event.target;

        if (!target || typeof target.closest !== "function") {
            return;
        }

        const button = target.closest(buttonSelector);

        if (!button) {
            return;
        }

        const rect = button.getBoundingClientRect();

        if (!rect.width || !rect.height) {
            return;
        }

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        const safeX = Math.max(0, Math.min(100, x));
        const safeY = Math.max(0, Math.min(100, y));

        button.style.setProperty(
            "--mouse-gradient-x",
            safeX + "%"
        );

        button.style.setProperty(
            "--mouse-gradient-y",
            safeY + "%"
        );

    }, { passive: true });


    /* ==========================================
       MOUSE LEAVES BUTTON - RESET GRADIENT
    ========================================== */

    document.addEventListener("pointerout", function (event) {

        if (event.pointerType !== "mouse") {
            return;
        }

        const target = event.target;

        if (!target || typeof target.closest !== "function") {
            return;
        }

        const button = target.closest(buttonSelector);

        if (!button) {
            return;
        }

        const nextTarget = event.relatedTarget;

        if (
            nextTarget &&
            typeof nextTarget.closest === "function" &&
            nextTarget.closest(buttonSelector) === button
        ) {
            return;
        }

        button.style.removeProperty("--mouse-gradient-x");
        button.style.removeProperty("--mouse-gradient-y");

    }, { passive: true });


    /* ==========================================
       LOAD WEBSITE SCRIPTS SEQUENTIALLY
    ========================================== */

    function loadScript(index) {

        if (index >= scripts.length) {

            // Render all products
            if (window.HOTANI_RENDER_PRODUCTS) {
                window.HOTANI_RENDER_PRODUCTS();
            }

            // Refresh categories
            if (window.HOTANI_REFRESH_CATEGORIES) {
                window.HOTANI_REFRESH_CATEGORIES();
            }

            console.log("HOTANI STORE: All sections loaded.");

            return;
        }

        const script = document.createElement("script");

        script.src = scripts[index];

        script.onload = function () {

            console.log("HOTANI LOADED: " + scripts[index]);

            loadScript(index + 1);
        };

        script.onerror = function () {

            console.error("Script not loaded: " + scripts[index]);

            // Continue loading remaining scripts
            loadScript(index + 1);
        };

        document.body.appendChild(script);
    }


    /* ==========================================
       START WEBSITE
    ========================================== */

    loadScript(0);

})();
