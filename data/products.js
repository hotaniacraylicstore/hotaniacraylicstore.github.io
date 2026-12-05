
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
   FREQUENTLY BOUGHT TOGETHER
   Curated product pairings for each product.
   Keep each product's recommendations separate.
========================================== */

window.HOTANI_FREQUENTLY_BOUGHT_TOGETHER = {
    "fabi-ayyi-ala-i-rabbikuma-tukazziban": ["round-ayatul-kursi", "gold-acrylic-bismillah", "hasbunallahu-wa-nimal-wakeel"],
    "gold-acrylic-bismillah": ["horizontal-kalma-tayyiba", "round-ayatul-kursi", "mashaallah-gold-acrylic"],
    "hasbunallahu-wa-nimal-wakeel": ["mashaallah-la-quwwata", "round-kalma-tayyiba", "gold-acrylic-bismillah"],
    "horizontal-kalma-tayyiba": ["round-kalma-tayyiba", "gold-acrylic-bismillah", "islamic-3-frame-vertical-wall-art"],
    "islamic-3-frame-vertical-wall-art": ["round-ayatul-kursi", "horizontal-kalma-tayyiba", "mashaallah-islamic-wall-art"],
    "islamic-kitchen-bismillah-alhamdulillah": ["gold-acrylic-bismillah", "mashaallah-gold-acrylic", "round-kalma-tayyiba"],
    "mashaallah-gold-acrylic": ["mashaallah-islamic-wall-art", "gold-acrylic-bismillah", "round-ayatul-kursi"],
    "mashaallah-islamic-wall-art": ["mashaallah-gold-acrylic", "horizontal-kalma-tayyiba", "round-kalma-tayyiba"],
    "mashaallah-la-quwwata": ["hasbunallahu-wa-nimal-wakeel", "mashaallah-islamic-wall-art", "gold-acrylic-bismillah"],
    "round-ayatul-kursi": ["round-kalma-tayyiba", "gold-acrylic-bismillah", "fabi-ayyi-ala-i-rabbikuma-tukazziban"],
    "round-kalma-tayyiba": ["round-ayatul-kursi", "horizontal-kalma-tayyiba", "gold-acrylic-bismillah"],
    "luxury-gold-black-roman-numeral": ["gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor", "acrylic-big-circle-decor-mirrors-set"],
    "kashmiri-leaf-wall-decor": ["silver-gold-leaf-mirror-wall-decor", "gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor"],
    "silver-gold-leaf-mirror-wall-decor": ["kashmiri-leaf-wall-decor", "gold-acrylic-flower-wall-decor", "acrylic-mirrors-wall-decor"],
    "gold-acrylic-flower-wall-decor": ["silver-gold-leaf-mirror-wall-decor", "kashmiri-leaf-wall-decor", "luxury-gold-black-roman-numeral"],
    "acrylic-mirrors-wall-decor": ["acrylic-big-circle-decor-mirrors-set", "zz-mirrors-wall-decor", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "zz-mirrors-wall-decor": ["acrylic-mirrors-wall-decor", "acrylic-big-circle-decor-mirrors-set", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "acrylic-big-circle-decor-mirrors-set": ["zz-mirrors-wall-decor", "acrylic-mirrors-wall-decor", "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror"],
    "self-adhesive-unbreakable-imported-oval-shape-acrylic-mirror": ["acrylic-big-circle-decor-mirrors-set", "acrylic-mirrors-wall-decor", "zz-mirrors-wall-decor"],
    "black-white-acrylic-house-name-plate": ["custom-led-wall-frame", "luxury-gold-black-roman-numeral", "gold-acrylic-flower-wall-decor"],
    "3d-custom-acrylic-house-name-plate-black-yellow-premium-design": ["black-white-acrylic-house-name-plate", "custom-led-wall-frame", "luxury-gold-black-roman-numeral"],
    "custom-led-wall-frame": ["black-white-acrylic-house-name-plate", "gold-acrylic-bismillah", "luxury-gold-black-roman-numeral"]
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
