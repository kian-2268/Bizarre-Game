<?php
session_start();
$_SESSION['level'] = 4;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Level 4 - Capture The Button</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">Level 4: Capture The Button</h1>
        <div id="game-container" data-level="4">
            <div class="level-message">Capture the button! Get it inside the cage!</div>
            <div class="cage-container">
                <div class="cage" id="cage"></div>
                <button class="cage-button" id="runaway-btn">NEXT</button>
                <div class="cage-message">Drag the button into the green cage!</div>
            </div>
        </div>
        <div class="level-indicator">Level 4/5</div>
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="level4.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>