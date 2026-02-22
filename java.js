// Scroll reveal cards
const cards = document.querySelectorAll('.card');

const scrollAnimation = () => {
    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom){
            card.classList.add('show');
        } else {
            card.classList.remove('show');
        }
    });
};

window.addEventListener('scroll', scrollAnimation);
window.addEventListener('load', scrollAnimation);

// Neon hover micro-interactions
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transition = 'all 0.4s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transition = 'all 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    });
});

// Particle background effect (optional lightweight)
const canvas = document.createElement('canvas');
document.body.appendChild(canvas);
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
for(let i=0; i<60; i++){
    particles.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        r: Math.random()*3+1,
        d: Math.random()*2+1
    });
}

function drawParticles(){
    ctx.clearRect(0,0,canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(0,255,255,0.3)';
    ctx.beginPath();
    particles.forEach(p=>{
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, p.r, 0, Math.PI*2, true);
    });
    ctx.fill();
    updateParticles();
}

let angle = 0;
function updateParticles(){
    angle += 0.01;
    particles.forEach(p=>{
        p.y += Math.cos(angle+p.d)+1+p.r/2;
        p.x += Math.sin(angle)*2;

        if(p.x>canvas.width+5 || p.x<0 || p.y>canvas.height){
            p.x = Math.random()*canvas.width;
            p.y = -10;
        }
    });
    requestAnimationFrame(drawParticles);
}

drawParticles();

// Resize canvas dynamically
window.addEventListener('resize', ()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});