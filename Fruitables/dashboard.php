<?php
session_start();
if (empty($_SESSION['user_id'])) {
    header('Location: index.php?form=login&status=error&message=' . urlencode('Please login to continue.'));
    exit;
}
$userName = htmlspecialchars($_SESSION['user_name'], ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard | Fruitables</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&family=Raleway:wght@600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://use.fontawesome.com/releases/v5.15.4/css/all.css"/>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.4.1/font/bootstrap-icons.css" rel="stylesheet">
    <link href="./css/bootstrap.min.css" rel="stylesheet">
    <link href="./css/style.css" rel="stylesheet">
</head>
<body>
    <div class="container-fluid bg-primary py-5 mb-5 page-header">
        <div class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-8 text-center text-white">
                    <h1 class="display-5 mb-3">Welcome Back, <?php echo $userName; ?>!</h1>
                    <p class="mb-4">Your account is now active. Explore our organic products and manage your orders from here.</p>
                    <a href="./index.php" class="btn btn-light rounded-pill py-3 px-5 me-2">Home</a>
                    <a href="./logout.php" class="btn btn-outline-light rounded-pill py-3 px-5">Logout</a>
                </div>
            </div>
        </div>
    </div>
    <div class="container py-5">
        <div class="row g-4">
            <div class="col-lg-8">
                <div class="bg-light rounded p-5 shadow-sm">
                    <h3 class="mb-4">Account Overview</h3>
                    <p class="mb-3">Here are some ideas to keep your account safe and enjoy our fresh fruits and vegetables.</p>
                    <ul class="list-group list-group-flush">
                        <li class="list-group-item">Track orders and view shopping history.</li>
                        <li class="list-group-item">Manage your account details securely.</li>
                        <li class="list-group-item">Shop with fast checkout and premium support.</li>
                    </ul>
                </div>
            </div>
            <div class="col-lg-4">
                <div class="bg-secondary rounded p-4 text-white shadow-sm">
                    <h4 class="mb-4">Fresh Picks</h4>
                    <p class="mb-3">Our top-selling organic fruits and vegetables are updated daily for the best nutrition and taste.</p>
                    <div class="d-flex align-items-center mb-3">
                        <img src="./img/hero-img-1.png" class="img-fluid rounded me-3" style="width: 90px;" alt="Fresh fruits">
                        <div>
                            <h5 class="mb-1">Seasonal Picks</h5>
                            <small>Fresh delivery every day.</small>
                        </div>
                    </div>
                    <div class="d-flex align-items-center">
                        <img src="./img/hero-img-2.jpg" class="img-fluid rounded me-3" style="width: 90px;" alt="Fresh vegetables">
                        <div>
                            <h5 class="mb-1">Organic Comfort</h5>
                            <small>Highest quality produce.</small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
