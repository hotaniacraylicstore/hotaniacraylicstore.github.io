/* ==========================================
   HOTANI ACRYLIC STORE
   KASHMIRI LEAF WALL DECOR
========================================== */

(function () {

    const product = {

        id: "kashmiri-leaf-wall-decor",

        name: "Kashmiri Leaf Wall Décor",

        category: "modern-wall-art",

        price: 3000,

        offerPrice: 1500,

        badge: "50% OFF",

        stock: 9,

        image: "products/modern-wall-art/kashmiri-leaf-wall-decor/images/main.jpg",

        images: [
            "products/modern-wall-art/kashmiri-leaf-wall-decor/images/image-2.jpg",
            "products/modern-wall-art/kashmiri-leaf-wall-decor/images/image-3.jpg"
        ],

        // Pieces options
        pieces: [10, 18],

        customPieces: {
            options: [10, 18],
            minimum: 10,
            maximum: 18,
            pricePerPiece: 150
        },

        // Available sizes
        sizes: [
            "6 x 6 Inch",
            "8 x 8 Inch"
        ],

        // Custom size calculator
        customSize: true,

        customMinWidth: 6,

        customMinHeight: 6

    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);

})();
