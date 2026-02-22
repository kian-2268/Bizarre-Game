<?php
session_start();
$_SESSION['level'] = 1;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Level 1 - The Deceptive Buttons</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">Level 1: The Deceptive Buttons</h1>
        <div id="game-container" data-level="1">
            <div class="level-message">Hey! Are you so bored? Try clicking the left button to go to next level and see the end of the game!</div>
            <div class="level1-buttons">
                <div class="button-wrapper">
                    <button class="bizarre-btn" id="left-btn" data-direction="right">right</button>
                </div>
                <div class="button-wrapper">
                    <button class="bizarre-btn" id="right-btn" data-direction="left">left</button>
                </div>
            </div>
        </div>
        <div class="level-indicator">Level 1/5</div>
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="level1.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>