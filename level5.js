$(document).ready(function() {
    const correctDoor = parseInt($('#game-container').data('correct'));
    
    $('.door').on('click', function() {
        const door = parseInt($(this).data('door'));
        
        if (door === correctDoor) {
            // Correct door - victory!
            showInterruption('✨ YOU CHOSE WISELY! ✨');
            setTimeout(function() {
                window.location.href = 'finish.php';
            }, 1500);
        } else {
            // Wrong door - Rick roll
            showInterruption('💀 WRONG DOOR! SAY GOODBYE! 💀');
            setTimeout(function() {
                window.location.href = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
            }, 1500);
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
    
    // Creepy messages before choice
    setInterval(function() {
        if (Math.random() < 0.3) {
            const messages = [
                '🚪 One door leads to freedom...',
                '👁️ Choose carefully...',
                '💀 The wrong choice has consequences...',
                '🎮 Is this the right door?'
            ];
            showInterruption(messages[Math.floor(Math.random() * messages.length)]);
        }
    }, 3000);
});