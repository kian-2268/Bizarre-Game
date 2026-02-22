$(document).ready(function() {
    const leftBtn = $('#left-btn');
    const rightBtn = $('#right-btn');
    let rightBtnRunning = false;
    let runAwayInterval;
    
    leftBtn.on('click', function() {
        if (!rightBtnRunning) {
            rightBtnRunning = true;
            rightBtn.addClass('right-btn-running');
            
            // Start running away
            runAwayInterval = setInterval(function() {
                if (!rightBtnRunning) {
                    clearInterval(runAwayInterval);
                    return;
                }
                const randomX = Math.random() * 200 - 100;
                const randomY = Math.random() * 200 - 100;
                rightBtn.css('transform', `translate(${randomX}px, ${randomY}px)`);
            }, 100);
            
            // Try to interrupt
            setTimeout(function() {
                showInterruption('Nice try! But the button is too fast! 🏃');
            }, 2000);
            
            // Click the running button to proceed
            rightBtn.off('click').on('click', function() {
                rightBtnRunning = false;
                clearInterval(runAwayInterval);
                rightBtn.removeClass('right-btn-running');
                rightBtn.css('transform', 'none');
                window.location.href = 'level2.php';
            });
        }
    });
    
    rightBtn.on('click', function() {
        if ($(this).data('direction') === 'left') {
            showInterruption('Wrong button! The left button says "right"!');
        }
    });
    
    function showInterruption(message) {
        const interruption = $('<div class="interruption-message">' + message + '</div>');
        $('body').append(interruption);
        
        setTimeout(function() {
            interruption.fadeOut(function() {
                $(this).remove();
            });
        }, 1500);
    }
    
    // Random creepy messages
    setInterval(function() {
        if (Math.random() < 0.2) {
            const messages = [
                '👻 Are you sure you clicked the right one?',
                '🎮 The button is watching you...',
                '👁️ Left or right?',
                '💀 So bored you\'re still here?'
            ];
            showInterruption(messages[Math.floor(Math.random() * messages.length)]);
        }
    }, 4000);
});