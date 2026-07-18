document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. BACKGROUND CANVAS INTERACTIVE PARTICLE ENGINE
       ========================================================================== */
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');

    let particlesArray = [];
    const numberOfParticles = 40;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.2 + 0.5;
            this.speedX = Math.random() * 0.3 - 0.15;
            this.speedY = Math.random() * 0.3 - 0.15;
            this.opacity = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
            if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
        }
        draw() {
            // Coded to match your clean primary green/blue aqua color values
            ctx.fillStyle = `rgba(100, 255, 218, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function init() {
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }
    init();

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animate);
    }
    animate();

    /* ==========================================================================
       2. TYPEWRITER AUTOMATED TEXT STRINGS
       ========================================================================== */
    const typewriterElement = document.getElementById('typewriter');
    const phrases = ["things for the web.", "Java Applications.", "Full Stack Systems."];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    function handleTypewriter() {
        const currentPhrase = phrases[phraseIndex];
        if (!isDeleting) {
            typewriterElement.textContent = currentPhrase.substring(0, characterIndex + 1);
            characterIndex++;
            if (characterIndex === currentPhrase.length) {
                isDeleting = true;
                setTimeout(handleTypewriter, 2000);
                return;
            }
        } else {
            typewriterElement.textContent = currentPhrase.substring(0, characterIndex - 1);
            characterIndex--;
            if (characterIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }
        setTimeout(handleTypewriter, isDeleting ? 45 : 85);
    }
    if (typewriterElement) handleTypewriter();
});