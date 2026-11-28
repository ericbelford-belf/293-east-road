const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const hint = document.querySelector('.help');
let points = [], yaw, pitch, zoom, drag, frame;
function reset() { yaw = -0.2; pitch = 0.76; zoom = 1; schedule(); }
function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
function draw() {
    frame = 0;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    if (!w || !h) return;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = '#19251f';
    context.fillRect(0, 0, w, h);
    const s = Math.min(w / 84, h / 70) * zoom;
    const cs = Math.cos(yaw), sn = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    for (const p of points) {
        const across = p.x * cs - p.y * sn;
        const away = p.x * sn + p.y * cs;
        p.screenX = w / 2 + across * s;
        p.screenY = h * 0.54 - (away * sp + (p.z - 5) * cp) * s;
        p.depth = away * cp - p.z * sp;
    }
    points.sort((a, b) => b.depth - a.depth);
    const dot = Math.max(1.2, s * 0.65);
    for (const p of points) {
        context.fillStyle = p.color;
        context.fillRect(p.screenX, p.screenY, dot, dot);
    }
}
function orbit(dx, dy) {
    yaw += dx;
    pitch = Math.min(1.48, Math.max(0.09, pitch + dy));
    schedule();
}
function magnify(factor) {
    zoom = Math.min(5, Math.max(0.55, zoom * factor)); schedule();
}
canvas.onpointerdown = e => { canvas.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY]; };
canvas.onpointermove = e => {
    if (!drag) return;
    orbit((e.clientX - drag[0]) * 0.012, (e.clientY - drag[1]) * 0.009);
    drag = [e.clientX, e.clientY];
};
canvas.onlostpointercapture = () => { drag = null; };
canvas.onwheel = e => { if (document.activeElement === canvas) { e.preventDefault(); magnify(Math.exp(-e.deltaY * 0.0016)); } };
canvas.onkeydown = e => {
    const actions = {ArrowLeft:()=>orbit(-0.12,0), ArrowRight:()=>orbit(0.12,0), ArrowUp:()=>orbit(0,0.1), ArrowDown:()=>orbit(0,-0.1), '+':()=>magnify(1.2), '=':()=>magnify(1.2), '-':()=>magnify(1/1.2), Home:reset};
    if (actions[e.key]) {e.preventDefault();actions[e.key]();}
};
document.querySelector('#left').onclick = () => orbit(-0.23,0);
document.querySelector('#right').onclick = () => orbit(0.23,0);
document.querySelector('#in').onclick = () => magnify(1.25);
document.querySelector('#out').onclick = () => magnify(0.8);
document.querySelector('#reset').onclick = reset;
new ResizeObserver(schedule).observe(canvas);
reset();
async function load() {
    const response = await fetch('assets/lidar.bin');
    if (!response.ok) throw Error('Lidar data unavailable');
    const data = new DataView(await response.arrayBuffer());
    for (let i = 0; i < data.byteLength; i += 10) {
        points.push({x:data.getInt16(i,true)/100, y:data.getInt16(i+2,true)/100, z:data.getInt16(i+4,true)/100, color:'rgb('+data.getUint8(i+6)+','+data.getUint8(i+7)+','+data.getUint8(i+8)+')'});
    }
    hint.textContent = 'Drag to orbit · Use + and − to zoom';
    schedule();
}
load().catch(() => { hint.textContent = 'The lidar data could not be loaded. Reload this view to try again.'; });
