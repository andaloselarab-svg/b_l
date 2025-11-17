// All the reasons why I love Bisan
const allReasons = [
    "Your smile lights up my entire world and makes every day brighter",
    "The way you laugh is the most beautiful sound I've ever heard",
    "Your kindness and compassion inspire me to be a better person",
    "You make me feel safe, loved, and understood in ways I never knew possible",
    "Your intelligence and wit keep me engaged and amazed every single day",
    "The way you care for others shows the beautiful heart you have",
    "Your strength in facing challenges motivates me to overcome my own",
    "You have an incredible ability to find joy in the smallest things",
    "Your presence alone brings peace to my chaotic mind",
    "The way you support my dreams makes me believe anything is possible",
    "Your eyes sparkle with life and tell stories that words never could",
    "You make ordinary moments feel extraordinary just by being there",
    "Your sense of humor can turn my worst days into the best ones",
    "The way you believe in me gives me confidence I never had before",
    "Your passion for life is contagious and fills me with energy",
    "You listen to me in ways that make me feel truly heard",
    "Your creativity and unique perspective on life fascinate me endlessly",
    "The way you embrace your authentic self encourages me to do the same",
    "Your warmth and affection make me feel like the luckiest person alive",
    "You challenge me to grow while accepting me exactly as I am",
    "Your determination and perseverance show incredible inner strength",
    "The way you care for the little details shows how much you love",
    "Your optimism helps me see the bright side even in dark times",
    "You make me want to be the best version of myself",
    "Your gentle touch and tender moments create memories I'll cherish forever",
    "The way you understand me without words is nothing short of magical",
    "Your adventurous spirit makes life with you an exciting journey",
    "You bring out emotions in me I didn't know I was capable of feeling",
    "Your loyalty and commitment make me feel secure and valued",
    "The way you dream big inspires me to reach for the stars too"
];

// Keep track of currently displayed reasons to avoid immediate repeats
let currentReasons = [];

// Function to get 5 random unique reasons
function getRandomReasons() {
    const shuffled = [...allReasons].sort(() => Math.random() - 0.5);
    
    // Try to avoid showing the same reasons as last time
    let newReasons = shuffled.filter(reason => !currentReasons.includes(reason));
    
    // If we don't have enough new reasons, supplement with any reasons
    if (newReasons.length < 5) {
        newReasons = shuffled;
    }
    
    currentReasons = newReasons.slice(0, 5);
    return currentReasons;
}

// Function to display reasons
function displayReasons() {
    const container = document.getElementById('reasonsContainer');
    const reasons = getRandomReasons();
    
    // Clear container with fade out effect
    container.style.opacity = '0';
    
    setTimeout(() => {
        container.innerHTML = '';
        
        reasons.forEach((reason, index) => {
            const card = document.createElement('div');
            card.className = 'reason-card';
            
            card.innerHTML = `
                <div class="reason-number">${index + 1}</div>
                <p class="reason-text">${reason}</p>
            `;
            
            container.appendChild(card);
        });
        
        // Fade in effect
        container.style.opacity = '1';
    }, 300);
}

// Create floating particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 3 + 's';
        particle.style.animationDuration = (Math.random() * 2 + 2) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Create floating hearts
function createFloatingHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    const hearts = ['💕', '💖', '💗', '💘', '💝', '💞', '💓'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 800);
}

// Create falling rose petals
function createPetals() {
    const petalsContainer = document.getElementById('petalsContainer');
    
    setInterval(() => {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 8 + 8) + 's';
        petal.style.animationDelay = Math.random() * 2 + 's';
        petalsContainer.appendChild(petal);
        
        // Remove petal after animation
        setTimeout(() => {
            petal.remove();
        }, 12000);
    }, 600);
}

// Event listener for refresh button
document.getElementById('refreshBtn').addEventListener('click', function() {
    // Add click effect
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = '';
    }, 150);
    
    displayReasons();
});

// Initialize everything when page loads
window.addEventListener('DOMContentLoaded', () => {
    displayReasons();
    createParticles();
    createFloatingHearts();
    createPetals();
});

