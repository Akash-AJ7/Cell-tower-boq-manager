<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/bootstrap.php';

$errorMessage = '';
$complete = false;
try {
    if (userStoreList() !== []) {
        header('Location: login.php');
        exit;
    }
} catch (RuntimeException $error) {
    error_log('Initial setup account-store error: ' . $error->getMessage());
    http_response_code(503);
    $errorMessage = 'Account storage is unavailable. Check the storage directory permissions and config.php.';
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST' && $errorMessage === '') {
    $config = appConfig();
    $setupKey = (string) ($config['admin_setup_key'] ?? '');
    $providedKey = (string) ($_POST['setup_key'] ?? '');
    $username = trim((string) ($_POST['username'] ?? ''));
    $password = (string) ($_POST['password'] ?? '');
    $confirmPassword = (string) ($_POST['confirm_password'] ?? '');

    if (!verifyCsrfToken()) {
        $errorMessage = 'The setup form expired. Reload and try again.';
    } elseif (strlen($setupKey) < 32 || str_starts_with($setupKey, 'REPLACE_WITH_')) {
        $errorMessage = 'Set a private setup key (at least 32 characters) in config.php first.';
    } elseif (!hash_equals($setupKey, $providedKey)) {
        $errorMessage = 'Setup key is incorrect.';
    } elseif (!preg_match('/^[A-Za-z0-9._-]{3,32}$/', $username)) {
        $errorMessage = 'Username must be 3–32 letters, numbers, dots, underscores, or hyphens.';
    } elseif (strlen($password) < 12 || strlen($password) > 72) {
        $errorMessage = 'Use a password with 12–72 characters.';
    } elseif ($password !== $confirmPassword) {
        $errorMessage = 'Passwords do not match.';
    } else {
        try {
            $admin = userStoreCreateInitialAdmin($username, password_hash($password, PASSWORD_DEFAULT));
            if ($admin === null) {
                header('Location: login.php');
                exit;
            }
            session_regenerate_id(true);
            $_SESSION['user'] = [
                'id' => $admin['id'],
                'username' => $username,
                'role' => 'admin',
            ];
            header('Location: index.php');
            exit;
        } catch (RuntimeException $error) {
            error_log('Admin setup account-store error: ' . $error->getMessage());
            $errorMessage = 'Could not create the Admin account. Check the protected account storage folder.';
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="csrf-token" content="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
  <title>Initial Admin Setup | Component Catalog</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="auth-page">
  <main class="auth-card">
    <p class="section-label">One-time setup</p>
    <h1>Create the initial Admin</h1>
    <p class="auth-intro">This page works only while no users exist. Keep the setup key and Admin password private.</p>
    <?php if ($errorMessage !== ''): ?>
      <p class="form-message error-message"><?= htmlspecialchars($errorMessage, ENT_QUOTES, 'UTF-8') ?></p>
    <?php endif; ?>
    <?php if (!$complete && $errorMessage === ''): ?>
      <form method="post" class="auth-form">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
        <label for="setup_key">Private setup key</label>
        <input id="setup_key" name="setup_key" type="password" autocomplete="off" required />
        <label for="username">Admin username</label>
        <input id="username" name="username" type="text" autocomplete="username" required maxlength="32" />
        <label for="password">Admin password (12–72 characters)</label>
        <input id="password" name="password" type="password" autocomplete="new-password" minlength="12" maxlength="72" required />
        <label for="confirm_password">Confirm Admin password</label>
        <input id="confirm_password" name="confirm_password" type="password" autocomplete="new-password" minlength="12" maxlength="72" required />
        <button class="add-button" type="submit">Create Admin account</button>
      </form>
    <?php endif; ?>
    <a class="setup-link" href="login.php">Back to sign in</a>
  </main>
</body>
</html>
