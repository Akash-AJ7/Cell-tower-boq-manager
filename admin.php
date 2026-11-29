<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/bootstrap.php';
requireAdmin();

$message = '';
$isError = false;
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    if (isset($_POST['delete_user_id'])) {
        $userId = $_POST['delete_user_id'];
        if (!verifyCsrfToken()) {
            $message = 'The form expired. Reload the page and try again.';
            $isError = true;
        } elseif (!is_string($userId) || !preg_match('/^[a-f0-9]{32}$/', $userId)) {
            $message = 'The selected account ID is invalid.';
            $isError = true;
        } else {
            try {
                if (userStoreDeleteUser($userId)) {
                    $message = 'User account removed.';
                } else {
                    $message = 'That user account no longer exists.';
                    $isError = true;
                }
            } catch (DomainException $error) {
                $message = $error->getMessage();
                $isError = true;
            } catch (RuntimeException $error) {
                error_log('Admin user removal error: ' . $error->getMessage());
                $message = 'Could not remove the user account. Check the protected account storage folder.';
                $isError = true;
            }
        }
    } else {
        $username = trim((string) ($_POST['username'] ?? ''));
        $password = (string) ($_POST['password'] ?? '');
        $confirmPassword = (string) ($_POST['confirm_password'] ?? '');

        if (!verifyCsrfToken()) {
            $message = 'The form expired. Reload the page and try again.';
            $isError = true;
        } elseif (!preg_match('/^[A-Za-z0-9._-]{3,32}$/', $username)) {
            $message = 'Username must be 3–32 letters, numbers, dots, underscores, or hyphens.';
            $isError = true;
        } elseif (strlen($password) < 12 || strlen($password) > 72) {
            $message = 'Use a password with 12–72 characters.';
            $isError = true;
        } elseif ($password !== $confirmPassword) {
            $message = 'Passwords do not match.';
            $isError = true;
        } else {
            try {
                userStoreCreateUser($username, password_hash($password, PASSWORD_DEFAULT));
                $message = 'User account created. Share the username and password securely.';
            } catch (DomainException $error) {
                $message = $error->getMessage();
                $isError = true;
            } catch (RuntimeException $error) {
                error_log('Admin user creation error: ' . $error->getMessage());
                $message = 'Could not create the user account. Check the protected account storage folder.';
                $isError = true;
            }
        }
    }
}

try {
    $users = userStoreList();
} catch (RuntimeException $error) {
    error_log('Admin user list error: ' . $error->getMessage());
    http_response_code(503);
    $users = [];
    $message = 'Could not load user accounts. Check the protected account storage folder.';
    $isError = true;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="csrf-token" content="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
  <title>Manage Users | Component Catalog</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body class="auth-page">
  <main class="admin-page">
    <header class="admin-header">
      <div>
        <p class="section-label">Administrator</p>
        <h1>Manage users</h1>
      </div>
      <a class="account-link" href="index.php">Back to Bill of Materials</a>
    </header>
    <section class="entry-form">
      <h2>Create a user account</h2>
      <p class="auth-intro">Users can create and download their own bills. Bills are not stored or shared. Passwords must be 12–72 characters.</p>
      <?php if ($message !== ''): ?>
        <p class="form-message <?= $isError ? 'error-message' : 'success-message' ?>"><?= htmlspecialchars($message, ENT_QUOTES, 'UTF-8') ?></p>
      <?php endif; ?>
      <form method="post" class="auth-form admin-form">
        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
        <label for="username">Username</label>
        <input id="username" name="username" type="text" autocomplete="off" maxlength="32" required />
        <label for="password">Temporary password</label>
        <input id="password" name="password" type="password" autocomplete="new-password" minlength="12" maxlength="72" required />
        <label for="confirm_password">Confirm temporary password</label>
        <input id="confirm_password" name="confirm_password" type="password" autocomplete="new-password" minlength="12" maxlength="72" required />
        <button class="add-button" type="submit">Create user</button>
      </form>
    </section>
    <section class="entry-form user-list">
      <h2>Existing accounts</h2>
      <div class="table-card">
        <table>
          <thead><tr><th>Username</th><th>Role</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            <?php foreach ($users as $user): ?>
              <tr>
                <td><?= htmlspecialchars($user['username'], ENT_QUOTES, 'UTF-8') ?></td>
                <td><?= htmlspecialchars($user['role'], ENT_QUOTES, 'UTF-8') ?></td>
                <td><?= htmlspecialchars($user['created_at'], ENT_QUOTES, 'UTF-8') ?></td>
                <td>
                  <?php if ($user['role'] === 'user'): ?>
                    <form method="post" class="delete-user-form">
                      <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
                      <input type="hidden" name="delete_user_id" value="<?= htmlspecialchars($user['id'], ENT_QUOTES, 'UTF-8') ?>" />
                      <button class="row-delete" type="submit">Remove</button>
                    </form>
                  <?php else: ?>
                    <span>Protected</span>
                  <?php endif; ?>
                </td>
              </tr>
            <?php endforeach; ?>
          </tbody>
        </table>
      </div>
    </section>
  </main>
  <script>
    document.querySelectorAll(".delete-user-form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        if (!window.confirm("Remove this user account? They will lose access on their next request.")) {
          event.preventDefault();
        }
      });
    });
  </script>
</body>
</html>
