(function () {
    const product = {
        id: "acrylic-mirrors-wall-decor",
        name: "Acrylic Mirrors Wall Decor",
        category: "acrylic-mirrors",

        price: 3500,
        offerPrice: 1750,
        badge: "50% OFF",

        stock: 100,

        image: "products/acrylic-mirrors/acrylic-mirrors-wall-decor/images/main.jpg",

        images: [
            "products/acrylic-mirrors/acrylic-mirrors-wall-decor/images/image-2.jpg",
            "products/acrylic-mirrors/acrylic-mirrors-wall-decor/images/image-3.jpg"
        ],

        customPieces: {
            minimum: 10,
            pricePerPiece: 72.92
        }
    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
