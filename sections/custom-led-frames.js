/* ==========================================
   HOTANI ACRYLIC STORE
   CUSTOM LED FRAMES SECTION
========================================== */

(function () {

    const section = document.getElementById(
        "custom-led-frames-collection"
    );

    if (!section) return;

    section.innerHTML = `

        <div class="section-container">

            <div class="section-heading">

                <span class="section-subtitle">
                    Personalized Lighting
                </span>

                <h2>Custom LED Wall Frames</h2>

                <p>
                    Personalized golden portraits with
                    beautiful warm LED lighting.
                </p>

            </div>

            <div class="product-grid" id="custom-led-frames-products">

                <p class="collection-loading">
                    Products are loading...
                </p>

            </div>

        </div>

    `;

})();
