
/* ==========================================
   HOTANI ACRYLIC STORE
   BLACK & WHITE ACRYLIC HOUSE NAME PLATE
========================================== */

(function () {

    const product = {

        id: "black-white-acrylic-house-name-plate",

        name: "Black & White Acrylic House Name Plate – Custom Name",

        // IMPORTANT: Must match data/products.js category ID
        category: "custom-plates",

        price: 3250,

        offerPrice: 2850,

        badge: "12% OFF",

        image: "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/main.jpg",

        images: [
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/main.jpg",
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-2.jpg",
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-3.jpg"
        ]

    };

    // Prevent duplicate product registration
    window.HOTANI_PRODUCTS_DATA =
        window.HOTANI_PRODUCTS_DATA || {};

    window.HOTANI_PRODUCTS_DATA.products =
        window.HOTANI_PRODUCTS_DATA.products || [];

    const existingIndex =
        window.HOTANI_PRODUCTS_DATA.products.findIndex(
            item => item.id === product.id
        );

    if (existingIndex >= 0) {

        window.HOTANI_PRODUCTS_DATA.products[existingIndex] = product;

    } else {

        window.HOTANI_PRODUCTS_DATA.products.push(product);

    }

})();

