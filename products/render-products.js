
/* ==========================================
   HOTANI ACRYLIC STORE
   SMOOTH PRODUCT SLIDER SYSTEM
========================================== */

(function () {

    const LIMIT = 4;

    const categories = {
        "islamic-calligraphy-products": "islamic-calligraphy",
        "modern-wall-art-products": "modern-wall-art",
        "acrylic-mirror-products": "acrylic-mirrors",
        "wall-clock-products": "wall-clocks",
        "custom-plates-products": "custom-plates",
        "accessories-products": "accessories",
        "wall-decor-products": "wall-decor"
    };

    const states = {};

    function formatPrice(price) {
        return "Rs. " + Number(price).toLocaleString("en-PK");
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function getProductLink(productId) {
        const isPagesFolder =
            window.location.pathname.includes("/pages/");

        const pagePath = isPagesFolder
            ? "product-details.html"
            : "pages/product-details.html";

        return pagePath + "?id=" + encodeURIComponent(productId);
    }

    /* PRODUCT CARD */

    function createProductCard(product) {

        const price = Number(product.offerPrice) > 0
            ? Number(product.offerPrice)
            : Number(product.price);

        const oldPrice = Number(product.offerPrice) > 0
            ? `<span class="old-price">${formatPrice(product.price)}</span>`
            : "";

        const badge = product.badge
            ? `<span class="sale-badge">${escapeHTML(product.badge)}</span>`
            : "";

        const link = getProductLink(product.id);

        return `
            <div class="product-card">
                ${badge}

                <a href="${link}" class="product-detail-link">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >
                </a>

                <div class="product-card-content">

                    <a href="${link}" class="product-detail-link">
                        <h3>${escapeHTML(product.name)}</h3>
                    </a>

                    <div class="product-price">
                        ${oldPrice}
                        <span class="sale-price">${formatPrice(price)}</span>
                    </div>

                    <button
                        class="add-to-cart-btn"
                        data-product-id="${escapeHTML(product.id)}"
                    >
                        Add to Cart
                    </button>

                </div>
            </div>
        `;
    }

    /* SLIDER SETUP */

    function setupSlider(container) {

        if (container.parentElement.classList.contains("hotani-slider-row")) {
            return;
        }

        const wrapper = document.createElement("div");
        wrapper.className = "hotani-slider-row";

        const previous = document.createElement("button");
        previous.className = "hotani-slider-arrow hotani-prev";
        previous.type = "button";
        previous.innerHTML = "&#10094;";
        previous.setAttribute("aria-label", "Previous products");

        const next = document.createElement("button");
        next.className = "hotani-slider-arrow hotani-next";
        next.type = "button";
        next.innerHTML = "&#10095;";
        next.setAttribute("aria-label", "Next products");

        container.parentNode.insertBefore(wrapper, container);

        wrapper.appendChild(previous);
        wrapper.appendChild(container);
        wrapper.appendChild(next);

        container.classList.add("hotani-slider-viewport");
    }

    /* UPDATE ARROWS */

    function updateArrows(wrapper, state, products) {

        const previous = wrapper.querySelector(".hotani-prev");
        const next = wrapper.querySelector(".hotani-next");

        const totalPages = Math.ceil(products.length / LIMIT);

        previous.style.display =
            !state.expanded && state.page > 0
                ? "flex"
                : "none";

        next.style.display =
            !state.expanded && state.page < totalPages - 1
                ? "flex"
                : "none";

    }

    /* RENDER CATEGORY */

    function renderCategory(categoryId, containerId) {

        const container = document.getElementById(containerId);
        if (!container) return;

        if (typeof window.HOTANI_GET_PRODUCTS_BY_CATEGORY !== "function") {
            container.innerHTML = "<p>Products are loading...</p>";
            return;
        }

        const products =
            window.HOTANI_GET_PRODUCTS_BY_CATEGORY(categoryId) || [];

        if (!states[containerId]) {
            states[containerId] = {
                page: 0,
                expanded: false
            };
        }

        const state = states[containerId];

        if (products.length === 0) {
            container.innerHTML =
                '<p class="collection-loading">New products coming soon.</p>';
            return;
        }

        setupSlider(container);

        const wrapper = container.parentElement;

        const section = container.closest(".section-container");
        const viewAll = section
            ? section.querySelector(".view-all-button")
            : null;

        /* VIEW ALL MODE */

        if (state.expanded) {

            wrapper.classList.add("hotani-slider-expanded");

            container.innerHTML = products
                .map(product => createProductCard(product))
                .join("");

            if (viewAll) {
                viewAll.textContent = "Show Less ↑";
                viewAll.parentElement.style.display = "flex";
            }

            updateArrows(wrapper, state, products);
            return;
        }

        /* NORMAL SLIDER MODE */

        wrapper.classList.remove("hotani-slider-expanded");

        const totalPages = Math.ceil(products.length / LIMIT);

        if (state.page >= totalPages) {
            state.page = Math.max(0, totalPages - 1);
        }

        let slidesHTML = "";

        for (let i = 0; i < totalPages; i++) {

            const start = i * LIMIT;
            const pageProducts = products.slice(start, start + LIMIT);

            slidesHTML += `
                <div class="hotani-slider-slide">
                    ${pageProducts.map(product => createProductCard(product)).join("")}
                </div>
            `;
        }

        container.innerHTML = `
            <div class="hotani-slider-track">
                ${slidesHTML}
            </div>
        `;

        const track = container.querySelector(".hotani-slider-track");

        track.style.transform =
            `translateX(-${state.page * 100}%)`;

        updateArrows(wrapper, state, products);

        /* VIEW ALL BUTTON */

        if (viewAll) {

            if (products.length <= LIMIT) {
                viewAll.parentElement.style.display = "none";
            } else {
                viewAll.parentElement.style.display = "flex";
                viewAll.textContent = "View All →";
            }
        }
    }

    /* RENDER ALL CATEGORIES */

    function renderAllProducts() {

        Object.keys(categories).forEach(function (containerId) {

            renderCategory(
                categories[containerId],
                containerId
            );

        });

    }

    /* LEFT / RIGHT SLIDING */

    document.addEventListener("click", function (event) {

        const previous = event.target.closest(".hotani-prev");
        const next = event.target.closest(".hotani-next");

        if (!previous && !next) return;

        const wrapper = event.target.closest(".hotani-slider-row");
        if (!wrapper) return;

        const container = wrapper.querySelector(".product-grid");
        if (!container) return;

        const containerId = container.id;
        const categoryId = categories[containerId];

        if (!categoryId) return;

        const products =
            window.HOTANI_GET_PRODUCTS_BY_CATEGORY(categoryId) || [];

        const state = states[containerId];

        if (!state || state.expanded) return;

        const totalPages = Math.ceil(products.length / LIMIT);

        if (next && state.page < totalPages - 1) {
            state.page++;
        }

        if (previous && state.page > 0) {
            state.page--;
        }

        const track = container.querySelector(".hotani-slider-track");

        if (track) {
            track.style.transform =
                `translateX(-${state.page * 100}%)`;
        }

        updateArrows(wrapper, state, products);

    });

    /* VIEW ALL / SHOW LESS */

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".view-all-button");
        if (!button) return;

        const section = button.closest(".section-container");
        if (!section) return;

        const container = section.querySelector(".product-grid");
        if (!container) return;

        const containerId = container.id;
        const categoryId = categories[containerId];

        if (!categoryId) return;

        event.preventDefault();

        const state = states[containerId];
        if (!state) return;

        state.expanded = !state.expanded;
        state.page = 0;

        renderCategory(categoryId, containerId);

    });

    /* ADD TO CART */

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-to-cart-btn");
        if (!button) return;

        const productId = button.dataset.productId;

        if (typeof window.HOTANI_GET_PRODUCT !== "function") return;

        const product = window.HOTANI_GET_PRODUCT(productId);
        if (!product) return;

        const price = Number(product.offerPrice) > 0
            ? Number(product.offerPrice)
            : Number(product.price);

        if (typeof window.HOTANI_ADD_TO_CART === "function") {

            window.HOTANI_ADD_TO_CART({
                id: product.id,
                name: product.name,
                price: price,
                image: product.image,
                quantity: 1
            });

        }

    });

    /* SLIDER DESIGN + ANIMATION */

    if (!document.getElementById("hotani-slider-style")) {

        const style = document.createElement("style");
        style.id = "hotani-slider-style";

        style.textContent = `

            .hotani-slider-row {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                position: relative;
            }

            .hotani-slider-viewport {
                flex: 1;
                min-width: 0;
                width: 100%;
                overflow: hidden;
                display: block;
            }

            .hotani-slider-track {
                display: flex;
                width: 100%;
                transition: transform 650ms cubic-bezier(0.22, 0.61, 0.36, 1);
                will-change: transform;
            }

            .hotani-slider-slide {
                flex: 0 0 100%;
                width: 100%;
                min-width: 100%;
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 14px;
                align-items: stretch;
            }

            .hotani-slider-arrow {
                width: 40px;
                height: 40px;
                min-width: 40px;
                border: none;
                border-radius: 50%;
                background: #171717;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 19px;
                cursor: pointer;
                transition: background 0.25s ease, transform 0.25s ease;
                z-index: 2;
            }

            .hotani-slider-arrow:hover {
                background: #555555;
                transform: scale(1.08);
            }

            .hotani-slider-expanded .hotani-slider-viewport {
                overflow: visible;
            }

            .hotani-slider-expanded .hotani-slider-arrow {
                display: none !important;
            }

            .hotani-slider-expanded .hotani-slider-viewport {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 14px;
            }

            .collection-view-all {
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 25px auto 40px;
            }

            .view-all-button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                padding: 13px 30px;
                background: #171717;
                color: #ffffff;
                text-decoration: none;
                border-radius: 4px;
                font-weight: 600;
                transition: background 0.25s ease;
            }

            .view-all-button:hover {
                background: #444444;
                color: #ffffff;
            }

            @media (max-width: 768px) {

                .hotani-slider-row {
                    gap: 5px;
                }

                .hotani-slider-slide,
                .hotani-slider-expanded .hotani-slider-viewport {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 9px;
                }

                .hotani-slider-arrow {
                    width: 27px;
                    height: 27px;
                    min-width: 27px;
                    font-size: 14px;
                }

            }

        `;

        document.head.appendChild(style);
    }

    /* START */

    window.HOTANI_RENDER_PRODUCTS = renderAllProducts;

    renderAllProducts();

})();
