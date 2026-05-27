// Animated counters
document.querySelectorAll('[data-target]').forEach(el => {
    const target = +el.dataset.target;
    const duration = 1200;
    const start = performance.now();

    function update(now) {
        const t = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(ease * target);
        if (t < 1) requestAnimationFrame(update);
    }

    setTimeout(() => requestAnimationFrame(update), 600);
});