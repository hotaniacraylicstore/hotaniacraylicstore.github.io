
/* ==========================================
   HOTANI ACRYLIC STORE
   CUSTOM LED WALL FRAME
   PRODUCT CODE: HOTANI-LED-CLF001
========================================== */

(function () {

    const product = {
        id: "custom-led-wall-frame",

        name: "Custom LED Wall Frame – Personalized Golden Portrait with Warm LED Light",

        category: "custom-led-frames",

        price: 9000,

        offerPrice: 4500,

        badge: "50% OFF",

        image: "products/custom-led-frames/custom-led-wall-frame/images/main.jpg",

        images: [
            "products/custom-led-frames/custom-led-wall-frame/images/main.jpg",
            "products/custom-led-frames/custom-led-wall-frame/images/image-2.jpg"
        ],

        sizes: [
            {
                name: "Small",
                width: 10,
                height: 13,
                unit: "Inch",
                price: 9000,
                offerPrice: 4500
            },
            {
                name: "Medium",
                width: 18,
                height: 12,
                unit: "Inch",
                price: 11000,
                offerPrice: 5500
            },
            {
                name: "Large",
                width: 22,
                height: 18,
                unit: "Inch",
                price: 15000,
                offerPrice: 7500
            }
        ],

        stock: 100
    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);

})();
