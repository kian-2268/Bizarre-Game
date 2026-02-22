$(document).ready(function() {
    let seesawAngle = 0;
    let seesawDirection = 1;
    const targetWord = $('#game-container').data('word');
    const seesaw = $('#seesaw');
    const wordDisplay = $('.seesaw-word');
    
    // Balance the seesaw
    const seesawInterval = setInterval(function() {
        seesawAngle += seesawDirection * 2;
        if (Math.abs(seesawAngle) > 30) {
            seesawDirection *= -1;
        }
        seesaw.css('transform', `rotate(${seesawAngle}deg)`);
        
        // Show word when balanced
        if (Math.abs(seesawAngle) < 5) {
            wordDisplay.text(targetWord);
            wordDisplay.css('color', '#00ff00');
        } else {
            wordDisplay.text('???');
            wordDisplay.css('color', '#fff');
        }
    }, 100);
    
    $('#check-seesaw').on('click', function() {
        const word = $('#seesaw-input').val().toUpperCase().trim();
        if (word === targetWord && Math.abs(seesawAngle) < 5) {
            clearInterval(seesawInterval);
            window.location.href = 'level4.php';
        } else if (word !== targetWord) {
            showInterruption('WRONG WORD! Balance and type correctly! 🔄');
        } else {
            showInterruption('NOT BALANCED! Keep it steady! ⚖️');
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
    
    // Random interruptions
    setInterval(function() {
        if (Math.random() < 0.2) {
            showInterruption('⚖️ KEEP IT BALANCED! ⚖️');
        }
    }, 3000);
});