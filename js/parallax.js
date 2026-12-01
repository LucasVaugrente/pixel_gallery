const footer = document.querySelector("footer");
const layers = document.querySelectorAll(".parallax-layer");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

function update() {
    ticking = false;
    if (reduceMotion.matches) return;

    const rect = footer.getBoundingClientRect();
    const vh = window.innerHeight;

    const progress = Math.min(1, Math.max(0, (vh - rect.top) / rect.height));

    layers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth);
        layer.style.transform = `translate3d(0, ${(1 - progress) * depth}px, 0)`;
    });
}

function onScroll() {
    if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
    }
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
update();