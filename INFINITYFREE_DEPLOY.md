# Deploying the BOQ site to InfinityFree

The site uses PHP for login and account management. It does not need MySQL or any other database. Bills are created in the browser, are not saved on the server, and are lost if the page is refreshed or closed. Download the Excel file to keep a bill.

## 1. Upload the site files

Upload the project files and folders to the account's `htdocs` directory. Keep the directory structure intact, including `includes` and `storage`. Do not upload a `.git` directory or repository history.

Copy `config.example.php` to `config.php`. Set `admin_setup_key` to a private random string of at least 32 characters. Keep this key private. `.htaccess` blocks web access to `config.php`, denies requests to `.git` paths, and redirects HTTP to HTTPS.

The PHP process needs permission to write account records in `storage/users.json`. The `storage` directory is protected from direct web access. If account setup reports a permissions error, adjust the directory permissions through your hosting file manager; do not make it world-writable.

## 2. Create the first Admin

Enable HTTPS for `mercurytowerbilling.site.je`, then confirm `http://mercurytowerbilling.site.je` redirects to HTTPS before using the site. Visit `https://mercurytowerbilling.site.je/setup.php`. Enter the setup key, choose an Admin username, and create a unique password with 12–72 characters. This setup page works only until the first account is created.

Sign in at `https://mercurytowerbilling.site.je/login.php`. Use **Manage users** to add or remove accounts for the other people who will use the site. Account details are stored as password hashes in the protected `storage/users.json` file. Bills are not shared between users or saved to that file.

## 3. Use the bill form

Sign in, fill in the bill and product details, and choose a suggested remark or enter your own in **Remarks**. Remarks are included with each product in the table and Excel download. Use **Remove All / New Bill** to clear the current form. Reloading or closing the page also clears the current bill and any unit-weight edits.

## 4. Install the app on a laptop

Open `https://mercurytowerbilling.site.je` in current Chrome or Edge and select **Install App** on the sign-in or bill page. Confirm the browser prompt to add the app; it uses the included logo. If the prompt does not appear, use Edge's **Settings and more > Apps > Install this site as an app** or Chrome's **Install page as app** option. If neither browser offers installation, confirm HTTPS is active and that the latest `index.php`, `login.php`, `install.js`, and `manifest.json` were uploaded, then hard-refresh the page. This installs the website as an app; it is not a separate Windows `.exe` download.

Never send the Admin password or setup key in chat or commit them to source control. The local browser preview does not run PHP; login and account creation require PHP hosting.
