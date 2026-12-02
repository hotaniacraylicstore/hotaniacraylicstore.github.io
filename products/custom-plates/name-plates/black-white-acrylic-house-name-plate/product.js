/* ==========================================
   HOTANI ACRYLIC STORE
   BLACK & WHITE ACRYLIC HOUSE NAME PLATE
========================================== */

(function () {

    const product = {

        id: "black-white-acrylic-house-name-plate",

        name: "Black & White Acrylic House Name Plate – Custom Name",

        category: "custom-plates",

        // Per square foot price
        price: 2500,
        offerPrice: 2500,
        badge: "",

        image: "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/main.jpg",

        images: [
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-2.jpg",
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-3.jpg"
        ],

        // Available fixed sizes
        sizes: [
            {
                name: "1 × 1 Feet",
                width: 1,
                height: 1,
                price: 2500
            },
            {
                name: "1 × 2 Feet",
                width: 1,
                height: 2,
                price: 5000
            }
        ],

        // Custom size settings
        customSize: {
            enabled: true,
            minimumWidth: 1,
            minimumHeight: 1,
            pricePerSquareFoot: 2500,
            unit: "feet"
        }

    };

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
