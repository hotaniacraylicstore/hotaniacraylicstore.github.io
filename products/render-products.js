
/* ==========================================
   HOTANI ACRYLIC STORE
   PRODUCT SLIDER SYSTEM
   4 PRODUCTS + LEFT RIGHT + VIEW ALL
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

    /* ======================================
       PRODUCT CARD
    ====================================== */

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
                        <span class="sale-price">
                            ${formatPrice(price)}
                        </span>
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

    /* ======================================
       CREATE SLIDER WRAPPER
    ====================================== */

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

    }

    /* ======================================
       CATEGORY RENDER
    ====================================== */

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
            container.innerHTML = `
                <p class="collection-loading">
                    New products coming soon.
                </p>
            `;
            return;
        }

        setupSlider(container);

        const wrapper = container.parentElement;

        const previous = wrapper.querySelector(".hotani-prev");
        const next = wrapper.querySelector(".hotani-next");

        let visibleProducts;

        if (state.expanded) {

            visibleProducts = products;

        } else {

            const start = state.page * LIMIT;

            visibleProducts = products.slice(start, start + LIMIT);

        }

        container.innerHTML = visibleProducts
            .map(product => createProductCard(product))
            .join("");

        /* ARROW VISIBILITY */

        const hasMultiplePages = products.length > LIMIT;

        wrapper.classList.toggle(
            "hotani-slider-expanded",
            state.expanded
        );

        previous.style.display =
            hasMultiplePages && !state.expanded && state.page > 0
                ? "flex"
                : "none";

        next.style.display =
            hasMultiplePages && !state.expanded &&
            (state.page + 1) * LIMIT < products.length
                ? "flex"
                : "none";

        /* VIEW ALL BUTTON */

        const section = container.closest(".section-container");

        if (!section) return;

        const viewAll = section.querySelector(".view-all-button");

        if (!viewAll) return;

        const buttonContainer = viewAll.parentElement;

        if (products.length <= LIMIT) {

            buttonContainer.style.display = "none";

        } else {

            buttonContainer.style.display = "flex";

            viewAll.textContent = state.expanded
                ? "Show Less ↑"
                : "View All →";

            viewAll.dataset.expanded =
                state.expanded ? "true" : "false";

        }

    }

    /* ======================================
       RENDER ALL CATEGORIES
    ====================================== */

    function renderAllProducts() {

        Object.keys(categories).forEach(function (containerId) {

            renderCategory(
                categories[containerId],
                containerId
            );

        });

    }

    /* ======================================
       LEFT / RIGHT ARROWS
    ====================================== */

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

        if (next && (state.page + 1) * LIMIT < products.length) {
            state.page++;
        }

        if (previous && state.page > 0) {
            state.page--;
        }

        renderCategory(categoryId, containerId);

    });

    /* ======================================
       VIEW ALL / SHOW LESS
    ====================================== */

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

    /* ======================================
       ADD TO CART
    ====================================== */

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

    /* ======================================
       SLIDER DESIGN
    ====================================== */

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

            .hotani-slider-row > .product-grid {
                flex: 1;
                min-width: 0;
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 14px;
            }

            .hotani-slider-arrow {
                width: 38px;
                height: 38px;
                min-width: 38px;
                border: none;
                border-radius: 50%;
                background: #171717;
                color: #ffffff;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 19px;
                cursor: pointer;
                transition: 0.25s ease;
                z-index: 2;
            }

            .hotani-slider-arrow:hover {
                background: #555555;
                transform: scale(1.08);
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
                transition: 0.25s ease;
            }

            .view-all-button:hover {
                background: #444444;
                color: #ffffff;
            }

            @media (max-width: 768px) {

                .hotani-slider-row {
                    gap: 5px;
                }

                .hotani-slider-row > .product-grid {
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

    /* ======================================
       START SYSTEM
    ====================================== */

    window.HOTANI_RENDER_PRODUCTS = renderAllProducts;

    renderAllProducts();

})();
