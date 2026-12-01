
/* ==========================================
   HOTANI ACRYLIC STORE
   GRAND OPENING CELEBRATION
   CONFETTI + PARTY POPPERS + SOUND
========================================== */

(function () {

    "use strict";

    // Homepage only
    const path = window.location.pathname;

    if (
        path.includes("/pages/") ||
        (path !== "/" && !path.endsWith("/index.html"))
    ) {
        return;
    }

    if (sessionStorage.getItem("hotani-celebration-shown")) {
        return;
    }

    sessionStorage.setItem("hotani-celebration-shown", "yes");

    const style = document.createElement("style");

    style.textContent = `
        #hotani-celebration-layer {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 99999;
            overflow: hidden;
        }

        .hotani-confetti {
            position: absolute;
            top: -25px;
            width: 9px;
            height: 15px;
            opacity: 0;
            animation: hotani-confetti-fall 3.5s ease-out forwards;
        }

        @keyframes hotani-confetti-fall {
            0% {
                transform: translate(0, -20px) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translate(var(--drift), 105vh) rotate(900deg);
                opacity: 0;
            }
        }

        .hotani-popper {
            position: absolute;
            bottom: 0;
            font-size: 42px;
            animation: hotani-popper-launch 1.8s ease-out forwards;
        }

        .hotani-popper.left {
            left: 15px;
        }

        .hotani-popper.right {
            right: 15px;
        }

        @keyframes hotani-popper-launch {
            0% {
                transform: translateY(0) rotate(0deg) scale(.5);
                opacity: 0;
            }
            25% {
                opacity: 1;
            }
            100% {
                transform: translateY(-75vh) rotate(35deg) scale(1.3);
                opacity: 0;
            }
        }

        #hotani-celebrate-sound {
            position: fixed;
            right: 18px;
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
        }

        #hotani-celebrate-sound:hover {
            background: #063e37;
        }

        @media (prefers-reduced-motion: reduce) {
            .hotani-confetti,
            .hotani-popper {
                animation: none;
                display: none;
            }
        }
    `;

    document.head.appendChild(style);

    const layer = document.createElement("div");
    layer.id = "hotani-celebration-layer";
    document.body.appendChild(layer);

    const soundButton = document.createElement("button");
    soundButton.id = "hotani-celebrate-sound";
    soundButton.type = "button";
    soundButton.textContent = "🔊 Celebrate";
    document.body.appendChild(soundButton);

    const colors = [
        "#e8c547",
        "#ffffff",
        "#0c806e",
        "#f28c28",
        "#e84b65",
        "#8b5cf6"
    ];

    function launchConfetti() {

        for (let i = 0; i < 100; i++) {

            const piece = document.createElement("span");

            piece.className = "hotani-confetti";

            const fromLeft = i % 2 === 0;

            piece.style.left = fromLeft
                ? Math.random() * 20 + "%"
                : 80 + Math.random() * 20 + "%";

            piece.style.background =
                colors[Math.floor(Math.random() * colors.length)];

            piece.style.animationDelay =
                Math.random() * 1.2 + "s";

            piece.style.setProperty(
                "--drift",
                (Math.random() * 500 - 250) + "px"
            );

            layer.appendChild(piece);

            setTimeout(() => piece.remove(), 5000);
        }

        ["left", "right"].forEach(function (side) {

            const popper = document.createElement("div");

            popper.className = "hotani-popper " + side;
            popper.textContent = "🎉";

            layer.appendChild(popper);

            setTimeout(() => popper.remove(), 2200);
        });
    }

    /* CELEBRATION SOUND - ONLY AFTER CLICK */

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

            const notes = [523.25, 659.25, 783.99, 1046.50];

            notes.forEach(function (frequency, index) {

                const oscillator = audioContext.createOscillator();
                const gain = audioContext.createGain();

                oscillator.type = "sine";
                oscillator.frequency.value = frequency;

                const start = audioContext.currentTime + index * 0.16;

                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(0.16, start + 0.03);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.35);

                oscillator.connect(gain);
                gain.connect(audioContext.destination);

                oscillator.start(start);
                oscillator.stop(start + 0.4);

            });

            soundButton.textContent = "🎉 Celebrate Again";

        }).catch(function () {
            soundButton.textContent = "Click to celebrate";
        });
    }

    soundButton.addEventListener("click", playCelebrationSound);

    // Celebration on every fresh homepage load
    launchConfetti();

    setTimeout(launchConfetti, 500);

})();
