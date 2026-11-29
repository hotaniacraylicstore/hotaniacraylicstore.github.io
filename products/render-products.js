
/* ==========================================
   HOTANI ACRYLIC STORE
   PRODUCT DISPLAY SYSTEM
   4 PRODUCTS + VIEW ALL SYSTEM
========================================== */

(function () {

    const PRODUCTS_LIMIT = 4;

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

        const productLink = getProductLink(product.id);

        return `
            <div class="product-card">

                ${badge}

                <a href="${productLink}" class="product-detail-link">
                    <img
                        src="${escapeHTML(product.image)}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                    >
                </a>

                <div class="product-card-content">

                    <a href="${productLink}" class="product-detail-link">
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
       CATEGORY CONTAINER MAPPING
    ====================================== */

    const categories = {

        "islamic-calligraphy-products":
            "islamic-calligraphy",

        "modern-wall-art-products":
            "modern-wall-art",

        "acrylic-mirror-products":
            "acrylic-mirrors",

        "wall-clock-products":
            "wall-clocks",

        "custom-plates-products":
            "custom-plates",

        "accessories-products":
            "accessories",

        "wall-decor-products":
            "wall-decor"

    };

    /* ======================================
       RENDER CATEGORY PRODUCTS
    ====================================== */

    function renderCategory(categoryId, containerId, showAll) {

        const container = document.getElementById(containerId);

        if (!container) return;

        if (
            typeof window.HOTANI_GET_PRODUCTS_BY_CATEGORY
            !== "function"
        ) {
            container.innerHTML =
                "<p>Products are loading...</p>";

            return;
        }

        const products =
            window.HOTANI_GET_PRODUCTS_BY_CATEGORY(categoryId);

        if (!products || products.length === 0) {

            container.innerHTML = `
                <p class="collection-loading">
                    New products coming soon.
                </p>
            `;

            return;
        }

        // Show only 4 products on homepage
        const visibleProducts = showAll
            ? products
            : products.slice(0, PRODUCTS_LIMIT);

        container.innerHTML = visibleProducts
            .map(product => createProductCard(product))
            .join("");

        // Update View All button
        const section = container.closest(".section-container");

        if (!section) return;

        const viewAllButton =
            section.querySelector(".view-all-button");

        if (!viewAllButton) return;

        if (products.length <= PRODUCTS_LIMIT) {

            viewAllButton.parentElement.style.display = "none";

        } else {

            viewAllButton.parentElement.style.display = "flex";

            viewAllButton.textContent = showAll
                ? "Show Less ↑"
                : "View All →";

            viewAllButton.dataset.expanded =
                showAll ? "true" : "false";

        }

    }

    /* ======================================
       RENDER ALL CATEGORIES
    ====================================== */

    function renderAllProducts() {

        Object.keys(categories).forEach(function (containerId) {

            renderCategory(
                categories[containerId],
                containerId,
                false
            );

        });

    }

    /* ======================================
       VIEW ALL / SHOW LESS
    ====================================== */

    document.addEventListener("click", function (event) {

        const viewAllButton =
            event.target.closest(".view-all-button");

        if (!viewAllButton) return;

        const section =
            viewAllButton.closest(".section-container");

        if (!section) return;

        const container =
            section.querySelector(".product-grid");

        if (!container) return;

        const containerId = container.id;

        const categoryId = categories[containerId];

        if (!categoryId) return;

        event.preventDefault();

        const isExpanded =
            viewAllButton.dataset.expanded === "true";

        // Toggle between 4 products and all products
        renderCategory(
            categoryId,
            containerId,
            !isExpanded
        );

        // Scroll back to category heading
        if (isExpanded) {

            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

    /* ======================================
       ADD TO CART
    ====================================== */

    document.addEventListener("click", function (event) {

        const button =
            event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = button.dataset.productId;

        if (
            typeof window.HOTANI_GET_PRODUCT !== "function"
        ) return;

        const product =
            window.HOTANI_GET_PRODUCT(productId);

        if (!product) return;

        const price = Number(product.offerPrice) > 0
            ? Number(product.offerPrice)
            : Number(product.price);

        if (
            typeof window.HOTANI_ADD_TO_CART === "function"
        ) {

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
       RESPONSIVE PRODUCT GRID
    ====================================== */

    if (!document.getElementById("hotani-product-grid-style")) {

        const style = document.createElement("style");

        style.id = "hotani-product-grid-style";

        style.textContent = `

            .product-grid {
                display: grid;
                grid-template-columns: repeat(4, minmax(0, 1fr));
                gap: 12px;
                width: 100%;
            }

            .product-grid .product-card {
                min-width: 0;
                width: 100%;
            }

            .collection-view-all {
                display: flex;
                justify-content: center;
                align-items: center;
                margin: 10px auto 35px;
            }

            .view-all-button {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                min-width: 110px;
                padding: 14px 28px;
                background: #111;
                color: #fff;
                text-decoration: none;
                border-radius: 5px;
                font-weight: 600;
                transition: 0.3s ease;
            }

            .view-all-button:hover {
                background: #333;
                color: #fff;
            }

            @media (max-width: 768px) {

                .product-grid {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 10px;
                }

            }

            @media (max-width: 420px) {

                .product-grid {
                    grid-template-columns: repeat(2, minmax(0, 1fr));
                    gap: 8px;
                }

            }

        `;

        document.head.appendChild(style);

    }

    /* ======================================
       GLOBAL RENDER FUNCTION
    ====================================== */

    window.HOTANI_RENDER_PRODUCTS = renderAllProducts;

    renderAllProducts();

})();
