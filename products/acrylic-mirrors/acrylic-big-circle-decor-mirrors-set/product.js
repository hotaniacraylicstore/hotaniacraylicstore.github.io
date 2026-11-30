(function () {
    const product = {
        id: "acrylic-big-circle-decor-mirrors-set",
        name: "Acrylic Big Circle Decor Mirrors Set",
        category: "acrylic-mirrors",

        price: 5400,
        offerPrice: 2700,
        badge: "50% OFF",

        stock: 91,

        image: "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/main.jpg",

        images: [
            "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/image-2.jpg",
            "products/acrylic-mirrors/acrylic-big-circle-decor-mirrors-set/images/image-3.jpg"
        ],

        customPieces: {
            minimum: 10,
            pricePerPiece: 2700 / 26,
            defaultPieces: {
                large: 2,
                medium: 3,
                small: 5
            }
        }
    };

    window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
