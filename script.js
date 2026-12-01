/* ==========================================
   HOTANI ACRYLIC STORE
   COMPLETE WEBSITE LOADER
   FULL PAGE + IMAGE PRELOADER
========================================== */

(function () {

    "use strict";

    /* ==========================================
       WEBSITE SCRIPTS
    ========================================== */

    const scripts = [

        "data/products.js",

        // ISLAMIC CALLIGRAPHY
        "products/islamic-calligraphy/gold-acrylic-bismillah/product.js",
        "products/islamic-calligraphy/round-ayatul-kursi/product.js",
        "products/islamic-calligraphy/mashaallah-gold-acrylic/product.js",
        "products/islamic-calligraphy/mashaallah-la-quwwata/product.js",
        "products/islamic-calligraphy/horizontal-kalma-tayyiba/product.js",
        "products/islamic-calligraphy/hasbunallahu-wa-nimal-wakeel/product.js",
        "products/islamic-calligraphy/islamic-kitchen-bismillah-alhamdulillah/product.js",
        "products/islamic-calligraphy/islamic-3-frame-vertical-wall-art/product.js",
        "products/islamic-calligraphy/fabi-ayyi-ala-i-rabbikuma-tukazziban/product.js",
        "products/islamic-calligraphy/round-kalma-tayyiba/product.js",
        "products/islamic-calligraphy/mashaallah-islamic-wall-art/product.js",

        // WALL CLOCKS
        "products/wall-clocks/luxury-gold-black-roman-numeral/product.js",

        // MODERN WALL ART
        "products/modern-wall-art/kashmiri-leaf-wall-decor/product.js",
        "products/modern-wall-art/silver-gold-leaf-mirror-wall-decor/product.js",
        "products/modern-wall-art/gold-acrylic-flower-wall-decor/product.js",

        // ACRYLIC MIRRORS - 5 PRODUCTS
        "products/acrylic-mirrors/acrylic-mirrors-wall-decor/product.js",
        "products/acrylic-mirrors/silver-gold-leaf-mirror-wall-decor/product.js",
        "products/acrylic-mirrors/zz-mirrors-wall-decor/product.js",
        "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/product.js",
        "products/acrylic-mirrors/self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror/product.js",

        // CUSTOM NAME PLATES
        "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/product.js",

        // PRODUCT ENGINE
        "products/render-products.js",

        // WEBSITE SECTIONS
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

        // SCROLL ANIMATION
        "sections/card-scroll-animation.js"

    ];


    /* ==========================================
       BUTTON GRADIENT SYSTEM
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


    document.addEventListener("pointermove", function (event) {

        if (event.pointerType !== "mouse") return;

        const target = event.target;

        if (!target || typeof target.closest !== "function") return;

        const button = target.closest(buttonSelector);

        if (!button) return;

        const rect = button.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        button.style.setProperty(
            "--mouse-gradient-x",
            Math.max(0, Math.min(100, x)) + "%"
        );

        button.style.setProperty(
            "--mouse-gradient-y",
            Math.max(0, Math.min(100, y)) + "%"
        );

    }, { passive: true });


    document.addEventListener("pointerout", function (event) {

        if (event.pointerType !== "mouse") return;

        const target = event.target;

        if (!target || typeof target.closest !== "function") return;

        const button = target.closest(buttonSelector);

        if (!button) return;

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
       LOAD SCRIPTS SEQUENTIALLY
    ========================================== */

    function loadScript(index) {

        if (index >= scripts.length) {

            finishScriptLoading();

            return;

        }

        const script = document.createElement("script");

        script.src = scripts[index];

        script.onload = function () {

            console.log("HOTANI LOADED:", scripts[index]);

            loadScript(index + 1);

        };

        script.onerror = function () {

            console.error("HOTANI SCRIPT ERROR:", scripts[index]);

            // Continue if one file fails
            loadScript(index + 1);

        };

        document.body.appendChild(script);

    }


    /* ==========================================
       REFRESH WEBSITE CONTENT
    ========================================== */

    function refreshWebsite() {

        if (typeof window.HOTANI_RENDER_PRODUCTS === "function") {

            window.HOTANI_RENDER_PRODUCTS();

            console.log("HOTANI: Products rendered.");

        }

        if (typeof window.HOTANI_REFRESH_CATEGORIES === "function") {

            window.HOTANI_REFRESH_CATEGORIES();

            console.log("HOTANI: Categories refreshed.");

        }

    }


    /* ==========================================
       SCROLL ANIMATION INITIALIZATION
    ========================================== */

    function initializeScrollAnimation() {

        if (typeof window.HOTANI_INIT_SCROLL_ANIMATION === "function") {

            window.HOTANI_INIT_SCROLL_ANIMATION();

            console.log("HOTANI: Scroll animation initialized.");

        }

    }


    /* ==========================================
       IMAGE LOAD PROMISE
    ========================================== */

    function waitForImage(image) {

        if (image.dataset.hotaniWaited === "true") {

            return Promise.resolve();

        }

        image.dataset.hotaniWaited = "true";

        // Force eager loading for initial full-page loading
        image.loading = "eager";

        image.setAttribute("loading", "eager");

        image.setAttribute("decoding", "async");

        if (image.complete && image.naturalWidth > 0) {

            return typeof image.decode === "function"
                ? image.decode().catch(() => {})
                : Promise.resolve();

        }

        return new Promise(resolve => {

            let finished = false;

            const done = function () {

                if (finished) return;

                finished = true;

                image.removeEventListener("load", done);
                image.removeEventListener("error", done);

                resolve();

            };

            image.addEventListener("load", done, { once: true });
            image.addEventListener("error", done, { once: true });

            // Already failed or complete
            if (image.complete) done();

        });

    }


    /* ==========================================
       FIND CSS BACKGROUND IMAGES
    ========================================== */

    function getBackgroundImages() {

        const urls = new Set();

        document.querySelectorAll("*").forEach(element => {

            const background = getComputedStyle(element).backgroundImage;

            if (!background || background === "none") return;

            const regex = /url\(["']?(.*?)["']?\)/g;

            let match;

            while ((match = regex.exec(background)) !== null) {

                if (match[1]) {

                    try {

                        urls.add(new URL(match[1], document.baseURI).href);

                    } catch (error) {

                        console.warn("HOTANI: Invalid background image", match[1]);

                    }

                }

            }

        });

        return Array.from(urls);

    }


    /* ==========================================
       PRELOAD CSS BACKGROUND IMAGES
    ========================================== */

    function waitForBackgroundImage(url) {

        return new Promise(resolve => {

            const image = new Image();

            let finished = false;

            const done = function () {

                if (finished) return;

                finished = true;

                image.onload = null;
                image.onerror = null;

                resolve();

            };

            image.onload = done;
            image.onerror = done;

            image.src = url;

            if (image.complete) done();

        });

    }


    /* ==========================================
       WAIT FOR ALL WEBSITE IMAGES
    ========================================== */

    async function waitForAllImages() {

        console.log("HOTANI: Loading all website images...");

        // Wait for fonts where supported
        if (document.fonts && document.fonts.ready) {

            await document.fonts.ready.catch(() => {});

        }

        const htmlImages = Array.from(
            document.querySelectorAll("img")
        );

        const backgroundImages = getBackgroundImages();

        console.log("HOTANI: HTML images found:", htmlImages.length);

        console.log(
            "HOTANI: Background images found:",
            backgroundImages.length
        );

        const imageTasks = [

            ...htmlImages.map(waitForImage),

            ...backgroundImages.map(waitForBackgroundImage)

        ];

        // Safety limit: do not keep the page blocked indefinitely
        await Promise.race([

            Promise.allSettled(imageTasks),

            new Promise(resolve => setTimeout(resolve, 30000))

        ]);

        console.log("HOTANI: Image loading check completed.");

    }


    /* ==========================================
       FINAL WEBSITE REVEAL
    ========================================== */

    let websiteRevealed = false;

    function revealWebsite() {

        if (websiteRevealed) return;

        websiteRevealed = true;

        document.body.classList.add("hotani-site-loaded");

        window.dispatchEvent(
            new Event("hotani:site-ready")
        );

        console.log("HOTANI STORE: FULL WEBSITE READY.");

    }


    /* ==========================================
       FINISH SCRIPT LOADING
    ========================================== */

    async function finishScriptLoading() {

        console.log("HOTANI: All section scripts loaded.");

        // Render products first
        refreshWebsite();

        // Initialize scroll animation
        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                initializeScrollAnimation();

            });

        });

        // Wait for all images and fonts
        await waitForAllImages();

        // Show entire website
        revealWebsite();

    }


    /* ==========================================
       START WEBSITE
    ========================================== */

    loadScript(0);

})();
