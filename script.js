// script.js

// State to track scales
let greenScale = 1;
let redScale = 1;

const SCALE_STEP = 0.2;
const MIN_SCALE = 0.8;
const MAX_SCALE = 3.0;

const greenBtn = document.getElementById('greenBtn');
const redBtn = document.getElementById('redBtn');
const titleText = document.getElementById('titleText');

const sweetMessages = [
    "เย้~ น่ารักที่สุดเลย 💚",
];

const angryMessages = [
    "อาจจะยังน้า"
];

// Counter for red clicks - Load from storage or default to 0
let redClickCount = parseInt(localStorage.getItem('redClickCount')) || 0;

function updateButtons() {
    greenBtn.style.setProperty('--scale', greenScale);
    redBtn.style.setProperty('--scale', redScale);
    greenBtn.style.transform = `scale(${greenScale})`;
    redBtn.style.transform = `scale(${redScale})`;
}

function triggerShake(btn) {
    btn.classList.remove('anim-shake');
    void btn.offsetWidth;
    btn.classList.add('anim-shake');
}

function triggerAnim(btn) {
    btn.classList.remove('anim-pop');
    void btn.offsetWidth;
    btn.classList.add('anim-pop');
}

// Check state on load
if (redClickCount >= 10) {
    // If loaded in finished state, show the final message
    redBtn.style.display = 'none';
    greenScale = 1.5;
    greenBtn.style.transform = `scale(${greenScale})`;
    titleText.textContent = "อาจจะยังน้า";
}

greenBtn.addEventListener('click', () => {
    updateButtons();
    triggerAnim(greenBtn);

    const randMsg = sweetMessages[Math.floor(Math.random() * sweetMessages.length)];
    titleText.textContent = randMsg;
});

redBtn.addEventListener('click', () => {
    redClickCount++;
    localStorage.setItem('redClickCount', redClickCount);

    if (redClickCount >= 10) {
        // Game Over Logic
        redBtn.style.display = 'none';

        greenScale = 1.5;
        greenBtn.style.transform = `scale(${greenScale})`;

        // Show "Kop Kan Mai"
        titleText.textContent = "คบกันไหม 💖";

        // Quick switch to "Just Kidding" after 0.3s
        setTimeout(() => {
            titleText.textContent = "อาจจะยังน้า";

            // Reset Game after 3s
            setTimeout(() => {
                redClickCount = 0;
                localStorage.setItem('redClickCount', 0);
                greenScale = 1;
                redScale = 1;

                titleText.textContent = "เลือกข้างที่คุณชอบ";
                redBtn.style.display = 'inline-block'; // Or flex/block depending on CSS, inline-block is safe default for buttons usually, but css has .btn 
                // Actually button default is inline-block. CSS style doesn't force display: block on .btn.
                // However, .button-container is flex. display: block or inline-block works in flex items.
                // Let's use '' to reset to default/css value.
                redBtn.style.display = '';

                updateButtons();
            }, 3000);

        }, 300);

        return;
    }

    // Normal Red Click Behavior
    if (greenScale < MAX_SCALE) greenScale += SCALE_STEP;
    if (redScale > MIN_SCALE) redScale -= SCALE_STEP;

    updateButtons();
    triggerShake(redBtn);

    const randMsg = angryMessages[Math.floor(Math.random() * angryMessages.length)];
    titleText.textContent = randMsg;
});
