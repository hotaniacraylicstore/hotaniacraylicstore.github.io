(function () {
    const product = {
        id: "acrylic-big-circle-decor-mirrors-set",
        name: "Acrylic Big Circle Decor Mirrors Set",
        category: "acrylic-mirrors",

        price: 5400,
        offerPrice: 2700,
        badge: "50% OFF",

        // Per piece price
        piecePrice: 270,

        stock: 91,

        image: "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/main.jpg",

        images: [
            "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/image-2.jpg",
            "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/image-3.jpg"
        ],

        customPieces: {
            minimum: 10,
            maximum: 91,

            // Rs. 270 per piece
            pricePerPiece: 270,

            defaultPieces: {
                large: 2,
                medium: 3,
                small: 5
            },

            fivePieceBreakdown: {
                large: 1,
                medium: 1,
                small: 3
            },

            package26: {
                large: 6,
                medium: 7,
                small: 13
            },

            addStep: 5
        }
    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
