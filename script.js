const gameBoard = document.getElementById('gameBoard');
const moveCountEl = document.getElementById('moveCount');
const restartBtn = document.getElementById('restartBtn');
const victoryModal = document.getElementById('victoryModal');
const victoryMessageEl = document.getElementById('victoryMessage');
const playAgainBtn = document.getElementById('playAgainBtn');

// Game Data
const emojis = ['🐉', '🏮', '🐼', '🎋', '🥟', '🐯', '🧧', '🍵'];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let isLocked = false;

const messages = [
    "You are incredibly special to me!",
    "You make the world brighter!",
    "You are the coolest person I know!",
    "Sending you big hugs!",
    "You are amazing, never forget that!",
    "London, you are a star!",
    "Happiness looks good on you!"
];

// Initialize Game
function initGame() {
    // Reset State
    cards = [...emojis, ...emojis]; // Duplicate for pairs
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    isLocked = false;
    moveCountEl.textContent = moves;
    victoryModal.classList.add('hidden');
    gameBoard.innerHTML = '';

    // Shuffle
    cards.sort(() => Math.random() - 0.5);

    // Create Grid
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.index = index;
        card.dataset.emoji = emoji;

        card.innerHTML = `
            <div class="card-face card-front"></div>
            <div class="card-face card-back">${emoji}</div>
        `;

        card.addEventListener('click', handleCardClick);
        gameBoard.appendChild(card);
    });
}

function handleCardClick() {
    if (isLocked) return;
    const card = this;

    // Prevent clicking same card or matched card
    if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

    flipCard(card);
    flippedCards.push(card);

    if (flippedCards.length === 2) {
        moves++;
        moveCountEl.textContent = moves;
        checkMatch();
    }
}

function flipCard(card) {
    card.classList.add('flipped');
}

function unflipCard(card) {
    card.classList.remove('flipped');
}

function checkMatch() {
    isLocked = true;
    const [card1, card2] = flippedCards;

    if (card1.dataset.emoji === card2.dataset.emoji) {
        // Match!
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        flippedCards = [];
        isLocked = false;

        if (matchedPairs === emojis.length) {
            setTimeout(showVictory, 500);
        }
    } else {
        // No Match
        setTimeout(() => {
            unflipCard(card1);
            unflipCard(card2);
            flippedCards = [];
            isLocked = false;
        }, 1000);
    }
}

function showVictory() {
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    victoryMessageEl.textContent = randomMsg;
    victoryModal.classList.remove('hidden');
    triggerConfetti();
}

// Simple Confetti Effect
function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        // Launch confetti from left and right
        // Note: This requires canvas-confetti library or a custom implementation. 
        // For simplicity without external deps, we'll use a simple CSS-based particle burst or just rely on the modal for now.
        // Actually, let's add a simple CSS particle effect to the modal.
        createParticles();
    }());
}

function createParticles() {
    const container = document.getElementById('animationContainer');
    container.innerHTML = '';
    
    for(let i=0; i<30; i++) {
        const p = document.createElement('div');
        p.style.position = 'absolute';
        p.style.left = '50%';
        p.style.top = '50%';
        p.style.width = '10px';
        p.style.height = '10px';
        p.style.backgroundColor = ['#ffd700', '#ff0000', '#ffffff'][Math.floor(Math.random()*3)];
        p.style.borderRadius = '50%';
        p.style.transition = `all ${1 + Math.random()}s ease-out`;
        
        container.appendChild(p);
        
        // Animate
        setTimeout(() => {
            const angle = Math.random() * Math.PI * 2;
            const velocity = 100 + Math.random() * 100;
            p.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`;
            p.style.opacity = 0;
        }, 50);
    }
}

// Event Listeners
restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', initGame);

// Start
initGame();
