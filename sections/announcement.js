
/* ==========================================
   HOTANI ACRYLIC STORE
   ANNOUNCEMENT + GRAND OPENING COUNTDOWN
========================================== */

(function () {

    "use strict";

    const section = document.getElementById("announcement-bar");

    if (!section) return;

    section.innerHTML = `
        <div class="announcement-content">
            <p>
                Welcome to HOTANI ACRYLIC STORE
                <span> | </span>
                Discover Premium Wall Decor
            </p>
        </div>
    `;

    const style = document.createElement("style");

    style.textContent = `
        #hotani-grand-opening {
            display: none;
            width: 100%;
            box-sizing: border-box;
            padding: 13px 15px;
            text-align: center;
            color: #ffffff;
            background: linear-gradient(110deg, #172d2b, #075b50, #172d2b);
            font-family: inherit;
            position: relative;
            overflow: hidden;
        }

        #hotani-grand-opening.active {
            display: block;
        }

        .hotani-grand-title {
            font-size: 19px;
            font-weight: 800;
            letter-spacing: 1.5px;
            margin-bottom: 5px;
        }

        .hotani-grand-message {
            font-size: 13px;
            margin-bottom: 9px;
        }

        .hotani-grand-timer {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 9px;
            flex-wrap: wrap;
        }

        .hotani-time-box {
            min-width: 48px;
            padding: 6px 8px;
            background: rgba(255,255,255,0.13);
            border: 1px solid rgba(255,255,255,0.25);
            border-radius: 5px;
        }

        .hotani-time-number {
            display: block;
            font-size: 19px;
            font-weight: 800;
            line-height: 1.2;
        }

        .hotani-time-label {
            display: block;
            font-size: 9px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .hotani-grand-expired {
            font-size: 14px;
            font-weight: 700;
        }

        @media (max-width: 480px) {
            #hotani-grand-opening {
                padding: 11px 8px;
            }

            .hotani-grand-title {
                font-size: 16px;
            }

            .hotani-grand-message {
                font-size: 11px;
            }

            .hotani-time-box {
                min-width: 40px;
                padding: 5px;
            }

            .hotani-time-number {
                font-size: 16px;
            }
        }
    `;

    document.head.appendChild(style);

    const campaign = window.HOTANI_PRODUCTS_DATA?.offer;

    if (!campaign) {
        console.warn("HOTANI: Campaign settings not found.");
        return;
    }

    const startTime = new Date(campaign.startDate).getTime();
    const endTime = new Date(campaign.endDate).getTime();

    const banner = document.createElement("div");

    banner.id = "hotani-grand-opening";

    section.insertAdjacentElement("afterend", banner);

    let timerInterval = null;

    function updateCampaign() {

        const now = Date.now();

        if (now < startTime) {

            banner.classList.remove("active");

            clearInterval(timerInterval);

            return;
        }

        if (now > endTime) {

            banner.innerHTML = `
                <div class="hotani-grand-expired">
                    Grand Opening Offer Has Ended
                </div>
            `;

            banner.classList.remove("active");

            clearInterval(timerInterval);

            return;
        }

        banner.classList.add("active");

        const remaining = endTime - now;

        const days = Math.floor(remaining / 86400000);
        const hours = Math.floor((remaining % 86400000) / 3600000);
        const minutes = Math.floor((remaining % 3600000) / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);

        banner.innerHTML = `
            <div class="hotani-grand-title">
                🎉 GRAND OPENING OFFER 🎉
            </div>

            <div class="hotani-grand-message">
                Celebrate with exclusive discounts across our store!
            </div>

            <div class="hotani-grand-timer">

                <div class="hotani-time-box">
                    <span class="hotani-time-number">${days}</span>
                    <span class="hotani-time-label">Days</span>
                </div>

                <div class="hotani-time-box">
                    <span class="hotani-time-number">${String(hours).padStart(2, "0")}</span>
                    <span class="hotani-time-label">Hours</span>
                </div>

                <div class="hotani-time-box">
                    <span class="hotani-time-number">${String(minutes).padStart(2, "0")}</span>
                    <span class="hotani-time-label">Minutes</span>
                </div>

                <div class="hotani-time-box">
                    <span class="hotani-time-number">${String(seconds).padStart(2, "0")}</span>
                    <span class="hotani-time-label">Seconds</span>
                </div>

            </div>
        `;
    }

    updateCampaign();

    timerInterval = setInterval(updateCampaign, 1000);

})();
