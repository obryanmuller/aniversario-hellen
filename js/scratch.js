export default (function () {
    const DEFAULT_RADIUS = 25;
    let canvas, ctx, container, isDrawing = false, dpr = 1;

    function init(selector = '#scratchCanvas') {
        canvas = document.querySelector(selector);
        container = document.querySelector('.coupon-container');
        if (!canvas || !container) return;
        ctx = canvas.getContext('2d');
        dpr = window.devicePixelRatio || 1;
        resize();
        bindEvents();
    }

    function resize() {
        if (!canvas || !container) return;
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
        paintOverlay(rect.width, rect.height);
    }

    function paintOverlay(w, h) {
        const grd = ctx.createLinearGradient(0, 0, w, h);
        grd.addColorStop(0, '#C5A059');
        grd.addColorStop(0.3, '#E6C985');
        grd.addColorStop(0.6, '#C5A059');
        grd.addColorStop(1, '#997838');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = grd;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        for (let i = 0; i < w; i += 4) if (i % 8 === 0) ctx.fillRect(i, 0, 1, h);

        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 5;
        ctx.fillStyle = '#4a3b10';
        ctx.font = 'bold 18px Cinzel';
        ctx.textAlign = 'center';
        ctx.fillText('RASPE O DOURADO', w / 2, h / 2 + 5);

        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.strokeRect(15, 15, w - 30, h - 30);
        ctx.shadowColor = 'transparent';
    }

    function scratch(x, y, radius = DEFAULT_RADIUS) {
        if (!ctx) return;
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
    }

    function bindEvents() {
        canvas.addEventListener('touchstart', (e) => { isDrawing = true; e.preventDefault(); });
        canvas.addEventListener('touchend', () => { isDrawing = false; });
        canvas.addEventListener('touchmove', (e) => {
            if (!isDrawing) return; e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const x = (e.touches[0].clientX - rect.left);
            const y = (e.touches[0].clientY - rect.top);
            scratch(x, y);
        });

        canvas.addEventListener('mousedown', () => { isDrawing = true; });
        canvas.addEventListener('mouseup', () => { isDrawing = false; });
        canvas.addEventListener('mousemove', (e) => {
            if (!isDrawing) return;
            const rect = canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            scratch(x, y);
        });

        let t;
        window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(resize, 150); });
    }

    function reset() {
        if (!ctx || !canvas) return;
        paintOverlay(canvas.width / dpr, canvas.height / dpr);
    }

    return { init, reset };
})();
