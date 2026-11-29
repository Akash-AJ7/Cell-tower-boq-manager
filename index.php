<?php
require_once __DIR__ . '/includes/bootstrap.php';
requireLogin();
header('Cache-Control: no-store, private');
?>
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#1f4e78" />
    <title>Cell Tower Component Catalog</title>
    <script src="install.js?v=2"></script>
    <link rel="manifest" href="manifest.json?v=2" />
    <link rel="icon" type="image/png" href="icons/tower-192.png" />
    <link rel="apple-touch-icon" href="icons/tower-192.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <main class="app-shell">
      <header class="topbar">
        <div class="brand">
          <img class="brand-app-icon" src="icons/tower-192.png" alt="" />
          <div>
            <p class="eyebrow">Infrastructure</p>
            <h1>Component Catalog</h1>
          </div>
        </div>
        <div class="account-menu">
          <span class="signed-in">Signed in: <?= htmlspecialchars($_SESSION['user']['username'], ENT_QUOTES, 'UTF-8') ?></span>
          <?php if ($_SESSION['user']['role'] === 'admin'): ?>
            <a class="account-link" href="admin.php">Manage users</a>
          <?php endif; ?>
          <form method="post" action="logout.php">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars(csrfToken(), ENT_QUOTES, 'UTF-8') ?>" />
            <button class="account-link sign-out" type="submit">Sign out</button>
          </form>
        </div>
        <button class="install-button" id="installAppButton" type="button">
          <img src="icons/tower-192.png" alt="" />
          Install App
        </button>
        <button class="export-button" id="exportButton" type="button">
          <span aria-hidden="true">↓</span>
          Download Excel
        </button>
      </header>

      <section class="catalog">
        <section class="entry-form bill-details" aria-labelledby="billDetailsTitle">
          <div class="form-heading">
            <div>
              <p class="section-label">Bill setup</p>
              <h2 id="billDetailsTitle">Bill of Materials (BOQ)</h2>
            </div>
          </div>
          <div class="form-fields">
            <div class="field">
              <label for="indusIdInput">Indus ID</label>
              <input id="indusIdInput" name="indusId" type="text" placeholder="Enter Indus ID" />
            </div>
            <div class="field">
              <label for="siteNameInput">Site Name</label>
              <input id="siteNameInput" name="siteName" type="text" placeholder="Enter site name" />
            </div>
            <div class="field">
              <label for="projectNameInput">Project Name</label>
              <select id="projectNameInput" name="projectName">
                <option value="" selected disabled>Project Name</option>
                <option value="ATR">ATR</option>
                <option value="THAR">THAR</option>
                <option value="Tower Strengthening">Tower Strengthening</option>
                <option value="Pole Strengthening">Pole Strengthening</option>
                <option value="Tower Maintenance">Tower Maintenance</option>
                <option value="Pole Maintenance">Pole Maintenance</option>
              </select>
            </div>
            <div class="field">
              <label for="tspNameInput">TSP Name</label>
              <select id="tspNameInput" name="tspName">
                <option value="" selected disabled>TSP Name</option>
                <option value="Suguna Tech">Suguna Tech</option>
                <option value="Principle ACS">Principle ACS</option>
              </select>
            </div>
            <div class="field">
              <label for="billDateInput">Date</label>
              <input id="billDateInput" name="date" type="date" />
            </div>
            <div class="field">
              <label for="preparedByInput">Prepared By</label>
              <select id="preparedByInput" name="preparedBy">
                <option value="" selected disabled>Prepared By</option>
                <option value="PRABAKARAN P">PRABAKARAN P</option>
                <option value="KALPANA A">KALPANA A</option>
                <option value="SELVARAJ S">SELVARAJ S</option>
                <option value="USHA SELVARAJ">USHA SELVARAJ</option>
              </select>
            </div>
          </div>
        </section>

        <form class="entry-form" id="entryForm">
          <div class="form-heading">
            <div>
              <p class="section-label">Add details</p>
              <h2>Component information</h2>
            </div>
            <button class="add-button" type="submit"><span aria-hidden="true">+</span> Add to list</button>
          </div>
          <div class="form-fields">
            <div class="field">
              <label for="categoryInput">Category / Main Title</label>
              <select id="categoryInput" name="category" required>
                <option value="" selected disabled>Choose a category</option>
                <option value="Angle">Angle</option>
                <option value="Flat_Plate_Pipe">Flat_Plate_Pipe</option>
                <option value="Gr_8.8">Gr_8.8</option>
                <option value="Gr_5.6">Gr_5.6</option>
                <option value="Others">Others</option>
              </select>
            </div>
            <div class="field">
              <label for="itemInput">Sub-Category / Item</label>
              <select id="itemInput" name="item" required disabled>
                <option value="" selected>Choose a category first</option>
              </select>
            </div>
            <div class="field">
              <label for="profileInput">Profile / Thickness (Auto-Filled)</label>
              <input id="profileInput" name="profile" type="text" placeholder="Choose an item first" readonly required />
            </div>
            <div class="field">
              <label id="lengthLabel" for="lengthInput">Length (mm) / Status</label>
              <input id="lengthInput" name="length" type="text" placeholder="Enter length or status" />
              <select id="lengthStatusInput" name="lengthStatus" hidden>
                <option value="">Choose a status</option>
                <option value="Required">Required</option>
                <option value="Not Required">Not Required</option>
              </select>
            </div>
            <div class="field">
              <label for="quantityInput">Quantity / Legs / Nos.</label>
              <input id="quantityInput" name="quantity" type="text" placeholder="e.g. 1, 3-legs, 5 No's" />
            </div>
            <div class="field">
              <label for="remarksInput">Remarks</label>
              <input id="remarksInput" name="remarks" type="text" list="remarksOptions" placeholder="Choose or enter a remark" />
              <datalist id="remarksOptions">
                <option value="Defective Members"></option>
                <option value="For Stud Bolt"></option>
                <option value="For U Bolt"></option>
                <option value="For V Bolt"></option>
                <option value="Lower Size Bolt"></option>
                <option value="Mismatch Holes"></option>
                <option value="Missing Members"></option>
                <option value="Rusted Bolt"></option>
                <option value="Rusted Members"></option>
                <option value="Rusted Stud Bolt"></option>
                <option value="Rusted U Bolt"></option>
                <option value="Safety Ring"></option>
                <option value="Short Length Bolt"></option>
                <option value='V&quot; Clamp Members'></option>
              </datalist>
            </div>
            <div class="field">
              <label for="unitWeightInput">Unit Galv. Wt. (kg/m or kg/no.)</label>
              <div class="weight-editor">
                <input id="unitWeightInput" name="unitWeight" type="number" step="any" placeholder="Auto-filled" readonly disabled />
                <button class="weight-action" id="editWeightButton" type="button" disabled>Edit</button>
                <button class="weight-action save-weight" id="saveWeightButton" type="button" hidden>Save</button>
              </div>
            </div>
            <div class="field">
              <label for="totalWeightInput">Total Galvanized Weight (kg)</label>
              <input id="totalWeightInput" type="text" placeholder="Calculated automatically" readonly />
            </div>
          </div>
        </form>

        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th>Sr. No.</th>
                <th>Category / Main Title</th>
                <th>Sub-Category / Item</th>
                <th>Profile / Thickness</th>
                <th>Length (mm) / Status</th>
                <th>Quantity / Legs / Nos.</th>
                <th>Unit Galv. Wt. (kg/m or kg/no.)</th>
                <th>Total Galvanized Weight (kg)</th>
                <th>Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="tableBody"></tbody>
          </table>
          <div class="empty-state" id="emptyState" hidden>
            No products yet. Enter bill details above, then add the first product.
          </div>
        </div>

        <div class="table-footer">
          <span id="resultCount">0 results</span>
          <div class="footer-actions">
            <button class="clear-button new-bill-button" id="clearButton" type="button">Remove All / New Bill</button>
            <span class="status">Bills are temporary. Download the Excel file to keep a copy.</span>
          </div>
        </div>
      </section>
    </main>

    <script src="script.js?v=18"></script>
  </body>
</html>
