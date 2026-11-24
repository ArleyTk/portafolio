/* Menú móvil */
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    toggle.setAttribute('aria-expanded', abierto);
});
menu.addEventListener('click', e => {
    if (e.target.closest('a') && !e.target.closest('.tiene-sub > a')) {
        menu.classList.remove('abierto');
        toggle.setAttribute('aria-expanded', 'false');
    }
});

/* Campo de estrellas con paralaje y estrellas fugaces */
const canvas = document.getElementById('espacio');
const ctx = canvas.getContext('2d');
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
let w, h, estrellas = [], fugaz = null, scroll = 0;
const colores = ['255,255,255', '186,230,253', '221,214,254', '251,207,232'];

function iniciar() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    const n = Math.min(260, Math.floor(w * h / 5500));
    estrellas = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,          // profundidad
        r: Math.random() * 1.3 + 0.3,
        f: Math.random() * Math.PI * 2,        // fase de titileo
        c: colores[Math.floor(Math.random() * colores.length)]
    }));
}

function dibujar(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of estrellas) {
        const y = ((s.y - scroll * s.z * 0.25) % h + h) % h;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t / 1100 * s.z + s.f));
        ctx.beginPath();
        ctx.arc(s.x, y, s.r * (0.6 + s.z * 0.6), 0, 6.283);
        ctx.fillStyle = `rgba(${s.c},${reducir ? 0.8 : a})`;
        ctx.fill();
    }
    if (!reducir) {
        if (!fugaz && Math.random() < 0.004) {
            fugaz = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, v: 9 + Math.random() * 6, vida: 1 };
        }
        if (fugaz) {
            const g = ctx.createLinearGradient(fugaz.x, fugaz.y, fugaz.x + 110, fugaz.y - 55);
            g.addColorStop(0, `rgba(255,255,255,${fugaz.vida})`);
            g.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(fugaz.x, fugaz.y);
            ctx.lineTo(fugaz.x + 110, fugaz.y - 55);
            ctx.stroke();
            fugaz.x -= fugaz.v; fugaz.y += fugaz.v / 2; fugaz.vida -= 0.014;
            if (fugaz.vida <= 0) fugaz = null;
        }
        requestAnimationFrame(dibujar);
    }
}

addEventListener('resize', iniciar);
addEventListener('scroll', () => { scroll = scrollY; }, { passive: true });
iniciar();
requestAnimationFrame(dibujar);