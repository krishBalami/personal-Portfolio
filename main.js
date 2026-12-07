const TOTAL_FRAMES = 240;
const canvas = document.getElementById('smooth-canvas');
const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });

const images = [];
let loadedCount = 0;
let currentFrameFloat = 1;
let targetFrameIndex = 1;

// Format frame index to 3-digit padded filename e.g. ezgif-frame-001.jpg
function getFramePath(index) {
    const padded = String(index).padStart(3, '0');
    return `images/ezgif-frame-${padded}.jpg`;
}

// Draw image into canvas maintaining aspect ratio and centering
function drawFrame(img) {
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = width / height;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
        drawHeight = height;
        drawWidth = height * imgRatio;
        offsetX = (width - drawWidth) / 2;
        offsetY = 0;
    } else {
        drawWidth = width;
        drawHeight = width / imgRatio;
        offsetX = 0;
        offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
}

// Preload images for instant playback
function preloadImages() {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        img.src = getFramePath(i);
        img.onload = () => {
            loadedCount++;
            if (i === 1) {
                drawFrame(img);
            }
        };
        images[i] = img;
    }
}

// Calculate target frame from scroll position across whole document
function updateTargetFrame() {
    const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    if (maxScroll <= 0) return;
    
    const scrollFraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
    targetFrameIndex = Math.round(scrollFraction * (TOTAL_FRAMES - 1)) + 1;
}

// Continuous requestAnimationFrame loop with lerp smoothing
function renderLoop() {
    updateTargetFrame();

    // Lerp frame index for smooth fluid transition
    currentFrameFloat += (targetFrameIndex - currentFrameFloat) * 0.12;
    
    const frameToDraw = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(currentFrameFloat)));
    
    if (images[frameToDraw]) {
        drawFrame(images[frameToDraw]);
    }

    requestAnimationFrame(renderLoop);
}

// Handle window resize
window.addEventListener('resize', () => {
    const currentFrame = Math.max(1, Math.min(TOTAL_FRAMES, Math.round(currentFrameFloat)));
    if (images[currentFrame]) {
        drawFrame(images[currentFrame]);
    }
});

// Initialize animation
preloadImages();
requestAnimationFrame(renderLoop);
