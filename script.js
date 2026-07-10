/**
 * 13 Reasons Why I Love You - Anniversary Website
 * A premium romantic animated experience
 */

(function() {
    'use strict';

    // ===================================
    // Configuration
    // ===================================
    const CONFIG = {
        cardAnimations: [
            'fade-in', 'slide-in', 'scale-in', 'rotate-in', 'blur-in',
            'flip-in', 'floating-in', 'glow-in', 'zoom-rotate-in',
            'unfold-in', 'heartbeat-in', 'spiral-in', 'drop-in', 'swing-in'
        ],
        floatingHeartInterval: 3000,
        particleInterval: 100,
        starCount: 50,
        petalCount: 15,
        confettiCount: 100,
        fireworkInterval: 500,
        loveQuotes: [
            "You are my today and all of my tomorrows.",
            "In you, I've found the love of my life.",
            "Every love story is beautiful, but ours is my favorite.",
            "You make my heart smile.",
            "Forever isn't long enough with you.",
            "I love you more than words can say.",
            "You are the reason I believe in love.",
            "Together is my favorite place to be."
        ]
    };

    // ===================================
    // State Management
    // ===================================
    const state = {
        currentCard: 1,
        totalCards: 13,
        isPlaying: false,
        isMuted: true,
        isTransitioning: false,
        reduceMotion: false,
        touchStartX: 0,
        touchEndX: 0
    };

    // ===================================
    // DOM Elements
    // ===================================
    const elements = {
        loadingScreen: document.getElementById('loading-screen'),
        landing: document.getElementById('landing'),
        story: document.getElementById('story'),
        final: document.getElementById('final'),
        startBtn: document.getElementById('start-btn'),
        prevBtn: document.getElementById('prev-btn'),
        nextBtn: document.getElementById('next-btn'),
        musicToggle: document.getElementById('music-toggle'),
        bgMusic: document.getElementById('bg-music'),
        cardsContainer: document.getElementById('cards-container'),
        cards: document.querySelectorAll('.card'),
        progressText: document.getElementById('progress-text'),
        progressFill: document.getElementById('progress-fill'),
        floatingHearts: document.getElementById('floating-hearts'),
        particles: document.getElementById('particles'),
        stars: document.getElementById('stars'),
        rosePetals: document.getElementById('rose-petals'),
        confettiContainer: document.getElementById('confetti-container'),
        fireworksContainer: document.getElementById('fireworks-container'),
        mouseTrail: document.getElementById('mouse-trail'),
        cursorGlow: document.getElementById('cursor-glow'),
        confessionContainer: document.querySelector('.confession-container'),
        declaration: document.getElementById('declaration'),
        replayBtn: document.getElementById('replay-btn'),
        letterLines: document.querySelectorAll('.letter-line')
    };

    // ===================================
    // Utility Functions
    // ===================================
    function $(selector) {
        return document.querySelector(selector);
    }

    function $$(selector) {
        return document.querySelectorAll(selector);
    }

    function randomRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    function randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function checkReducedMotion() {
        state.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // ===================================
    // Initialization
    // ===================================
    function init() {
        checkReducedMotion();
        setupEventListeners();
        createStars();
        startFloatingHearts();
        startParticles();
        startPetalAnimation();
        setupMouseEffects();
        hideLoadingScreen();
        
        // Update navigation button states
        updateNavigation();
    }

    function hideLoadingScreen() {
        setTimeout(() => {
            elements.loadingScreen.classList.add('hidden');
        }, 1500);
    }

    // ===================================
    // Event Listeners
    // ===================================
    function setupEventListeners() {
        // Start button
        elements.startBtn.addEventListener('click', startExperience);

        // Navigation buttons
        elements.prevBtn.addEventListener('click', prevCard);
        elements.nextBtn.addEventListener('click', nextCard);

        // Music toggle
        elements.musicToggle.addEventListener('click', toggleMusic);

        // Replay button
        elements.replayBtn.addEventListener('click', resetExperience);

        // Keyboard navigation
        document.addEventListener('keydown', handleKeyboard);

        // Touch swipe support
        setupSwipeSupport();

        // Ripple effect on click
        document.addEventListener('click', createRipple);

        // Window resize
        window.addEventListener('resize', handleResize);

        // Reduced motion preference change
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', checkReducedMotion);
    }

    function handleKeyboard(e) {
        if (state.isTransitioning) return;

        switch(e.key) {
            case 'ArrowRight':
            case 'ArrowDown':
                nextCard();
                break;
            case 'ArrowLeft':
            case 'ArrowUp':
                prevCard();
                break;
            case ' ':
                e.preventDefault();
                if (elements.story.style.display !== 'none') {
                    nextCard();
                }
                break;
            case 'm':
            case 'M':
                toggleMusic();
                break;
        }
    }

    function setupSwipeSupport() {
        elements.cardsContainer.addEventListener('touchstart', (e) => {
            state.touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        elements.cardsContainer.addEventListener('touchend', (e) => {
            state.touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = state.touchStartX - state.touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextCard();
            } else {
                prevCard();
            }
        }
    }

    function handleResize() {
        // Update card positions on resize
        if (elements.cards[state.currentCard - 1]) {
            updateCardDisplay();
        }
    }

    // ===================================
    // Experience Flow
    // ===================================
    async function startExperience() {
        state.isTransitioning = true;
        
        // Fade out landing
        elements.landing.style.transition = 'opacity 1s ease';
        elements.landing.style.opacity = '0';

        await delay(1000);

        elements.landing.style.display = 'none';
        elements.story.style.display = 'flex';
        document.body.classList.add('no-scroll');

        // Show first card
        showCard(1);
        state.isTransitioning = false;

        // Start music if not muted
        if (!state.isMuted) {
            playMusic();
        }
    }

    // ===================================
    // Card Navigation
    // ===================================
    function showCard(cardNumber) {
        if (state.isTransitioning) return;
        state.isTransitioning = true;

        // Remove active class from all cards
        elements.cards.forEach(card => {
            card.classList.remove('active', 'prev', 'next');
            card.classList.remove(...CONFIG.cardAnimations);
        });

        const targetCard = elements.cards[cardNumber - 1];
        if (!targetCard) {
            state.isTransitioning = false;
            return;
        }

        // Apply animation based on card number
        const animationIndex = (cardNumber - 1) % CONFIG.cardAnimations.length;
        targetCard.classList.add('active', CONFIG.cardAnimations[animationIndex]);

        // Add sparkles
        addSparkles(targetCard);

        state.currentCard = cardNumber;
        updateNavigation();
        updateProgress();

        setTimeout(() => {
            state.isTransitioning = false;
        }, 600);
    }

    function nextCard() {
        if (state.currentCard < state.totalCards) {
            showCard(state.currentCard + 1);
        } else if (state.currentCard === state.totalCards) {
            showFinalSection();
        }
    }

    function prevCard() {
        if (state.currentCard > 1) {
            showCard(state.currentCard - 1);
        }
    }

    function updateNavigation() {
        elements.prevBtn.disabled = state.currentCard === 1;
        
        if (state.currentCard === state.totalCards) {
            elements.nextBtn.querySelector('span').textContent = 'Finish';
        } else {
            elements.nextBtn.querySelector('span').textContent = 'Next';
        }
    }

    function updateProgress() {
        const progress = (state.currentCard / state.totalCards) * 100;
        elements.progressFill.style.width = `${progress}%`;
        elements.progressText.textContent = `${state.currentCard} / ${state.totalCards}`;
    }

    function updateCardDisplay() {
        elements.cards.forEach((card, index) => {
            const cardNumber = index + 1;
            card.classList.remove('prev', 'next');
            
            if (cardNumber < state.currentCard) {
                card.classList.add('prev');
            } else if (cardNumber > state.currentCard) {
                card.classList.add('next');
            }
        });
    }

    function addSparkles(card) {
        const sparklesContainer = card.querySelector('.card-sparkles');
        if (!sparklesContainer) return;

        // Clear existing sparkles
        sparklesContainer.innerHTML = '';

        // Add new sparkles
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'card-sparkle';
            sparkle.style.left = `${randomRange(10, 90)}%`;
            sparkle.style.top = `${randomRange(10, 90)}%`;
            sparkle.style.animationDelay = `${randomRange(0, 2)}s`;
            sparklesContainer.appendChild(sparkle);
        }
    }

    // ===================================
    // Final Section
    // ===================================
    async function showFinalSection() {
        state.isTransitioning = true;
        document.body.classList.remove('no-scroll');

        // Fade out story
        elements.story.style.transition = 'opacity 1s ease';
        elements.story.style.opacity = '0';

        await delay(1000);

        elements.story.style.display = 'none';
        elements.final.style.display = 'flex';
        
        // Hide navigation and progress
        elements.prevBtn.style.display = 'none';
        elements.nextBtn.style.display = 'none';
        document.querySelector('.progress-container').style.display = 'none';

        // Start rose petals
        startRosePetals();

        await delay(1000);

        // Show confession letter
        elements.confessionContainer.classList.add('visible');
        await animateLetter();

        await delay(2000);

        // Show declaration
        showDeclaration();
    }

    async function animateLetter() {
        for (let i = 0; i < elements.letterLines.length; i++) {
            const line = elements.letterLines[i];
            const delayTime = parseInt(line.dataset.delay) * 300;
            
            await delay(Math.max(0, delayTime - (i * 200)));
            line.classList.add('visible');
            
            if (!state.reduceMotion) {
                await delay(300);
            }
        }
    }

    async function showDeclaration() {
        elements.confessionContainer.style.opacity = '0';
        elements.confessionContainer.style.transform = 'scale(0.9)';
        
        await delay(500);

        elements.declaration.classList.add('visible');
        elements.replayBtn.classList.add('visible');

        // Start celebration effects
        startConfetti();
        startFireworks();

        // Continue rose petals
        startRosePetals();
    }

    // ===================================
    // Celebration Effects
    // ===================================
    function startConfetti() {
        const colors = ['#B3002D', '#FF4F81', '#FFD700', '#FFD6E7', '#FFFFFF'];
        
        for (let i = 0; i < CONFIG.confettiCount; i++) {
            setTimeout(() => {
                createConfetti(colors);
            }, i * 50);
        }

        // Continue creating confetti
        const confettiInterval = setInterval(() => {
            if (!elements.declaration.classList.contains('visible')) {
                clearInterval(confettiInterval);
                return;
            }
            createConfetti(colors);
        }, 200);
    }

    function createConfetti(colors) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${randomRange(0, 100)}%`;
        confetti.style.backgroundColor = randomChoice(colors);
        confetti.style.animationDuration = `${randomRange(2, 4)}s`;
        confetti.style.transform = `rotate(${randomRange(0, 360)}deg)`;
        
        // Random shapes
        const shapes = ['50%', '0%', '30%'];
        confetti.style.borderRadius = randomChoice(shapes);
        confetti.style.width = `${randomRange(8, 15)}px`;
        confetti.style.height = `${randomRange(8, 15)}px`;

        elements.confettiContainer.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }

    function startFireworks() {
        const colors = ['#FF4F81', '#FFD700', '#FF6B6B', '#4ECDC4', '#FFFFFF'];
        
        function createFirework() {
            if (!elements.declaration.classList.contains('visible')) return;

            const firework = document.createElement('div');
            firework.className = 'firework';
            firework.style.left = `${randomRange(10, 90)}%`;
            firework.style.top = `${randomRange(10, 60)}%`;
            firework.style.color = randomChoice(colors);
            
            elements.fireworksContainer.appendChild(firework);

            setTimeout(() => {
                firework.remove();
            }, 1500);
        }

        // Create initial burst
        for (let i = 0; i < 5; i++) {
            setTimeout(createFirework, i * 300);
        }

        // Continue fireworks
        const fireworkInterval = setInterval(() => {
            if (!elements.declaration.classList.contains('visible')) {
                clearInterval(fireworkInterval);
                return;
            }
            createFirework();
        }, CONFIG.fireworkInterval);
    }

    // ===================================
    // Background Effects
    // ===================================
    function createStars() {
        if (state.reduceMotion) return;

        for (let i = 0; i < CONFIG.starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = `${randomRange(0, 100)}%`;
            star.style.top = `${randomRange(0, 100)}%`;
            star.style.animationDuration = `${randomRange(2, 4)}s`;
            star.style.animationDelay = `${randomRange(0, 2)}s`;
            elements.stars.appendChild(star);
        }
    }

    function startFloatingHearts() {
        if (state.reduceMotion) return;

        setInterval(() => {
            createFloatingHeart();
        }, CONFIG.floatingHeartInterval);
    }

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = `${randomRange(0, 100)}%`;
        heart.style.animationDuration = `${randomRange(8, 15)}s`;
        heart.style.fontSize = `${randomRange(1, 2.5)}rem`;
        heart.style.opacity = randomRange(0.3, 0.7);

        elements.floatingHearts.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 15000);
    }

    function startParticles() {
        if (state.reduceMotion) return;

        setInterval(() => {
            createParticle();
        }, CONFIG.particleInterval);
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${randomRange(0, 100)}%`;
        particle.style.animationDuration = `${randomRange(5, 10)}s`;
        particle.style.width = `${randomRange(2, 6)}px`;
        particle.style.height = particle.style.width;

        elements.particles.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 10000);
    }

    function startPetalAnimation() {
        if (state.reduceMotion) return;

        setInterval(() => {
            createPetal();
        }, 800);
    }

    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.innerHTML = '🌹';
        petal.style.left = `${randomRange(0, 100)}%`;
        petal.style.animationDuration = `${randomRange(8, 15)}s`;
        petal.style.fontSize = `${randomRange(1.5, 3)}rem`;

        elements.rosePetals.appendChild(petal);

        setTimeout(() => {
            petal.remove();
        }, 15000);
    }

    function startRosePetals() {
        if (state.reduceMotion) return;

        for (let i = 0; i < CONFIG.petalCount; i++) {
            setTimeout(() => {
                createPetal();
            }, i * 200);
        }
    }

    // ===================================
    // Mouse Effects
    // ===================================
    function setupMouseEffects() {
        if (state.reduceMotion) return;

        document.addEventListener('mousemove', (e) => {
            updateCursorGlow(e);
        });

        document.addEventListener('mouseenter', () => {
            elements.cursorGlow.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            elements.cursorGlow.style.opacity = '0';
        });
    }

    function updateCursorGlow(e) {
        elements.cursorGlow.style.left = `${e.clientX}px`;
        elements.cursorGlow.style.top = `${e.clientY}px`;
    }

    function createMouseTrail(e) {
        if (state.reduceMotion) return;

        const trail = document.createElement('div');
        trail.className = 'trail-heart';
        trail.innerHTML = '❤️';
        trail.style.left = `${e.clientX}px`;
        trail.style.top = `${e.clientY}px`;

        elements.mouseTrail.appendChild(trail);

        setTimeout(() => {
            trail.remove();
        }, 1000);
    }

    let trailTimeout;
    document.addEventListener('mousemove', (e) => {
        clearTimeout(trailTimeout);
        trailTimeout = setTimeout(() => createMouseTrail(e), 50);
    });

    function createRipple(e) {
        if (state.reduceMotion) return;

        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';

        document.body.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    // ===================================
    // Music Control
    // ===================================
    function toggleMusic() {
        if (state.isMuted) {
            playMusic();
        } else {
            pauseMusic();
        }
    }

    function playMusic() {
        state.isMuted = false;
        elements.musicToggle.classList.add('playing');
        elements.bgMusic.play().catch(() => {
            // Handle autoplay restrictions
            console.log('Music autoplay blocked by browser');
        });
    }

    function pauseMusic() {
        state.isMuted = true;
        elements.musicToggle.classList.remove('playing');
        elements.bgMusic.pause();
    }

    // ===================================
    // Reset Experience
    // ===================================
    async function resetExperience() {
        state.isTransitioning = true;

        // Hide declaration and replay
        elements.declaration.classList.remove('visible');
        elements.replayBtn.classList.remove('visible');

        // Clear containers
        elements.confettiContainer.innerHTML = '';
        elements.fireworksContainer.innerHTML = '';
        elements.rosePetals.innerHTML = '';

        await delay(500);

        // Reset letter lines
        elements.letterLines.forEach(line => {
            line.classList.remove('visible');
        });

        // Reset confession container
        elements.confessionContainer.classList.remove('visible');
        elements.confessionContainer.style.opacity = '';
        elements.confessionContainer.style.transform = '';

        // Hide final, show story
        elements.final.style.display = 'none';
        elements.story.style.display = 'flex';
        elements.story.style.opacity = '';

        // Show navigation
        elements.prevBtn.style.display = '';
        elements.nextBtn.style.display = '';
        document.querySelector('.progress-container').style.display = '';

        // Reset state
        state.currentCard = 1;
        updateNavigation();
        updateProgress();

        // Show first card
        showCard(1);

        document.body.classList.add('no-scroll');
        state.isTransitioning = false;
    }

    // ===================================
    // Accessibility
    // ===================================
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        document.body.appendChild(announcement);

        setTimeout(() => {
            announcement.remove();
        }, 1000);
    }

    // Override navigation functions for accessibility
    const originalNextCard = nextCard;
    const originalPrevCard = prevCard;

    nextCard = function() {
        originalNextCard();
        if (state.currentCard <= state.totalCards) {
            announceToScreenReader(`Reason ${state.currentCard}`);
        }
    };

    prevCard = function() {
        originalPrevCard();
        announceToScreenReader(`Reason ${state.currentCard}`);
    };

    // ===================================
    // Initialize on DOM Ready
    // ===================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
