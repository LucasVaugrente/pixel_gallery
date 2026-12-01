import { getScrollPercentage, slowScrollToTop, easeInOutCuaic, settings } from "./utils.js";

const rocket = document.querySelector('.svg_rocket');
const listDrawingTooltip = document.querySelectorAll('.listDrawingTooltip');
const footer = document.querySelector('footer');
// const launchButton = document.querySelector('.launchRocket');

const isPhone = window.innerWidth < 580;

const numberSmoke = 10000;
let generateSmokeZone = false;
let generateSmokeInProgress = false;
let previousScrollPercentage = getScrollPercentage();

const LANDING_OFFSET = 300;

const SMOKE_SPRITES = [
    "img/rocket/smoke1.png",
    "img/rocket/smoke2.png",
    "img/rocket/smoke3.png",
];

const SMOKE_SIZE_MIN = 16;
const SMOKE_SIZE_MAX = 32;

SMOKE_SPRITES.forEach((src) => {
    const img = new Image();
    img.src = src;
});

let isDragging = false;
let dragOffsetY = 0;

const drawings = document.querySelectorAll(".figure img");
const allDrawingLinkWebsite = {};
for (let i = 0; i < drawings.length; i++) {
    allDrawingLinkWebsite[i] = [
        drawings[i].alt,
        `#drawing${i + 1}`
    ];
    const link = document.createElement("a");
    link.innerHTML = allDrawingLinkWebsite[i][0];
    link.classList.add(allDrawingLinkWebsite[i][1].substring(1));
    listDrawingTooltip[0].appendChild(link);
}

if (isPhone) {
    rocket.style.display = "none";
}
else {
    document.addEventListener("scroll", function () {
        const scrollPercentage = getScrollPercentage();
        // const scrollDirection = scrollPercentage > previousScrollPercentage ? 'down' : 'up';
        const maxTop = getMaxTop();
        const newTop = (scrollPercentage / 100) * maxTop;

        document.body.style.backgroundPositionY = `${scrollPercentage}%`;

        if (scrollPercentage >= 99.99) {
            rocket.style.filter = "none";
            rocket.classList.remove('landing');
            rocket.classList.remove('onspace');
            generateSmokeInProgress = false;
            generateSmokeZone = true;
            generateSmoke();
        } else {
            rocket.style.filter = "drop-shadow(0 40px 15px rgb(255, 240, 25))";
        }

        if (!generateSmokeInProgress && scrollPercentage > 98 && scrollPercentage < 99.99) {
            rocket.classList.add('landing');
            rocket.classList.remove('onspace');
            generateSmokeInProgress = true;
            generateSmokeZone = false;
            generateSmoke();
        }
        if (scrollPercentage < 98) {
            rocket.classList.add('onspace');
            rocket.classList.remove('landing');
            generateSmokeInProgress = false;
            generateSmokeZone = true;
            generateSmoke();
        }

        // if (scrollPercentage > 99 && scrollDirection === 'down') {
        //     launchButton.classList.add("show");
        // }

        // if (scrollPercentage < 99.95 && scrollDirection === 'up') {
        //     launchButton.classList.remove("show");
        // }

        rocket.style.top = newTop + 'px';

        previousScrollPercentage = scrollPercentage;
    });

    rocket.addEventListener('mousedown', (e) => {
        isDragging = true;

        dragOffsetY = e.clientY - rocket.getBoundingClientRect().top;

        document.body.style.userSelect = 'none';

        document.documentElement.classList.remove('smooth-scroll');
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        let newTop = e.clientY - dragOffsetY;

        const maxTop = getMaxTop();

        newTop = Math.max(0, Math.min(newTop, maxTop));

        const scrollRatio = newTop / maxTop;

        const maxScrollableHeight = document.documentElement.scrollHeight - window.innerHeight;

        const targetScrollY = scrollRatio * maxScrollableHeight;

        window.scrollTo({
            top: targetScrollY,
            behavior: 'auto'
        });
    });

    window.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            document.body.style.userSelect = '';
        }
    });
}

// launchButton.addEventListener('click', () => {
//     const titleWelcome = document.querySelector('.welcome_text');
//     const subtitleWelcome = document.querySelector('#welcome p');
//     titleWelcome.innerHTML = "Thank you for visiting my page 🤗";
//     subtitleWelcome.innerHTML = "";
//     document.documentElement.classList.add('smooth-scroll');
//     settings.slow = 15000;
//     settings.effect = easeInOutCuaic;
//     generateSmoke();
//     slowScrollToTop();
// });

/**
 *
 * @summary Retourne le pourcentage de défilement
 * @returns {number} Le pourcentage de défilement
 *
 */
function animatePixel(pixelSmoke, rightMax) {
    const delay = 4000;
    pixelSmoke.style.right = `${rightMax}px`;

    setTimeout(() => {
        pixelSmoke.style.opacity = "0.6";
        setTimeout(() => {
            pixelSmoke.style.opacity = "0";
        }, 1000);
    }, 1000);

    if (Math.random() < 0.7) {
        setTimeout(() => {
            if (rightMax > 250) {
                pixelSmoke.style.bottom = Math.floor(Math.random() * 71) + 200 + "px";
            }
        }, 500);
    }

    if (pixelSmoke.getBoundingClientRect().bottom > window.innerHeight) {
        pixelSmoke.remove();
        return;
    }

    setTimeout(() => pixelSmoke.remove(), delay);
}

function generateSmoke() {
    let smokeCount = 0;

    function generatePixelSmoke() {
        const smokeRocket = document.querySelector(".smokeRocket");
        const blockSmoke = document.createElement("div");
        blockSmoke.classList.add("pixelSmoke");

        const bottom = Math.floor(Math.random() * 16) + 150;
        const rightMin = 60;
        const size = Math.floor(Math.random() * (SMOKE_SIZE_MAX - SMOKE_SIZE_MIN + 1)) + SMOKE_SIZE_MIN;
        const sprite = SMOKE_SPRITES[Math.floor(Math.random() * SMOKE_SPRITES.length)];

        blockSmoke.style.right = `${rightMin}px`;
        blockSmoke.style.bottom = `${bottom}px`;
        blockSmoke.style.width = `${size}px`;
        blockSmoke.style.height = `${size}px`;
        blockSmoke.style.backgroundImage = `url("${sprite}")`;

        smokeRocket.appendChild(blockSmoke);

        const rightMax = Math.floor(Math.random() * 401) + rightMin + 90;

        const delay = Math.floor(Math.random() * 1001) + 100;
        setTimeout(() => {
            blockSmoke.style.opacity = "1";
            animatePixel(blockSmoke, rightMax);
        }, delay);

        smokeCount++;

        if (smokeCount < numberSmoke && !generateSmokeZone) {
            setTimeout(generatePixelSmoke, 10);
        }
    }

    if (!generateSmokeZone) {
        generatePixelSmoke();
    }
}
function getMaxTop() {
    return window.innerHeight - LANDING_OFFSET;
}