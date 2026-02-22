<?php
session_start();
$_SESSION['level'] = 2;

function getRandomWord() {
    $words = ['BOREDOM', 'CHAOS', 'GLITCH', 'PARADOX', 'VOID', 'ECHO', 'MYSTERY'];
    return $words[array_rand($words)];
}

$target_word = getRandomWord();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Level 2 - Pump The Word</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">Level 2: Pump The Word</h1>
        
        <div id="game-container" data-word="<?php echo $target_word; ?>">
            <div class="level-message">PUMP TO REVEAL THE SECRET WORD!</div>
            
            <!-- Tank visualization -->
            <div class="tank-container">
                <div class="tank" id="tank">
                    <div class="water" id="water">
                        <div class="secret-word" id="secretWord"><?php echo $target_word; ?></div>
                    </div>
                </div>
                <div class="tank-label">PUMP TO FILL</div>
            </div>
            
            <!-- Pump controls -->
            <div class="pump-controls">
                <input type="range" class="pump-slider" id="pumpSlider" min="0" max="100" value="0">
                
                <div class="status-message" id="statusMessage">👇 Start pumping! 👇</div>
                
                <div class="pump-meter">
                    <div class="pump-meter-fill" id="pumpMeterFill"></div>
                </div>
            </div>
            
            <!-- Word input area (hidden initially) -->
            <div class="input-area hidden" id="inputArea">
                <input type="text" id="wordInput" placeholder="Type the revealed word..." autocomplete="off">
                <button id="submitBtn" class="bizarre-btn">Submit</button>
            </div>
            
            <!-- Debug info (remove in production) -->
            <div class="debug-info">
                Secret word: "<?php echo $target_word; ?>" (for testing)
            </div>
        </div>
        
        <div class="level-indicator">Level 2/5</div>
    </div>
    <script src="level2.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>