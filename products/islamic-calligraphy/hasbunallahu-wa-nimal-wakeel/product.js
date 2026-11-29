
/* ==========================================
   HOTANI ACRYLIC STORE
   HASBUNALLAHU WA NI'MAL WAKEEL
   COLOR VARIATION PRODUCT
========================================== */

(function () {

    const base = "products/islamic-calligraphy/hasbunallahu-wa-nimal-wakeel/images/";

    const product = {

        id: "hasbunallahu-wa-nimal-wakeel",

        name: "Hasbunallahu Wa Ni'mal Wakeel",

        category: "islamic-calligraphy",

        price: 3500,

        offerPrice: 1750,

        badge: "50% OFF",

        image: base + "gold-1.jpg",

        images: [
            base + "gold-2.jpg"
        ],

        colors: [
            {
                id: "gold",
                name: "Gold Mirror Acrylic",
                images: [
                    base + "gold-1.jpg",
                    base + "gold-2.jpg"
                ]
            },
            {
                id: "black",
                name: "Black Matte Wooden",
                images: [
                    base + "black-1.jpg",
                    base + "black-2.jpg"
                ]
            }
        ],

        sizes: [
            "24 x 8 Inch",
            "32 x 8 Inch"
        ],

        stock: 9

    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);

})();
