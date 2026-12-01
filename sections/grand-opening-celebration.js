
/* ==========================================
   HOTANI ACRYLIC STORE
   GRAND OPENING CELEBRATION
   PARTY POPPER + FIREWORKS SOUND
   SAVED SOUND PREFERENCE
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

    // SOUND PREFERENCE
    const soundPreferenceKey = "hotani-celebration-sound-enabled";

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
    // FIREWORKS SOUND
    // ==========================================

    let audioContext = null;

    function playFireworksSound() {

        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContext) return;

        try {

            audioContext = audioContext || new AudioContext();

            audioContext.resume().then(function () {

                const ctx = audioContext;

                // FIREWORKS WHOOSH

                const bufferSize = ctx.sampleRate * 1.5;

                const noiseBuffer = ctx.createBuffer(
                    1,
                    bufferSize,
                    ctx.sampleRate
                );

                const output = noiseBuffer.getChannelData(0);

                for (let i = 0; i < bufferSize; i++) {
                    output[i] = Math.random() * 2 - 1;
                }

                const noise = ctx.createBufferSource();

                noise.buffer = noiseBuffer;

                const filter = ctx.createBiquadFilter();

                filter.type = "lowpass";

                filter.frequency.setValueAtTime(
                    2500,
                    ctx.currentTime
                );

                filter.frequency.exponentialRampToValueAtTime(
                    250,
                    ctx.currentTime + 1.1
                );

                const whooshGain = ctx.createGain();

                whooshGain.gain.setValueAtTime(
                    0.001,
                    ctx.currentTime
                );

                whooshGain.gain.linearRampToValueAtTime(
                    0.22,
                    ctx.currentTime + 0.25
                );

                whooshGain.gain.exponentialRampToValueAtTime(
                    0.001,
                    ctx.currentTime + 1.2
                );

                noise.connect(filter);
                filter.connect(whooshGain);
                whooshGain.connect(ctx.destination);

                noise.start();
                noise.stop(ctx.currentTime + 1.25);


                // FIREWORK CRACKERS

                const bursts = [
                    { time: 0.35, frequency: 85, volume: 0.30 },
                    { time: 0.55, frequency: 120, volume: 0.24 },
                    { time: 0.78, frequency: 95, volume: 0.28 },
                    { time: 1.00, frequency: 150, volume: 0.22 },
                    { time: 1.20, frequency: 110, volume: 0.25 }
                ];

                bursts.forEach(function (burst) {

                    const start = ctx.currentTime + burst.time;

                    const oscillator = ctx.createOscillator();
                    const gain = ctx.createGain();

                    oscillator.type = "sawtooth";

                    oscillator.frequency.setValueAtTime(
                        burst.frequency * 3,
                        start
                    );

                    oscillator.frequency.exponentialRampToValueAtTime(
                        burst.frequency,
                        start + 0.12
                    );

                    gain.gain.setValueAtTime(0.001, start);

                    gain.gain.linearRampToValueAtTime(
                        burst.volume,
                        start + 0.015
                    );

                    gain.gain.exponentialRampToValueAtTime(
                        0.001,
                        start + 0.35
                    );

                    oscillator.connect(gain);
                    gain.connect(ctx.destination);

                    oscillator.start(start);
                    oscillator.stop(start + 0.4);

                });

            }).catch(function (error) {

                console.log("Fireworks sound blocked:", error);

            });

        } catch (error) {

            console.log("Fireworks sound unavailable:", error);

        }

    }


    // ==========================================
    // CENTER PARTY POPPER
    // ==========================================

    function launchCenterPopper() {

        // FIREWORKS SOUND
        playFireworksSound();


        // CENTER PARTY POPPER

        const popper = document.createElement("div");

        popper.className = "hotani-center-popper";
        popper.textContent = "🎉";

        layer.appendChild(popper);

        setTimeout(() => popper.remove(), 1700);


        // CONFETTI BURST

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


        // FALLING CONFETTI

        for (let i = 0; i < 90; i++) {

            const piece = document.createElement("span");

            piece.className = "hotani-falling-piece";

            piece.style.left = Math.random() * 100 + "%";

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay =
                Math.random() * 1.5 + "s";

            piece.style.animationDuration =
                (3 + Math.random() * 2) + "s";

            layer.appendChild(piece);

            setTimeout(() => piece.remove(), 6000);

        }

    }


    // ==========================================
    // CELEBRATE BUTTON
    // SAME BUTTON NAME
    // ==========================================

    soundButton.addEventListener("click", function () {

        // SAVE VISITOR SOUND PREFERENCE
        localStorage.setItem(soundPreferenceKey, "yes");

        // REPEAT POPPER AND SOUND
        launchCenterPopper();

    });


    // ==========================================
    // AUTOMATIC CELEBRATION AFTER WEBSITE LOAD
    // ==========================================

    let celebrationStarted = false;

    function startCelebration() {

        if (celebrationStarted) return;

        celebrationStarted = true;

        // PLAY AUTOMATIC SOUND ONLY IF VISITOR
        // HAS PREVIOUSLY ENABLED IT

        if (
            localStorage.getItem(soundPreferenceKey) === "yes"
        ) {
            playFireworksSound();
        }

        // PARTY POPPER ANIMATION
        launchCenterPopper();

    }

    window.addEventListener(
        "hotani:site-ready",
        startCelebration,
        { once: true }
    );


    // FALLBACK IF WEBSITE IS ALREADY LOADED

    if (
        document.documentElement.classList.contains("hotani-site-loaded")
    ) {
        startCelebration();
    }

})();
