
(function () {

    const product = {
        id: "black-white-acrylic-house-name-plate",

        name: "Black & White Acrylic House Name Plate – Custom Name",

        category: "custom-plates",

        price: 3250,

        offerPrice: 2850,

        badge: "12% OFF",

        image: "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/main.jpg",

        images: [
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/main.jpg",
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-2.jpg",
            "products/custom-plates/name-plates/black-white-acrylic-house-name-plate/images/image-3.jpg"
        ],

        description: "Black & White Acrylic House Name Plate – Custom Name Home Sign.",

        personalisation: {
            free: true,
            nameField: true,
            messageField: true,
            artworkUpload: true,
            acceptedFormats: ["jpg", "jpeg", "png", "pdf"],
            minimumResolution: "1000x1000px",
            whatsappProof: true
        }
    };

    if (window.HOTANI_PRODUCTS_DATA) {
        window.HOTANI_PRODUCTS_DATA.products.push(product);
    }

})();
