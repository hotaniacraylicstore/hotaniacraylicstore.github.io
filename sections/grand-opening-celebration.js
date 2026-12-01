
/* ==========================================
   HOTANI ACRYLIC STORE
   GRAND OPENING CELEBRATION
   CENTER PARTY POPPER + CONFETTI BURST
   CELEBRATION SOUND
========================================== */

(function () {

    "use strict";

    // HOMEPAGE ONLY
    const path = window.location.pathname;

    if (
        path.includes("/pages/") ||
        (path !== "/" && !path.endsWith("/index.html"))
    ) {
        return;
    }

    // ==========================================
    // CELEBRATION CSS
    // ==========================================

    const style = document.createElement("style");

    style.textContent = `

        #hotani-celebration-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 99999;
            overflow: hidden;
        }

        /* CENTER PARTY POPPER */

        .hotani-center-popper {
            position: absolute;
            left: 50%;
            top: 45%;
            font-size: 90px;
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
            animation: hotani-popper-center 1.5s ease-out forwards;
            filter: drop-shadow(0 8px 15px rgba(0,0,0,.25));
        }

        @keyframes hotani-popper-center {

            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0) rotate(-25deg);
            }

            35% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.35) rotate(12deg);
            }

            55% {
                transform: translate(-50%, -50%) scale(1) rotate(-8deg);
            }

            70% {
                transform: translate(-50%, -50%) scale(1.1) rotate(5deg);
            }

            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.5) rotate(20deg);
            }

        }

        /* CONFETTI BURST FROM CENTER */

        .hotani-burst-piece {
            position: absolute;
            left: 50%;
            top: 45%;
            width: 11px;
            height: 17px;
            opacity: 0;
            transform: translate(-50%, -50%);
            animation: hotani-burst-fly var(--duration) cubic-bezier(.15,.65,.25,1) forwards;
            animation-delay: var(--delay);
        }

        .hotani-burst-piece.circle {
            width: 10px;
            height: 10px;
            border-radius: 50%;
        }

        .hotani-burst-piece.ribbon {
            width: 7px;
            height: 25px;
            border-radius: 5px;
        }

        @keyframes hotani-burst-fly {

            0% {
                opacity: 1;
                transform: translate(-50%, -50%) translate(0,0) rotate(0deg) scale(.5);
            }

            65% {
                opacity: 1;
            }

            100% {
                opacity: 0;
                transform:
                    translate(-50%, -50%)
                    translate(var(--x), var(--y))
                    rotate(var(--rotation))
                    scale(1);
            }

        }

        /* FALLING CONFETTI */

        .hotani-falling-piece {
            position: absolute;
            top: -30px;
            width: 10px;
            height: 17px;
            opacity: 0;
            animation: hotani-fall 4.5s ease-in forwards;
        }

        @keyframes hotani-fall {

            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg);
            }

            100% {
                opacity: 0;
                transform: translateY(110vh) rotate(1000deg);
            }

        }

        /* SOUND BUTTON - LEFT SIDE */

        #hotani-celebrate-sound {
            position: fixed;
            left: 18px;
            right: auto;
            bottom: 18px;
            z-index: 100000;
            border: 0;
            border-radius: 30px;
            padding: 12px 18px;
            background: #075b50;
            color: white;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            box-shadow: 0 4px 18px rgba(0,0,0,.22);
            transition: .3s ease;
            pointer-events: auto;
        }

        #hotani-celebrate-sound:hover {
            background: #063e37;
            transform: scale(1.06);
        }

        @media (max-width: 600px) {

            .hotani-center-popper {
                font-size: 72px;
            }

            #hotani-celebrate-sound {
                left: 12px;
                bottom: 12px;
                padding: 10px 14px;
                font-size: 12px;
            }

        }

        @media (prefers-reduced-motion: reduce) {

            .hotani-center-popper,
            .hotani-burst-piece,
            .hotani-falling-piece {
                animation: none;
                display: none;
            }

        }

    `;

    document.head.appendChild(style);


    // ==========================================
    // CELEBRATION LAYER
    // ==========================================

    const layer = document.createElement("div");

    layer.id = "hotani-celebration-layer";

    document.body.appendChild(layer);


    // ==========================================
    // SOUND BUTTON
    // ==========================================

    const soundButton = document.createElement("button");

    soundButton.id = "hotani-celebrate-sound";
    soundButton.type = "button";
    soundButton.textContent = "🔊 Celebrate";

    document.body.appendChild(soundButton);


    // ==========================================
    // CONFETTI COLORS
    // ==========================================

    const colors = [
        "#e8c547",
        "#ffffff",
        "#0c806e",
        "#f28c28",
        "#e84b65",
        "#8b5cf6",
        "#ff4fa3",
        "#00c8ff",
        "#ffdf00"
    ];


    // ==========================================
    // CENTER PARTY POPPER
    // ==========================================

    function launchCenterPopper() {

        // PARTY POPPER EMOJI

        const popper = document.createElement("div");

        popper.className = "hotani-center-popper";
        popper.textContent = "🎉";

        layer.appendChild(popper);

        setTimeout(() => popper.remove(), 1700);


        // CONFETTI EXPLOSION

        for (let i = 0; i < 180; i++) {

            const piece = document.createElement("span");

            piece.className = "hotani-burst-piece";

            const angle = Math.random() * Math.PI * 2;

            const distance = 150 + Math.random() * 550;

            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            const shape = Math.random();

            if (shape < 0.30) {
                piece.classList.add("circle");
            } else if (shape < 0.55) {
                piece.classList.add("ribbon");
            }

            piece.style.setProperty("--x", x + "px");
            piece.style.setProperty("--y", y + "px");

            piece.style.setProperty(
                "--rotation",
                (Math.random() * 1600 - 800) + "deg"
            );

            piece.style.setProperty(
                "--duration",
                (2.2 + Math.random() * 2) + "s"
            );

            piece.style.setProperty(
                "--delay",
                (Math.random() * 0.25) + "s"
            );

            layer.appendChild(piece);

            setTimeout(() => piece.remove(), 5000);

        }


        // EXTRA FALLING CONFETTI FROM TOP

        for (let i = 0; i < 90; i++) {

            const piece = document.createElement("span");

            piece.className = "hotani-falling-piece";

            piece.style.left = Math.random() * 100 + "%";

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay =
                (Math.random() * 1.5) + "s";

            piece.style.animationDuration =
                (3 + Math.random() * 2) + "s";

            layer.appendChild(piece);

            setTimeout(() => piece.remove(), 6000);

        }

    }


    // ==========================================
    // CELEBRATION SOUND
    // ONLY AFTER USER CLICK
    // ==========================================

    let audioContext = null;

    function playCelebrationSound() {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) {

            soundButton.textContent = "Sound not supported";

            return;
        }

        audioContext = audioContext || new AudioContext();

        audioContext.resume().then(function () {

            // PARTY POPPER STYLE MUSICAL CHIME

            const notes = [
                523.25,
                659.25,
                783.99,
                1046.50,
                1318.51,
                1046.50,
                1567.98
            ];

            notes.forEach(function (frequency, index) {

                const oscillator = audioContext.createOscillator();

                const gain = audioContext.createGain();

                oscillator.type = "sine";

                oscillator.frequency.value = frequency;

                const start =
                    audioContext.currentTime + index * 0.13;

                gain.gain.setValueAtTime(0.0001, start);

                gain.gain.exponentialRampToValueAtTime(
                    0.18,
                    start + 0.03
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.0001,
                    start + 0.45
                );

                oscillator.connect(gain);

                gain.connect(audioContext.destination);

                oscillator.start(start);

                oscillator.stop(start + 0.5);

            });

            soundButton.textContent = "🎉 Celebrate Again";

        }).catch(function () {

            soundButton.textContent = "Click to celebrate";

        });

    }


    soundButton.addEventListener("click", playCelebrationSound);


    // ==========================================
    // START AFTER WEBSITE LOADS
    // ==========================================

    let celebrationStarted = false;

    function startCelebration() {

        if (celebrationStarted) return;

        celebrationStarted = true;

        launchCenterPopper();

        setTimeout(launchCenterPopper, 900);

    }

    window.addEventListener(
        "hotani:site-ready",
        startCelebration,
        { once: true }
    );

    // Fallback if site-ready event already happened

    if (document.documentElement.classList.contains("hotani-site-loaded")) {

        startCelebration();

    }

})();
