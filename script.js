/* HOTANI ACRYLIC STORE - FAST, ORDERED SITE INITIALIZER */
(function () {
    "use strict";

    const scripts = [
        "data/products.js",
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
        "products/wall-clocks/luxury-gold-black-roman-numeral/product.js",
        "products/modern-wall-art/kashmiri-leaf-wall-decor/product.js",
        "products/modern-wall-art/silver-gold-leaf-mirror-wall-decor/product.js",
        "products/modern-wall-art/gold-acrylic-flower-wall-decor/product.js",
        "products/acrylic-mirrors/acrylic-mirrors-wall-decor/product.js",
        "products/acrylic-mirrors/silver-gold-leaf-mirror-wall-decor/product.js",
        "products/acrylic-mirrors/zz-mirrors-wall-decor/product.js",
        "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/product.js",
        "products/acrylic-mirrors/self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror/product.js",
        "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/product.js",
        "products/custom-plates/name-plates/3D Custom Acrylic House Name Plate – Black & Yellow Premium Design/product.js",
        "products/custom-led-frames/custom-led-wall-frame/product.js",
        "products/render-products.js",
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
        "sections/custom-led-frames.js",
        "sections/custom-plates.js",
        "sections/stock-announcement.js",
        "sections/reviews.js",
        "sections/why-choose-us.js",
        "sections/video-showcase.js",
        "sections/newsletter.js",
        "sections/footer.js",
        "sections/cart.js",
        "sections/card-scroll-animation.js",
        "sections/grand-opening-celebration.js"
    ];

    let progress = 0;
    let revealed = false;
    const bar = document.getElementById("hotani-progress-bar");
    const percentage = document.getElementById("hotani-percentage");

    function setProgress(value) {
        progress = Math.max(progress, Math.min(100, Math.round(value)));
        if (bar) bar.style.width = progress + "%";
        if (percentage) percentage.textContent = progress + "%";
    }

    function revealStore() {
        if (revealed) return;
        revealed = true;
        setProgress(100);
        document.body.classList.add("hotani-site-loaded");
        const loader = document.getElementById("hotani-preloader");
        if (loader) {
            loader.classList.add("hidden");
            window.setTimeout(() => loader.remove(), 650);
        }
        window.dispatchEvent(new Event("hotani:site-ready"));
    }

    function loadScriptsInOrder() {
        let completed = 0;
        const total = scripts.length;

        const tasks = scripts.map(src => new Promise(resolve => {
            const script = document.createElement("script");
            script.src = new URL(src, document.baseURI).href;
            script.async = false;

            const finish = (ok) => {
                completed += 1;
                setProgress((completed / total) * 90);
                if (!ok) console.error("HOTANI script failed:", src);
                resolve();
            };

            script.onload = () => finish(true);
            script.onerror = () => finish(false);
            document.body.appendChild(script);
        }));

        return Promise.all(tasks);
    }

    function applyButtonGradient() {
        const selector = [
            ".btn-primary", ".btn-outline", ".hero-button",
            ".custom-design-button", ".stock-button",
            ".view-all-button", ".add-to-cart-btn",
            ".checkout-button", ".newsletter-form button"
        ].join(",");

        document.addEventListener("pointermove", event => {
            if (event.pointerType !== "mouse") return;
            const button = event.target.closest?.(selector);
            if (!button) return;
            const rect = button.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            button.style.setProperty("--mouse-gradient-x",
                Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)) + "%");
            button.style.setProperty("--mouse-gradient-y",
                Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)) + "%");
        }, { passive: true });

        document.addEventListener("pointerout", event => {
            if (event.pointerType !== "mouse") return;
            const button = event.target.closest?.(selector);
            if (!button || event.relatedTarget?.closest?.(selector) === button) return;
            button.style.removeProperty("--mouse-gradient-x");
            button.style.removeProperty("--mouse-gradient-y");
        }, { passive: true });
    }

    async function start() {
        setProgress(0);
        applyButtonGradient();

        try {
            await loadScriptsInOrder();

            if (typeof window.HOTANI_RENDER_PRODUCTS === "function") {
                window.HOTANI_RENDER_PRODUCTS();
            }
            if (typeof window.HOTANI_REFRESH_CATEGORIES === "function") {
                window.HOTANI_REFRESH_CATEGORIES();
            }
            if (typeof window.HOTANI_INIT_SCROLL_ANIMATION === "function") {
                window.HOTANI_INIT_SCROLL_ANIMATION();
            }

            requestAnimationFrame(() => requestAnimationFrame(revealStore));
        } catch (error) {
            console.error("HOTANI startup error:", error);
            revealStore();
        }
    }

    start();
})();
