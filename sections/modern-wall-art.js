
/* ==========================================
   HOTANI ACRYLIC STORE
   MODERN WALL ART PRODUCTS
========================================== */

(function () {

    const container = document.getElementById("modern-wall-art-products");

    if (!container) return;

    const product = {
        id: "kashmiri-leaf-wall-decor",
        name: "Kashmiri Leaf Wall Décor",
        price: 2696,
        offerPrice: 1348,
        badge: "50% OFF",
        image: "products/modern-wall-art/kashmiri-leaf-wall-decor/images/main.jpg",
        link: "pages/product.html?id=kashmiri-leaf-wall-decor"
    };

    container.innerHTML += `
        <div class="product-card">
            <a href="${product.link}">
                <img src="${product.image}" alt="${product.name}">
            </a>

            <h3>${product.name}</h3>

            <p>
                <del>Rs. ${product.price.toLocaleString("en-PK")}</del>
                <strong>Rs. ${product.offerPrice.toLocaleString("en-PK")}</strong>
            </p>

            <span class="product-badge">${product.badge}</span>

            <a href="${product.link}" class="view-product-btn">
                View Product
            </a>
        </div>
    `;

})();
