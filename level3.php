<?php
session_start();
$_SESSION['level'] = 3;
$_SESSION['target_word'] = getRandomWord();

function getRandomWord() {
    $words = ['BOREDOM', 'CHAOS', 'GLITCH', 'PARADOX', 'VOID', 'ECHO', 'PHANTOM'];
    return $words[array_rand($words)];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Level 3 - Balance The Seesaw</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">Balance The Seesaw</h1>
        <div id="game-container" data-level="3" data-word="<?php echo $_SESSION['target_word']; ?>">
            <div class="level-message">Balance the seesaw to reveal the word!</div>
            <div class="seesaw-container">
                <div class="seesaw" id="seesaw">
                    <div class="seesaw-word">???</div>
                </div>
                <input type="text" id="seesaw-input" class="balance-input" placeholder="Type the word...">
                <button id="check-seesaw" class="bizarre-btn">Balance Check</button>
            </div>
        </div>
        <!-- <div class="level-indicator">Level 3/5</div> -->
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="level3.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>