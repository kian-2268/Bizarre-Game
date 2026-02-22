$(document).ready(function() {
    // Only run on index.html
    if ($('.menu-container').length) {
        setInterval(function() {
            if (Math.random() < 0.3) {
                showInterruption('👻 Are you ready to play? 👻');
            }
        }, 4000);
    }
    
    function showInterruption(message) {
        const interruption = $('<div class="interruption-message">' + message + '</div>');
        $('body').append(interruption);
        
        setTimeout(function() {
            interruption.fadeOut(function() {
                $(this).remove();
            });
        }, 1500);
    }
});