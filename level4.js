$(document).ready(function() {
    const btn = $('#runaway-btn');
    const cage = $('#cage');
    let dragging = false;
    let captured = false;
    let offsetX, offsetY;
    
    btn.on('mousedown', function(e) {
        if (captured) return;
        dragging = true;
        offsetX = e.clientX - $(this).offset().left;
        offsetY = e.clientY - $(this).offset().top;
        btn.css('cursor', 'grabbing');
        e.preventDefault();
    });
    
    $(document).on('mousemove', function(e) {
        if (!dragging || captured) return;
        
        const x = e.clientX - offsetX;
        const y = e.clientY - offsetY;
        
        btn.css({
            'left': x + 'px',
            'top': y + 'px',
            'position': 'absolute'
        });
        
        // Check if button is inside cage
        const btnRect = btn[0].getBoundingClientRect();
        const cageRect = cage[0].getBoundingClientRect();
        
        if (btnRect.left > cageRect.left + 10 && 
            btnRect.right < cageRect.right - 10 &&
            btnRect.top > cageRect.top + 10 && 
            btnRect.bottom < cageRect.bottom - 10) {
            captured = true;
            dragging = false;
            btn.css('cursor', 'pointer');
            btn.text('CAPTURED!');
            btn.css({
                'left': cageRect.left + (cageRect.width - btn.width())/2 + 'px',
                'top': cageRect.top + (cageRect.height - btn.height())/2 + 'px',
                'position': 'absolute'
            });
            
            setTimeout(function() {
                window.location.href = 'level5.php';
            }, 1000);
        }
    });
    
    $(document).on('mouseup', function() {
        dragging = false;
        btn.css('cursor', 'grab');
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
        if (Math.random() < 0.3 && !captured) {
            showInterruption('🎯 ALMOST THERE! KEEP TRYING! 🎯');
        }
    }, 2000);
});