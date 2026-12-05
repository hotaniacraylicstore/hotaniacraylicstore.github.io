
/* ==========================================
   HOTANI ACRYLIC STORE
   PRODUCT SLIDER + GRAND OPENING PRICING
========================================== */

(function () {

    "use strict";

    const LIMIT = 4;
    let campaignRefreshTimer = null;

    const categories = {
        "islamic-calligraphy-products": "islamic-calligraphy",
        "modern-wall-art-products": "modern-wall-art",
        "acrylic-mirror-products": "acrylic-mirrors",
        "wall-clock-products": "wall-clocks",
        "custom-plates-products": "custom-plates",
        "custom-led-frames-products": "custom-led-frames",
        "accessories-products": "accessories",
        "wall-decor-products": "wall-decor"
    };

    const states = {};

    const categoryLinks = {
        "islamic-calligraphy": "pages/islamic-calligraphy.html",
        "modern-wall-art": "pages/modern-wall-art.html",
        "acrylic-mirrors": "pages/acrylic-mirrors.html",
        "wall-clocks": "pages/wall-clocks.html",
        "custom-plates": "pages/custom-plates.html",
        "custom-led-frames": "pages/collections.html?category=custom-led-frames",
        "accessories": "pages/collections.html?category=accessories",
        "wall-decor": "pages/collections.html?category=wall-decor"
    };

    function formatPrice(price) {
        return "Rs. " + Number(price || 0).toLocaleString("en-PK");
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

    /* GRAND OPENING PRICE */

    function getProductPricing(product) {

        if (typeof window.HOTANI_GET_OFFER === "function") {

            const offer = window.HOTANI_GET_OFFER(product);

            return {
                originalPrice: Number(offer.originalPrice) || Number(product.price) || 0,
                salePrice: Number(offer.offerPrice) || Number(product.price) || 0,
                hasDiscount: Boolean(offer.active && offer.hasDiscount),
                campaignActive: Boolean(offer.active)
            };
        }

        const originalPrice = Number(product.price) || 0;
        const oldOfferPrice = Number(product.offerPrice) || 0;

        return {
            originalPrice,
            salePrice: oldOfferPrice > 0 ? oldOfferPrice : originalPrice,
            hasDiscount: oldOfferPrice > 0,
            campaignActive: false
        };
    }

    /* REFRESH WHEN CAMPAIGN STARTS OR ENDS */

    function scheduleCampaignRefresh() {

        clearTimeout(campaignRefreshTimer);

        const campaign = window.HOTANI_PRODUCTS_DATA?.offer;

        if (!campaign) return;

        const now = Date.now();
        const start = new Date(campaign.startDate).getTime();
        const end = new Date(campaign.endDate).getTime();

        let nextChange = null;

        if (now < start) {
            nextChange = start;
        } else if (now <= end) {
            nextChange = end + 1000;
        }

        if (nextChange !== null) {

            const delay = Math.max(1000, nextChange - now);

            campaignRefreshTimer = setTimeout(function () {
                renderAllProducts();
            }, Math.min(delay, 2147480000));
        }
    }

    function getProductLink(productId) {

        const isPagesFolder =
            window.location.pathname.includes("/pages/");

        const pagePath = isPagesFolder
            ? "product-details.html"
            : "pages/product-details.html";

        return pagePath + "?id=" + encodeURIComponent(productId);
    }

    function getCategoryPageLink(categoryId) {

        const isPagesFolder =
            window.location.pathname.includes("/pages/");

        let link = categoryLinks[categoryId];

        if (!link) return "#";

        if (isPagesFolder) {
            link = link.replace("pages/", "");
        }

        return link;
    }

    /* PRODUCT CARD */

    function createProductCard(product) {

        const pricing = getProductPricing(product);

        const price = pricing.salePrice;

        const oldPrice = pricing.hasDiscount
            ? `<span class="old-price">${formatPrice(pricing.originalPrice)}</span>`
            : "";

        const badge = pricing.hasDiscount
            ? `<span class="sale-badge">GRAND OPENING</span>`
            : product.badge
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
                        type="button"
                    >
                        Add to Cart
                    </button>

                </div>
            </div>
        `;
    }

    /* CATEGORY STATE */

    function getState(containerId) {

        if (!states[containerId]) {
            states[containerId] = {
                page: 0
            };
        }

        return states[containerId];
    }

    /* SLIDER SETUP */

    function setupSlider(container) {

        if (container.closest(".hotani-slider-row")) {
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

    /* VIEW ALL PAGE LINK */

    function setupViewAllLink(section, categoryId) {

        if (!section) return;

        let wrapper = section.querySelector(".collection-view-all");

        if (!wrapper) {
            wrapper = document.createElement("div");
            wrapper.className = "collection-view-all";
            section.appendChild(wrapper);
        }

        let link = wrapper.querySelector(".view-all-button");

        if (!link) {
            link = document.createElement("a");
            link.className = "view-all-button";
            wrapper.appendChild(link);
        }

        link.href = getCategoryPageLink(categoryId);
        link.textContent = "View All Products →";
        link.removeAttribute("role");

        wrapper.style.display = "flex";
    }

    /* UPDATE ARROWS */

    function updateArrows(wrapper, state, products) {

        const previous = wrapper.querySelector(".hotani-prev");
        const next = wrapper.querySelector(".hotani-next");

        const totalPages = Math.ceil(products.length / LIMIT);

        previous.style.display =
            state.page > 0 ? "flex" : "none";

        next.style.display =
            state.page < totalPages - 1 ? "flex" : "none";
    }

    /* RENDER CATEGORY */

    function renderCategory(categoryId, containerId) {

        const container = document.getElementById(containerId);

        if (!container) return;

        const section = container.closest(".section-container");

        if (section) {
            setupViewAllLink(section, categoryId);
        }

        if (typeof window.HOTANI_GET_PRODUCTS_BY_CATEGORY !== "function") {
            container.innerHTML = "<p>Products are loading...</p>";
            return;
        }

        const products =
            window.HOTANI_GET_PRODUCTS_BY_CATEGORY(categoryId) || [];

        const state = getState(containerId);

        if (products.length === 0) {

            container.innerHTML =
                '<p class="collection-loading">New products coming soon.</p>';

            return;
        }

        setupSlider(container);

        const wrapper = container.closest(".hotani-slider-row");

        const totalPages = Math.ceil(products.length / LIMIT);

        if (state.page >= totalPages) {
            state.page = Math.max(0, totalPages - 1);
        }

        let slidesHTML = "";

        for (let i = 0; i < totalPages; i++) {

            const start = i * LIMIT;

            const pageProducts = products.slice(
                start,
                start + LIMIT
            );

            slidesHTML += `
                <div class="hotani-slider-slide">
                    ${pageProducts.map(createProductCard).join("")}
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
    }

    /* RENDER ALL CATEGORIES */

    function renderAllProducts() {

        Object.keys(categories).forEach(function (containerId) {

            renderCategory(
                categories[containerId],
                containerId
            );

        });

        scheduleCampaignRefresh();
    }

    /* LEFT / RIGHT SLIDER BUTTONS */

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

        const state = getState(containerId);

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

    /* ADD TO CART */

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = button.dataset.productId;

        if (typeof window.HOTANI_GET_PRODUCT !== "function") return;

        const product = window.HOTANI_GET_PRODUCT(productId);

        if (!product) return;

        const pricing = getProductPricing(product);

        if (typeof window.HOTANI_ADD_TO_CART === "function") {

            window.HOTANI_ADD_TO_CART({
                id: product.id,
                name: product.name,
                price: pricing.salePrice,
                image: product.image,
                quantity: 1
            });

        }

    });

    /* SLIDER CSS */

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
                cursor: pointer;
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

                .hotani-slider-slide {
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
