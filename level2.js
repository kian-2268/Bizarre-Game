// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log('Level 2 script loaded');
    
    // Get all elements
    const tank = document.getElementById('tank');
    const water = document.getElementById('water');
    const secretWord = document.getElementById('secretWord');
    const pumpSlider = document.getElementById('pumpSlider');
    const statusMessage = document.getElementById('statusMessage');
    const pumpMeterFill = document.getElementById('pumpMeterFill');
    const inputArea = document.getElementById('inputArea');
    const wordInput = document.getElementById('wordInput');
    const submitBtn = document.getElementById('submitBtn');
    
    // Get target word from data attribute
    const gameContainer = document.getElementById('game-container');
    const targetWord = gameContainer.dataset.word;
    
    console.log('Target word:', targetWord);
    
    // Game variables
    let pumpLevel = 0;
    let wordRevealed = false;
    let decayInterval;
    
    // Initialize
    updatePumpLevel(0);
    startDecay();
    
    // Event: Slider input
    pumpSlider.addEventListener('input', function(e) {
        pumpLevel = parseInt(e.target.value);
        updatePumpLevel(pumpLevel);
        createBubbles(pumpLevel);
        
        // Random interruption
        if (Math.random() < 0.1) {
            showInterruption(getRandomMessage());
        }
    });
    
    // Event: Click on tank to pump
    tank.addEventListener('click', function() {
        pumpLevel = Math.min(100, pumpLevel + 10);
        pumpSlider.value = pumpLevel;
        updatePumpLevel(pumpLevel);
        createBubbles(pumpLevel);
    });
    
    // Event: Spacebar to pump
    document.addEventListener('keydown', function(e) {
        // Only trigger if space is pressed and not typing in input
        if (e.code === 'Space' && document.activeElement !== wordInput) {
            e.preventDefault();
            pumpLevel = Math.min(100, pumpLevel + 5);
            pumpSlider.value = pumpLevel;
            updatePumpLevel(pumpLevel);
            createBubbles(pumpLevel);
        }
    });
    
    // Event: Submit word
    submitBtn.addEventListener('click', function() {
        const enteredWord = wordInput.value.toUpperCase().trim();
        console.log('Submitted:', enteredWord, 'Target:', targetWord);
        
        if (enteredWord === targetWord) {
            // Correct!
            clearInterval(decayInterval);
            showInterruption('✨ CORRECT! Well done! ✨');
            
            // Celebration
            water.style.height = '100%';
            pumpMeterFill.style.width = '100%';
            secretWord.style.opacity = '1';
            tank.style.boxShadow = '0 0 50px #00ff00';
            tank.style.borderColor = '#ffff00';
            
            // Go to next level
            setTimeout(() => {
                window.location.href = 'level3.php';
            }, 1500);
        } else {
            // Wrong
            showInterruption('❌ Wrong word! Try again! ❌');
            wordInput.value = '';
            wordInput.focus();
        }
    });
    
    // Function to update pump level
    function updatePumpLevel(level) {
        // Update water height
        water.style.height = level + '%';
        
        // Update meter
        pumpMeterFill.style.width = level + '%';
        
        // Show/hide word based on level
        if (level >= 70) {
            secretWord.style.opacity = '1';
            
            if (!wordRevealed) {
                wordRevealed = true;
                inputArea.classList.remove('hidden');
                statusMessage.textContent = '✨ WORD REVEALED! Type it quickly! ✨';
                
                // Flash effect
                tank.style.boxShadow = '0 0 50px #00ff00';
                setTimeout(() => {
                    tank.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.3)';
                }, 300);
            }
        } else {
            secretWord.style.opacity = '0';
            
            if (wordRevealed) {
                wordRevealed = false;
                inputArea.classList.add('hidden');
                statusMessage.textContent = '⬆️ Keep pumping to reveal the word! ⬆️';
            }
        }
        
        // Update status message based on level
        if (level < 30) {
            statusMessage.textContent = '👇 Start pumping! 👇';
        } else if (level < 50) {
            statusMessage.textContent = '💪 Good! Keep pumping! 💪';
        } else if (level < 70) {
            statusMessage.textContent = '⬆️ Almost there! ⬆️';
        } else {
            statusMessage.textContent = '✨ Type the word! ✨';
        }
    }
    
    // Function to create bubbles
    function createBubbles(level) {
        if (level < 10) return;
        
        const numBubbles = Math.floor(level / 10) + 1;
        const waterElement = water;
        
        for (let i = 0; i < numBubbles; i++) {
            setTimeout(() => {
                const bubble = document.createElement('div');
                bubble.className = 'bubble';
                
                // Random position and size
                const size = Math.random() * 15 + 5;
                bubble.style.left = Math.random() * 180 + 'px';
                bubble.style.width = size + 'px';
                bubble.style.height = size + 'px';
                
                waterElement.appendChild(bubble);
                
                // Remove bubble after animation
                setTimeout(() => {
                    if (bubble.parentNode) {
                        bubble.remove();
                    }
                }, 1000);
            }, i * 50);
        }
    }
    
    // Function to start decay (water goes down over time)
    function startDecay() {
        decayInterval = setInterval(function() {
            if (pumpLevel > 0) {
                pumpLevel = Math.max(0, pumpLevel - 1);
                pumpSlider.value = pumpLevel;
                updatePumpLevel(pumpLevel);
                
                // Random sinking message
                if (pumpLevel > 0 && pumpLevel < 70 && Math.random() < 0.2) {
                    showInterruption('📉 Water is sinking! Pump faster! 📉');
                }
            }
        }, 200);
    }
    
    // Function to show interruption messages
    function showInterruption(message) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'interruption-message';
        msgDiv.textContent = message;
        document.body.appendChild(msgDiv);
        
        setTimeout(() => {
            msgDiv.style.opacity = '0';
            msgDiv.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                if (msgDiv.parentNode) {
                    msgDiv.remove();
                }
            }, 500);
        }, 1500);
    }
    
    // Function to get random interruption message
    function getRandomMessage() {
        const messages = [
            '💪 Pump! Pump! Pump! 💪',
            '⬆️ The word is rising! ⬆️',
            '💧 Water level rising... 💧',
            '🎮 Keep going! 🎮',
            '👀 Almost there! 👀',
            '🔊 Don\'t stop pumping! 🔊',
            '💫 The word is getting closer! 💫'
        ];
        return messages[Math.floor(Math.random() * messages.length)];
    }
    
    // Clean up on page unload
    window.addEventListener('beforeunload', function() {
        if (decayInterval) {
            clearInterval(decayInterval);
        }
    });
    
    // Allow Enter key to submit
    wordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            submitBtn.click();
        }
    });
});