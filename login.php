<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/bootstrap.php';

if (isset($_SESSION['user']['id'])) {
    header('Location: index.php');
    exit;
}

$errorMessage = '';
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $lockedUntil = (int) ($_SESSION['login_lock_until'] ?? 0);
    if ($lockedUntil > 0 && $lockedUntil <= time()) {
        unset($_SESSION['login_attempts'], $_SESSION['login_lock_until']);
        $lockedUntil = 0;
    }
    if (!verifyCsrfToken()) {
        $errorMessage = 'Your sign-in form expired. Reload the page and try again.';
    } elseif ($lockedUntil > time()) {
        $minutesRemaining = (int) ceil(($lockedUntil - time()) / 60);
        $errorMessage = 'Too many sign-in attempts. Try again in ' . $minutesRemaining . ' minute(s).';
    } else {
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        try {
            $user = strlen($username) <= 32 && strlen($password) <= 72
                ? userStoreFindByUsername($username)
                : null;
            if ($user && password_verify($password, $user['password_hash'])) {
                session_regenerate_id(true);
                $_SESSION['user'] = [
                    'id' => $user['id'],
                    'username' => $user['username'],
                    'role' => $user['role'],
                ];
                header('Location: index.php');
                exit;
            }
            $_SESSION['login_attempts'] = ($_SESSION['login_attempts'] ?? 0) + 1;
            if ($_SESSION['login_attempts'] >= 10) {
                $_SESSION['login_lock_until'] = time() + 900;
            }
            usleep(300000);
            $errorMessage = 'Username or password is incorrect.';
        } catch (RuntimeException $error) {
            error_log('Login account-store error: ' . $error->getMessage());
            $errorMessage = 'Sign-in is unavailable. Check the protected account storage folder.';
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
  <meta name="theme-color" content="#1f4e78" />
  <title>Sign in | Component Catalog</title>
  <script src="install.js?v=2"></script>
  <link rel="manifest" href="manifest.json?v=2" />
  <link rel="icon" type="image/png" href="icons/tower-192.png" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="auth-page">
  <main class="auth-card">
    <p class="section-label">Infrastructure</p>
    <h1>Sign in</h1>
    <p class="auth-intro">Sign in to create a Bill of Materials and download it as an Excel file.</p>
    <button class="add-button" id="installAppButton" type="button">Install App</button>
    <?php if ($errorMessage !== ''): ?>
      <p class="form-message error-message"><?= htmlspecialchars($errorMessage, ENT_QUOTES, 'UTF-8') ?></p>
    <?php endif; ?>
    <form method="post" class="auth-form">
      <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
      <label for="username">Username</label>
      <input id="username" name="username" type="text" autocomplete="username" required maxlength="32" />
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" maxlength="72" required />
      <button class="add-button" type="submit">Sign in</button>
    </form>
    <a class="setup-link" href="setup.php">First-time setup: create the initial Admin</a>
  </main>
</body>
</html>
