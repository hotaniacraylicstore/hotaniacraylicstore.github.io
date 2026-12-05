/* HOTANI ACRYLIC STORE - HEADER + LIVE PRODUCT SEARCH */
(function () {
    const header = document.getElementById("site-header");
    if (!header) return;

    header.innerHTML = `
        <div class="header-container">
            <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>
            <a href="index.html" class="store-logo" aria-label="HOTANI ACRYLIC STORE home">
                <img src="images/logo/Logo.jpg" alt="HOTANI ACRYLIC STORE">
            </a>
            <div class="header-search" role="search">
                <input type="search" id="store-search" placeholder="Search acrylic decor, calligraphy, mirrors..." autocomplete="off" aria-label="Search products" aria-controls="store-search-results" aria-expanded="false">
                <button id="search-button" type="button" aria-label="Search products"><span aria-hidden="true">⌕</span></button>
                <div class="search-results" id="store-search-results" role="listbox" hidden></div>
            </div>
            <div class="header-actions">
                <a href="pages/contact.html" class="header-account"><span aria-hidden="true">♙</span><small>Contact</small></a>
                <button class="header-cart" id="open-cart" type="button" aria-label="Shopping cart"><span aria-hidden="true">🛒</span><small>Cart</small><b id="cart-count">0</b></button>
            </div>
        </div>
    `;

    const input = header.querySelector("#store-search");
    const searchButton = header.querySelector("#search-button");
    const resultsBox = header.querySelector("#store-search-results");
    let currentResults = [];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>\"']/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#039;" }[ch]));
    }

    function getProducts() {
        return typeof window.HOTANI_GET_PRODUCTS === "function" ? window.HOTANI_GET_PRODUCTS() : [];
    }

    function productUrl(product) {
        return "pages/product-details.html?id=" + encodeURIComponent(product.id);
    }

    function closeResults() {
        resultsBox.hidden = true;
        input.setAttribute("aria-expanded", "false");
    }

    function renderResults() {
        const query = input.value.trim().toLocaleLowerCase();
        if (!query) { currentResults = []; closeResults(); return; }
        const terms = query.split(/\s+/).filter(Boolean);
        currentResults = getProducts().filter(product => {
            const haystack = [product.name, product.category, product.id, product.description].join(" ").toLocaleLowerCase();
            return terms.every(term => haystack.includes(term));
        }).slice(0, 7);
        if (!currentResults.length) {
            resultsBox.innerHTML = '<div class="search-empty">No products found. Try another keyword.</div>';
        } else {
            resultsBox.innerHTML = currentResults.map(product => {
                const price = Number(product.offerPrice) > 0 ? product.offerPrice : product.price;
                return `<a class="search-result-item" role="option" href="${productUrl(product)}">
                    <img src="${escapeHTML(product.image || "")}" alt="" loading="lazy">
                    <span class="search-result-copy"><strong>${escapeHTML(product.name)}</strong><small>${escapeHTML(String(product.category || "").replace(/-/g," "))}</small></span>
                    <b>${price ? "Rs. " + Number(price).toLocaleString("en-PK") : "View"}</b>
                </a>`;
            }).join("");
        }
        resultsBox.hidden = false;
        input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("input", renderResults);
    input.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            if (currentResults.length) window.location.href = productUrl(currentResults[0]);
            else renderResults();
        }
        if (event.key === "Escape") closeResults();
    });
    searchButton.addEventListener("click", () => {
        if (!input.value.trim()) { input.focus(); return; }
        renderResults();
        input.focus();
    });
    document.addEventListener("click", event => {
        if (!header.querySelector(".header-search").contains(event.target)) closeResults();
    });

    // Mobile: pin the header after its original position has scrolled away.
    // A spacer preserves the document layout while the header is fixed.
    const sticky = document.getElementById("sticky-site-header");
    if (sticky) {
        let spacer = document.getElementById("hotani-mobile-header-spacer");
        if (!spacer) {
            spacer = document.createElement("div");
            spacer.id = "hotani-mobile-header-spacer";
            spacer.setAttribute("aria-hidden", "true");
            sticky.insertAdjacentElement("afterend", spacer);
        }

        let headerStart = 0;
        let ticking = false;

        function measureHeaderStart() {
            sticky.classList.remove("hotani-mobile-fixed");
            spacer.style.height = "0px";
            headerStart = window.scrollY + sticky.getBoundingClientRect().top;
            updateMobileHeader();
        }

        function updateMobileHeader() {
            const mobile = window.matchMedia("(max-width: 900px)").matches;
            const shouldPin = mobile && window.scrollY >= headerStart;
            sticky.classList.toggle("hotani-mobile-fixed", shouldPin);
            spacer.style.height = shouldPin ? sticky.offsetHeight + "px" : "0px";

            // Desktop keeps the original hide-on-scroll-down interaction.
            if (!mobile) {
                const y = window.scrollY || 0;
                const searchFocused = header.contains(document.activeElement);
                if (y < 100 || searchFocused) sticky.classList.remove("is-hidden");
            } else {
                sticky.classList.remove("is-hidden");
            }
        }

        window.addEventListener("scroll", () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
                updateMobileHeader();
                ticking = false;
            });
        }, { passive: true });

        window.addEventListener("resize", measureHeaderStart, { passive: true });
        window.addEventListener("load", measureHeaderStart, { once: true });
        header.addEventListener("focusin", () => sticky.classList.remove("is-hidden"));
        measureHeaderStart();
    }

    // Mobile menu toggles the existing navigation list.
    const menuButton = header.querySelector("#mobile-menu-btn");
    const nav = document.getElementById("main-navigation");
    if (menuButton && nav) {
        menuButton.addEventListener("click", () => {
            const open = nav.classList.toggle("mobile-nav-open");
            menuButton.setAttribute("aria-expanded", String(open));
            menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });
        nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
            nav.classList.remove("mobile-nav-open");
            menuButton.setAttribute("aria-expanded", "false");
        }));
    }
})();