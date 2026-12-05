
/* ==========================================
   HOTANI ACRYLIC STORE
   PRODUCT MANAGEMENT DATA
   CUSTOM LED FRAMES INTEGRATED
========================================== */

window.HOTANI_PRODUCTS_DATA = {

    currency: "PKR",

    /* ==========================================
       GRAND OPENING OFFER SETTINGS
    ========================================== */

    offer: {
        name: "GRAND OPENING OFFER",

        startDate: "2026-12-01T00:00:00+05:00",

        endDate: "2026-12-15T23:59:59+05:00"
    },

    /* ==========================================
       PRODUCT CATEGORIES
    ========================================== */

    categories: [

        {
            id: "islamic-calligraphy",
            name: "Islamic Calligraphy",
            slug: "islamic-calligraphy"
        },

        {
            id: "modern-wall-art",
            name: "Modern Wall Art",
            slug: "modern-wall-art"
        },

        {
            id: "acrylic-mirrors",
            name: "Acrylic Mirrors",
            slug: "acrylic-mirrors"
        },

        {
            id: "wall-clocks",
            name: "Wall Clocks",
            slug: "wall-clocks"
        },

        {
            id: "custom-plates",
            name: "Custom Name & Number Plates",
            slug: "custom-plates"
        },

        // CUSTOM LED FRAMES
        {
            id: "custom-led-frames",
            name: "Custom LED Frames",
            slug: "custom-led-frames"
        },

        {
            id: "accessories",
            name: "Acrylic Accessories",
            slug: "accessories"
        },

        {
            id: "wall-decor",
            name: "Wall Decor",
            slug: "wall-decor"
        }

    ],

    /* ==========================================
       ALL PRODUCTS
    ========================================== */

    products: []

};


/* ==========================================
   PRODUCT HELPER FUNCTIONS
========================================== */

window.HOTANI_GET_PRODUCTS = function () {
    return window.HOTANI_PRODUCTS_DATA.products;
};


window.HOTANI_GET_PRODUCT = function (productId) {
    return window.HOTANI_PRODUCTS_DATA.products.find(
        product => product.id === productId
    );
};


window.HOTANI_GET_PRODUCTS_BY_CATEGORY = function (categoryId) {
    return window.HOTANI_PRODUCTS_DATA.products.filter(
        product => product.category === categoryId
    );
};


window.HOTANI_GET_FEATURED_PRODUCTS = function () {
    return window.HOTANI_PRODUCTS_DATA.products.filter(
        product => product.featured === true
    );
};


/* ==========================================
   GRAND OPENING OFFER HELPER
========================================== */

window.HOTANI_GET_OFFER = function (product) {

    const offer = window.HOTANI_PRODUCTS_DATA.offer;

    const now = new Date().getTime();

    const start = new Date(offer.startDate).getTime();

    const end = new Date(offer.endDate).getTime();

    const active = now >= start && now <= end;

    const originalPrice = Number(product.price) || 0;

    const offerPrice = Number(product.offerPrice) || 0;

    return {

        active: active,

        name: offer.name,

        startDate: start,

        endDate: end,

        originalPrice: originalPrice,

        offerPrice: active && offerPrice > 0
            ? offerPrice
            : originalPrice,

        hasDiscount: active && offerPrice > 0

    };

};
