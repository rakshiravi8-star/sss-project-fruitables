<?php
session_start();
require_once 'connect.php';

function redirect($form, $status, $message) {
    header('Location: index.php?form=' . urlencode($form) . '&status=' . urlencode($status) . '&message=' . urlencode($message));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('login', 'error', 'Invalid request.');
}

$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$password = $_POST['password'] ?? '';

if (!$email || !$password) {
    redirect('login', 'error', 'Please enter both email and password.');
}

try {
    $stmt = $pdo->prepare('SELECT id, name, password FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password'])) {
        redirect('login', 'error', 'Invalid login credentials.');
    }

    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_name'] = $user['name'];

    header('Location: dashboard.php');
    exit;
} catch (PDOException $e) {
    redirect('login', 'error', 'Unable to login. Please try again.');
}
