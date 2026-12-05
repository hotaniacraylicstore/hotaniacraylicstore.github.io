/* HOTANI ACRYLIC STORE
   3D CUSTOM ACRYLIC HOUSE NAME PLATE - BLACK & YELLOW PREMIUM
*/
(function () {
    "use strict";

    const product = {
        id: "3d-custom-acrylic-house-name-plate-black-yellow-premium-design",
        code: "HOTANI-CNP-3D001",
        name: "3D Custom Acrylic House Name Plate – Black & Yellow Premium Design",
        category: "custom-plates",
        description: "Give your home entrance a stylish and premium look with our 3D Custom Acrylic House Name Plate. Featuring an elegant black and yellow combination, layered 3D acrylic lettering, and a beautiful decorative design, this name plate adds a unique touch to your home exterior.",
        features: [
            "Premium 3D layered acrylic design",
            "Attractive black and yellow colour combination",
            "Personalized house name and number",
            "Stylish decorative wall-mounted design",
            "Ideal for homes, villas, and house entrances"
        ],
        price: 3998,
        offerPrice: 1999,
        badge: "50% OFF",
        image: "products/custom-plates/name-plates/3D Custom Acrylic House Name Plate – Black & Yellow Premium Design/images/main.jpg",
        images: [
            "products/custom-plates/name-plates/3D Custom Acrylic House Name Plate – Black & Yellow Premium Design/images/image-2.jpg"
        ],
        sizes: [
            { name: "10 × 10 Inches", width: 10, height: 10, unit: "inches", price: 2998, offerPrice: 1499 },
            { name: "12 × 12 Inches", width: 12, height: 12, unit: "inches", price: 3398, offerPrice: 1699 },
            { name: "14 × 14 Inches", width: 14, height: 14, unit: "inches", price: 3998, offerPrice: 1999 }
        ]
    };

    window.HOTANI_PRODUCTS_DATA = window.HOTANI_PRODUCTS_DATA || {};
    window.HOTANI_PRODUCTS_DATA.products = window.HOTANI_PRODUCTS_DATA.products || [];
    const index = window.HOTANI_PRODUCTS_DATA.products.findIndex(item => item.id === product.id);
    if (index >= 0) window.HOTANI_PRODUCTS_DATA.products[index] = product;
    else window.HOTANI_PRODUCTS_DATA.products.push(product);
})();
