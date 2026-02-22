<?php
session_start();
$_SESSION['level'] = 6;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Congratulations!</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">VICTORY!</h1>
        <div id="game-container">
            <div class="level-message">CONGRATULATIONS!</div>
            <div class="word-display">YOU ESCAPED THE BOREDOM!</div>
            <div class="finish-animation">
                <div class="confetti"></div>
                <div class="confetti"></div>
                <div class="confetti"></div>
            </div>
            <div class="button-group">
                <a href="index.html" class="bizarre-btn">Play Again?</a>
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" class="bizarre-btn" target="_blank">Secret Prize</a>
            </div>
        </div>
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>