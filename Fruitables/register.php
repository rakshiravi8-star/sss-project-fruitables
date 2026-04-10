<?php
session_start();
require_once 'connect.php';

function redirect($form, $status, $message) {
    header('Location: index.php?form=' . urlencode($form) . '&status=' . urlencode($status) . '&message=' . urlencode($message));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('register', 'error', 'Invalid request.');
}

$name = trim($_POST['name'] ?? '');
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone = trim($_POST['phone'] ?? '');
$password = $_POST['password'] ?? '';
$confirmPassword = $_POST['confirm_password'] ?? '';

if (!$name || !$email || !$phone || !$password || !$confirmPassword) {
    redirect('register', 'error', 'Please complete all registration fields.');
}

if ($password !== $confirmPassword) {
    redirect('register', 'error', 'Passwords do not match.');
}

if (strlen($password) < 6) {
    redirect('register', 'error', 'Password must be at least 6 characters.');
}

try {
    $stmt = $pdo->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        redirect('register', 'error', 'An account with that email already exists.');
    }

    $hash = password_hash($password, PASSWORD_DEFAULT);
    $insert = $pdo->prepare('INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)');
    $insert->execute([$name, $email, $phone, $hash]);

    redirect('login', 'success', 'Registration successful. Please login.');
} catch (PDOException $e) {
    redirect('register', 'error', 'Unable to register account. Please try again.');
}
