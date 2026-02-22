<?php
session_start();
$_SESSION['level'] = 5;
$_SESSION['correct_door'] = rand(1, 5);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Level 5 - Choose Your Fate</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container">
        <h1 class="glitch-title">Choose Your Fate</h1>
        <div id="game-container" data-level="5" data-correct="<?php echo $_SESSION['correct_door']; ?>">
            <div class="level-message">Choose wisely... Only one door leads to freedom!</div>
            <div class="doors-container">
                <?php for ($i = 1; $i <= 5; $i++): ?>
                <div class="door <?php echo ($i == $_SESSION['correct_door']) ? 'correct-door' : 'wrong-door'; ?>" data-door="<?php echo $i; ?>">
                    <span class="door-number"><?php echo $i; ?></span>
                    <span>Door <?php echo $i; ?></span>
                </div>
                <?php endfor; ?>
            </div>
        </div>
        <!-- <div class="level-indicator">Level 5/5</div> -->
    </div>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="level5.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>