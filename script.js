const headers = [
  "Sr. No.",
  "Main Title",
  "Items",
  "Profile / Thickness",
  "Length (mm)",
  "Quantity",
  "Total Galv. Weight (kgs)",
  "Remarks"
];

const referenceData = {
  Angle: {
    L45: { profile: "L45x45x5", length: 1000, weight: 3.519 },
    L50: { profile: "L50x50x06", length: 1000, weight: 4.6575 },
    L65: { profile: "L65x65x06", length: 1000, weight: 6.003 },
    L75: { profile: "L75x75x06", length: 1000, weight: 7.038 },
    L90: { profile: "L90x90x06", length: 1000, weight: 8.487 },
    L100: { profile: "L100x100x06", length: 1000, weight: 9.522 },
    L130: { profile: "L130x130x08", length: 1000, weight: 16.4565 },
    ST12: { profile: "12Ø Rod", length: 300, weight: 0.921 },
    ST12A: { profile: "12Ø Rod", length: 350, weight: 0.9211 },
    ST16: { profile: "16Ø Rod", length: 300, weight: 1.6353 },
    ST16A: { profile: "16Ø Rod", length: 350, weight: 1.6354 }
  },
  Flat_Plate_Pipe: {
    FL40: { profile: "FL40x06", length: 1000, weight: 1.9499 },
    FL50: { profile: "FL50x06", length: 1000, weight: 2.4374 },
    PL40: { profile: "PL40x06", length: 1000, weight: 1.9499 },
    PL50: { profile: "PL50x06", length: 1000, weight: 2.4374 },
    'UB12-2"': { profile: "12Ø Rod", length: 260, weight: 0.9212 },
    'UB12-2.5"': { profile: "12Ø Rod", length: 320, weight: 0.9213 },
    'UB12-3"': { profile: "12Ø Rod", length: 380, weight: 0.9211 },
    'UB12-4"': { profile: "12Ø Rod", length: 450, weight: 0.9211 },
    'UB16-3"': { profile: "16Ø Rod", length: 400, weight: 1.6353 },
    'UB16-4"': { profile: "16Ø Rod", length: 450, weight: 1.6353 },
    "V1-240": { profile: "16Ø Rod", length: 240, weight: 1.6353 },
    "V2-290": { profile: "16Ø Rod", length: 290, weight: 1.6353 }
  },
  "Gr_8.8": {
    "12x70": { profile: "M12 X 70 - 8.8 Gr", weight: 0.11285 },
    "12x80": { profile: "M12 X 80 - 8.8 Gr", weight: 0.1225 },
    "M12-HW": { profile: "4.6 Thk. heavy washers for M12", weight: 0.011 },
    "16x90": { profile: "M16 X 90 - 8.8 Gr", weight: 0.2977 },
    "16x100": { profile: "M16 X 100 - 8.8 Gr", weight: 0.31444 },
    "16x110": { profile: "M16 X 110 - 8.8 Gr", weight: 0.33125 },
    "M16-HW": { profile: "4.6 Thk. heavy washers for M16", weight: 0.02416 }
  },
  "Gr_5.6": {
    "12x40": { profile: "M12 X 40 - 5.6 Gr", weight: 0.06833 },
    "12x45": { profile: "M12 X 45 - 5.6 Gr", weight: 0.07342 },
    "12x50": { profile: "M12 X 50 - 5.6 Gr", weight: 0.0776 },
    "M12-SW": { profile: "2.5 Thk. Spring Washers for M12", weight: 0.00411 },
    "M12-PW": { profile: "2.5 Thk. Plain Washers for M12", weight: 0.0062 },
    "12 NUT": { profile: "M12 Hex Nut", weight: 0.01656 },
    "16x40": { profile: "M16 X 40 - 5.6 Gr", weight: 0.1365 },
    "16x45": { profile: "M16 X 45 - 5.6 Gr", weight: 0.145 },
    "16x50": { profile: "M16 X 50 - 5.6 Gr", weight: 0.15317 },
    "16x55": { profile: "M16 X 55 - 5.6 Gr", weight: 0.16147 },
    "16x60": { profile: "M16 X 60 - 5.6 Gr", weight: 0.16969 },
    "16x65": { profile: "M16 X 65 - 5.6 Gr", weight: 0.17699 },
    "16x70": { profile: "M16 X 70 - 5.6 Gr", weight: 0.1855 },
    "16x75": { profile: "M16 X 75 - 5.6 Gr", weight: 0.19375 },
    "16x80": { profile: "M16 X 80 - 5.6 Gr", weight: 0.20184 },
    "M16-SW": { profile: "3.5 Thk. Spring Washers for M16", weight: 0.0093 },
    "M16-PW": { profile: "3.5 Thk. Plain Washers for M16", weight: 0.0113 },
    "16 NUT": { profile: "M16 Hex Nut", weight: 0.0383 },
    "20x85": { profile: "M20 X 85 - 5.6 Gr", weight: 0.3589 },
    "M20-PW": { profile: "3.5 thk. Plain washer for M20 dia bolt - 5.6 Gr", weight: 0.0175 },
    "24x90": { profile: "M24 X 90 - 5.6 Gr", weight: 0.5683 },
    "M24-PW": { profile: "4.0 thk. Plain washer for M24 dia bolt - 5.6 Gr", weight: 0.0321 },
    "27x100": { profile: "M27 X 100 - 5.6 Gr", weight: 0.8091 },
    "M27-PW": { profile: "5.0 thk. Plain washer for M27 dia bolt - 5.6 Gr", weight: 0.0414 },
    "30x110": { profile: "M30 X 110 - 5.6 Gr", weight: 1.0705 },
    "M30-PW": { profile: "5.0 thk. Plain washer for M30 dia bolt - 5.6 Gr", weight: 0.0526 }
  },
  Others: {
    Welding: { profile: "Welding of Lock Nuts", weight: 0 },
    Grouting: { profile: "Grouting of Base Plate", weight: 0 },
    "Zinc Spray": { profile: "Zinc Spray Can for Cold Galvanising", weight: 0 }
  }
};

const form = document.getElementById("entryForm");
const categoryInput = document.getElementById("categoryInput");
const itemInput = document.getElementById("itemInput");
const profileInput = document.getElementById("profileInput");
const lengthInput = document.getElementById("lengthInput");
const lengthLabel = document.getElementById("lengthLabel");
const lengthStatusInput = document.getElementById("lengthStatusInput");
const quantityInput = document.getElementById("quantityInput");
const remarksInput = document.getElementById("remarksInput");
const unitWeightInput = document.getElementById("unitWeightInput");
const totalWeightInput = document.getElementById("totalWeightInput");
const editWeightButton = document.getElementById("editWeightButton");
const saveWeightButton = document.getElementById("saveWeightButton");
const tableBody = document.getElementById("tableBody");
const emptyState = document.getElementById("emptyState");
const resultCount = document.getElementById("resultCount");
const exportButton = document.getElementById("exportButton");
const clearButton = document.getElementById("clearButton");
const metadataInputs = [
  document.getElementById("indusIdInput"),
  document.getElementById("projectNameInput"),
  document.getElementById("siteNameInput"),
  document.getElementById("tspNameInput"),
  document.getElementById("billDateInput"),
  document.getElementById("preparedByInput")
];

let rows = [];
let weightOverrides = {};

function localDate() {
  const date = new Date();
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 10);
}

function selectedLengthValue() {
  return categoryInput.value === "Others" ? lengthStatusInput.value : lengthInput.value;
}

function updateLengthControl(clearValues = false) {
  const isOtherCategory = categoryInput.value === "Others";
  lengthInput.hidden = isOtherCategory;
  lengthStatusInput.hidden = !isOtherCategory;
  lengthStatusInput.required = isOtherCategory;
  lengthLabel.htmlFor = isOtherCategory ? "lengthStatusInput" : "lengthInput";
  if (clearValues) {
    lengthInput.value = "";
    lengthStatusInput.value = "";
  }
}

updateLengthControl(true);

document.getElementById("billDateInput").value = localDate();

function referenceFor(category, item) {
  return referenceData[category]?.[item] || null;
}

function weightKey(category, item) {
  return `${category}:${item}`;
}

function unitWeightFor(category, item) {
  const reference = referenceFor(category, item);
  return weightOverrides[weightKey(category, item)] ?? String(reference?.weight ?? 0);
}

function setOptions(select, values, placeholder) {
  select.replaceChildren(new Option(placeholder, ""));
  values.forEach((value) => select.add(new Option(value, value)));
  select.disabled = values.length === 0;
  select.value = "";
}

function resetDependentOptions() {
  setOptions(itemInput, [], "Choose a category first");
  updateLengthControl(true);
  resetItemDetails();
}

function resetItemDetails() {
  profileInput.value = "";
  unitWeightInput.value = "";
  unitWeightInput.readOnly = true;
  unitWeightInput.disabled = true;
  editWeightButton.disabled = true;
  editWeightButton.hidden = false;
  saveWeightButton.hidden = true;
  updateTotal();
}

function updateSelectedItem() {
  const reference = referenceFor(categoryInput.value, itemInput.value);
  profileInput.value = reference?.profile || "";
  lengthInput.value = reference?.length === undefined ? "" : String(reference.length);
  unitWeightInput.value = reference ? unitWeightFor(categoryInput.value, itemInput.value) : "";
  unitWeightInput.readOnly = true;
  unitWeightInput.disabled = !reference;
  editWeightButton.disabled = !reference;
  editWeightButton.hidden = false;
  saveWeightButton.hidden = true;
  updateTotal();
}

categoryInput.addEventListener("change", () => {
  updateLengthControl(true);
  setOptions(itemInput, Object.keys(referenceData[categoryInput.value] || {}), "Choose an item");
  resetItemDetails();
});

itemInput.addEventListener("change", updateSelectedItem);

function numericValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function totalWeight(row) {
  if (!row.item || row.category === "Others") return 0;
  const quantity = numericValue(row.quantity);
  const unitWeight = numericValue(unitWeightFor(row.category, row.item));
  const weight = row.category === "Angle" || row.category === "Flat_Plate_Pipe"
    ? (numericValue(row.length) / 1000) * quantity * unitWeight
    : quantity * unitWeight;
  return Math.round((weight + Number.EPSILON) * 100) / 100;
}

function updateTotal() {
  if (!itemInput.value) {
    totalWeightInput.value = "";
    return;
  }
  totalWeightInput.value = totalWeight({
    category: categoryInput.value,
    item: itemInput.value,
    length: selectedLengthValue(),
    quantity: quantityInput.value
  }).toFixed(2);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderTable() {
  tableBody.innerHTML = rows.map((row, rowIndex) => {
    const reference = referenceFor(row.category, row.item);
    const profile = reference?.profile || row.profile || "";
    const unitWeight = unitWeightFor(row.category, row.item);
    const total = totalWeight(row);
    const lengthControl = row.category === "Others"
      ? `<select aria-label="Status, row ${rowIndex + 1}" data-row="${rowIndex}" data-field="length"><option value="" ${row.length === "" ? "selected" : ""}>Choose a status</option><option value="Required" ${row.length === "Required" ? "selected" : ""}>Required</option><option value="Not Required" ${row.length === "Not Required" ? "selected" : ""}>Not Required</option></select>`
      : `<input aria-label="Length (mm), row ${rowIndex + 1}" data-row="${rowIndex}" data-field="length" value="${escapeHtml(row.length)}">`;
    return `<tr>
      <td>${rowIndex + 1}</td>
      <td>${escapeHtml(row.category)}</td>
      <td>${escapeHtml(row.item)}</td>
      <td>${escapeHtml(profile)}</td>
      <td>${lengthControl}</td>
      <td><input aria-label="Quantity / Legs / Nos., row ${rowIndex + 1}" data-row="${rowIndex}" data-field="quantity" value="${escapeHtml(row.quantity)}"></td>
      <td>${escapeHtml(unitWeight)}</td>
      <td>${total.toFixed(2)}</td>
      <td><input aria-label="Remarks, row ${rowIndex + 1}" data-row="${rowIndex}" data-field="remarks" value="${escapeHtml(row.remarks)}"></td>
      <td><button class="row-delete" type="button" data-delete="${rowIndex}" aria-label="Remove row ${rowIndex + 1}">Remove</button></td>
    </tr>`;
  }).join("");

  tableBody.hidden = rows.length === 0;
  emptyState.hidden = rows.length !== 0;
  resultCount.textContent = `${rows.length} ${rows.length === 1 ? "row" : "rows"}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const reference = referenceFor(categoryInput.value, itemInput.value);
  if (!reference) return;
  rows.push({
    category: categoryInput.value,
    item: itemInput.value,
    profile: reference.profile,
    length: selectedLengthValue().trim(),
    quantity: quantityInput.value.trim(),
    remarks: remarksInput.value.trim()
  });
  renderTable();
  form.reset();
  resetDependentOptions();
  document.getElementById("itemInput").focus();
});

for (const input of [lengthInput, quantityInput, unitWeightInput]) {
  input.addEventListener("input", updateTotal);
}
lengthStatusInput.addEventListener("change", updateTotal);

editWeightButton.addEventListener("click", () => {
  unitWeightInput.readOnly = false;
  editWeightButton.hidden = true;
  saveWeightButton.hidden = false;
  unitWeightInput.focus();
});

saveWeightButton.addEventListener("click", () => {
  const weight = Number(unitWeightInput.value);
  if (!Number.isFinite(weight) || weight < 0) {
    window.alert("Enter a valid unit weight (zero or greater).");
    unitWeightInput.focus();
    return;
  }
  weightOverrides[weightKey(categoryInput.value, itemInput.value)] = String(weight);
  unitWeightInput.value = String(weight);
  unitWeightInput.readOnly = true;
  editWeightButton.hidden = false;
  saveWeightButton.hidden = true;
  updateTotal();
  renderTable();
});

tableBody.addEventListener("change", (event) => {
  const input = event.target.closest("input[data-row], select[data-row]");
  if (!input) return;
  const row = rows[Number(input.dataset.row)];
  row[input.dataset.field] = input.value;
  renderTable();
});

tableBody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-delete]");
  if (!button) return;
  rows.splice(Number(button.dataset.delete), 1);
  renderTable();
});

clearButton.addEventListener("click", () => {
  const hasBillDetails = metadataInputs.some((input) =>
    input.name !== "date" && input.value.trim() !== ""
  );
  if (rows.length === 0 && !hasBillDetails) return;
  if (!window.confirm("Remove all products and bill details and start a new bill? Unit-weight edits will remain until you close this page.")) return;
  rows = [];
  metadataInputs.forEach((input) => {
    input.value = input.name === "date" ? localDate() : "";
  });
  renderTable();
});

function xmlEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function excelCell(value, style = "Cell") {
  const text = String(value ?? "");
  const numeric = text.trim();
  if (numeric !== "" && /^-?(?:\d+\.?\d*|\.\d+)$/.test(numeric)) {
    return `<Cell ss:StyleID="${style}"><Data ss:Type="Number">${numeric}</Data></Cell>`;
  }
  return `<Cell ss:StyleID="${style}"><Data ss:Type="String">${xmlEscape(text)}</Data></Cell>`;
}

function excelWeightCell(row, worksheetRow) {
  const unitWeight = numericValue(unitWeightFor(row.category, row.item));
  const formula = row.category === "Others"
    ? "=0"
    : row.category === "Angle" || row.category === "Flat_Plate_Pipe"
      ? `=ROUND((E${worksheetRow}/1000)*F${worksheetRow}*${unitWeight},2)`
      : `=ROUND(F${worksheetRow}*${unitWeight},2)`;
  return `<Cell ss:StyleID="TotalWeight" ss:Formula="${xmlEscape(formula)}"><Data ss:Type="Number">${totalWeight(row).toFixed(2)}</Data></Cell>`;
}

function sumWeight(category) {
  return rows
    .filter((row) => !category || row.category === category)
    .reduce((sum, row) => sum + totalWeight(row), 0);
}

function formatWeight(value, decimals = 2) {
  return value.toFixed(decimals);
}

function summaryText(item, field) {
  const values = rows
    .filter((row) => row.category === "Others" && row.item === item)
    .map((row) => row[field].trim())
    .filter(Boolean);
  return [...new Set(values)].join(", ") || "-";
}

function metadataRow(leftLabel, leftValue, rightLabel, rightValue, isLastRow = false) {
  const leftLabelStyle = isLastRow ? "MetaLabelBottomLeft" : "MetaLabelOuter";
  const valueStyle = isLastRow ? "MetaValueBottom" : "MetaValue";
  const spacerStyle = isLastRow ? "MetaSpacerBottom" : "MetaSpacer";
  const rightLabelStyle = isLastRow ? "MetaLabelBottom" : "MetaLabel";
  const rightEdgeStyle = isLastRow ? "OverallRightBottom" : "OverallRight";
  return `<Row><Cell/><Cell/>${excelCell(leftLabel, leftLabelStyle)}${excelCell(leftValue, valueStyle)}<Cell ss:StyleID="${spacerStyle}"/>${excelCell(rightLabel, rightLabelStyle)}${excelCell(rightValue, valueStyle)}<Cell ss:StyleID="${rightEdgeStyle}"/></Row>`;
}

function summaryRow(description, value, style = "Summary") {
  const isNumber = /^-?(?:\d+\.?\d*|\.\d+)$/.test(String(value));
  const descriptionStyle = style === "Subtotal" || style === "GrandTotal"
    ? style
    : style === "Status" ? "SummaryEmphasis" : "SummaryDescription";
  const valueStyle = style === "GrandTotal"
    ? isNumber ? "GrandTotalNumber" : "GrandTotal"
    : style === "Subtotal"
      ? "SubtotalNumber"
      : style === "Status"
        ? isNumber ? "SummaryEmphasisNumber" : "SummaryEmphasisValue"
        : isNumber ? "SummaryNumber" : "SummaryValue";
  return `<Row ss:Height="17"><Cell/><Cell/><Cell/>${excelCell(description, descriptionStyle).replace("<Cell ", '<Cell ss:MergeAcross="3" ')}${excelCell(value, valueStyle)}</Row>`;
}

function makeSpreadsheetXml() {
  const billDetails = Object.fromEntries(metadataInputs.map((input) => [input.name, input.value]));
  const dataRows = rows.map((row, index) => {
    const reference = referenceFor(row.category, row.item);
    const cells = [
      excelCell(index + 1, "Number"),
      excelCell(row.category, "LeftCell"),
      excelCell(row.item, "LeftOuterCell"),
      excelCell(reference?.profile || row.profile || "", "LeftCell"),
      excelCell(row.length, "LeftCell"),
      excelCell(row.quantity, "CenterCell"),
      excelWeightCell(row, index + 7),
    ];
    cells.push(excelCell(row.remarks, "RightOuterCell"));
    return `<Row>${cells.join("")}</Row>`;
  }).join("");

  const grandTotalWeight = sumWeight();
  const strengtheningWeight = sumWeight("Angle") + sumWeight("Flat_Plate_Pipe");
  const fastenerWeight = sumWeight("Gr_8.8") + sumWeight("Gr_5.6");
  const totalRow = `<Row ss:Height="17"><Cell/><Cell/><Cell ss:MergeAcross="3" ss:StyleID="TotalLabel"><Data ss:Type="String">TOTAL WEIGHT (Kgs)</Data></Cell><Cell ss:StyleID="TotalNumber"><Data ss:Type="Number">${formatWeight(grandTotalWeight, 2)}</Data></Cell><Cell ss:StyleID="OverallRightBottom"/></Row>`;
  const summaryHeader = `<Row ss:Height="17"><Cell/><Cell/><Cell/><Cell ss:MergeAcross="4" ss:StyleID="SummaryTitle"><Data ss:Type="String">MAIN CATEGORY-WISE SUMMARY (SUB-TOTALS &amp; GRAND TOTAL)</Data></Cell></Row>
    <Row ss:Height="17"><Cell/><Cell/><Cell/>${excelCell("Description", "SummaryColumnHeader").replace("<Cell ", '<Cell ss:MergeAcross="3" ')}${excelCell("Total Weight / Status", "SummaryWeightHeader")}</Row>`;
  const summaryRows = [
    ["Total Angle Weight (Kgs)", formatWeight(sumWeight("Angle"))],
    ["Total Flat/Plate/Pipe Weight (Kgs)", formatWeight(sumWeight("Flat_Plate_Pipe"))],
    ["Total Strengthening Weight (Kgs)", formatWeight(strengtheningWeight), "Subtotal"],
    ["Total 8.8 Gr. Bolt Weight (Kgs)", formatWeight(sumWeight("Gr_8.8"))],
    ["Total 5.6 Gr. Bolt Weight (Kgs)", formatWeight(sumWeight("Gr_5.6"))],
    ["Total Fasteners Weight (Kgs)", formatWeight(fastenerWeight), "Subtotal"],
    ["Welding of Lock Nuts", summaryText("Welding", "length")],
    ["Welding Required No of Leg", summaryText("Welding", "quantity"), "Status"],
    ["Grouting of Base Plate", summaryText("Grouting", "length")],
    ["Grouting Required No of Leg", summaryText("Grouting", "quantity"), "Status"],
    ["Zinc Spray Status", summaryText("Zinc Spray", "length")],
    ["Zinc Spray Can for Cold Galvanising (Nos.)", summaryText("Zinc Spray", "quantity"), "Status"]
  ].map(([description, value, style]) =>
    summaryRow(description, value, style || "Summary")
  ).join("");
  const grandTotalRow = summaryRow("GRAND TOTAL (ALL CATEGORIES)", formatWeight(grandTotalWeight), "GrandTotal");

  const metadata = [
    `<Row><Cell ss:MergeAcross="7" ss:StyleID="Title"><Data ss:Type="String">BILL OF MATERIALS (BOQ)</Data></Cell></Row>`,
    metadataRow("Indus ID:", billDetails.indusId || "", "Site Name:", billDetails.siteName || ""),
    metadataRow("Project Name:", billDetails.projectName || "", "TSP Name:", billDetails.tspName || ""),
    metadataRow("Date:", billDetails.date || "", "Prepared By:", billDetails.preparedBy || "", true),
    `<Row/>`,
    `<Row ss:Height="32">${headers.map((value, index) => excelCell(value, index === 2 ? "TableHeaderFirst" : index === 7 ? "TableHeaderLast" : "TableHeader")).join("")}</Row>`
  ].join("");

  return `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Alignment ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="10"/></Style>
  <Style ss:ID="Title"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Font ss:FontName="Calibri" ss:Size="14" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#1F4E78" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="MetaLabel"><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C5C5C5"/></Borders></Style>
  <Style ss:ID="MetaLabelOuter"><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C5C5C5"/></Borders></Style>
  <Style ss:ID="MetaLabelBottomLeft"><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="MetaLabelBottom"><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="MetaValue"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C5C5C5"/></Borders></Style>
  <Style ss:ID="MetaValueBottom"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="MetaSpacer"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#C5C5C5"/></Borders></Style>
  <Style ss:ID="MetaSpacerBottom"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="OverallRight"><Borders><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="OverallRightBottom"><Borders><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="TableHeader"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#315A9A" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/></Borders></Style>
  <Style ss:ID="TableHeaderFirst"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#315A9A" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/></Borders></Style>
  <Style ss:ID="TableHeaderLast"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#315A9A" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryTitle"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#2F5597" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryColumnHeader"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#2F5597" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/></Borders></Style>
  <Style ss:ID="SummaryWeightHeader"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#2F5597" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#B7B7B7"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryDescription"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Color="#000000"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="SummaryValue"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Color="#000000"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryNumber"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Color="#000000"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryEmphasis"><Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#1F4E78"/><Interior ss:Color="#EDF2F8" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="SummaryEmphasisValue"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Color="#000000"/><Interior ss:Color="#EDF2F8" ss:Pattern="Solid"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SummaryEmphasisNumber"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:FontName="Calibri" ss:Size="10" ss:Color="#000000"/><Interior ss:Color="#EDF2F8" ss:Pattern="Solid"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="Cell"><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="LeftCell"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="LeftOuterCell"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="RightOuterCell"><Alignment ss:Horizontal="Left" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="CenterCell"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="Number"><Alignment ss:Horizontal="Right"/><NumberFormat ss:Format="0.###"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="TotalWeight"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="TotalLabel"><Alignment ss:Horizontal="Right"/><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#315A9A"/><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="TotalNumber"><Alignment ss:Horizontal="Center" ss:Vertical="Center"/><Font ss:Bold="1" ss:Color="#1F3B64"/><Interior ss:Color="#D9E2F3" ss:Pattern="Solid"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#315A9A"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="SubtotalNumber"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#1F4E78"/><Interior ss:Color="#EDF2F8" ss:Pattern="Solid"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
  <Style ss:ID="Subtotal"><Alignment ss:Horizontal="Right" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#1F4E78"/><Interior ss:Color="#EDF2F8" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="GrandTotal"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#1F4E78" ss:Pattern="Solid"/><Borders><Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D0D0D0"/></Borders></Style>
  <Style ss:ID="GrandTotalNumber"><Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#1F4E78" ss:Pattern="Solid"/><NumberFormat ss:Format="0.00"/><Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/><Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#000000"/></Borders></Style>
 </Styles>
 <Worksheet ss:Name="Bill of Materials">
  <Table>
   <Column ss:Hidden="1"/><Column ss:Hidden="1"/><Column ss:Width="90"/><Column ss:Width="250"/><Column ss:Width="115"/><Column ss:Width="110"/><Column ss:Width="155"/><Column ss:Width="200"/>
   ${metadata}${dataRows}${totalRow}<Row/>
   ${summaryHeader}${summaryRows}${grandTotalRow}
  </Table>
 </Worksheet>
</Workbook>`;
}

const spreadsheetMlNamespace = "urn:schemas-microsoft-com:office:spreadsheet";
const xlsxMainNamespace = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";

function spreadsheetMlAttribute(element, name) {
  return element.getAttributeNS(spreadsheetMlNamespace, name);
}

function xmlColor(value) {
  const color = String(value || "").replace("#", "").toUpperCase();
  if (color.length === 6) return `FF${color}`;
  if (color.length === 8) return color;
  return "";
}

function xlsxColumnName(index) {
  let name = "";
  while (index > 0) {
    const remainder = (index - 1) % 26;
    name = String.fromCharCode(65 + remainder) + name;
    index = Math.floor((index - 1) / 26);
  }
  return name;
}

function spreadsheetMlStylesToXlsx(workbookDocument) {
  const styleNodes = [...workbookDocument.getElementsByTagNameNS(spreadsheetMlNamespace, "Style")];
  const styleIndexes = new Map();
  const fonts = [
    '<font><sz val="10"/><name val="Calibri"/></font>'
  ];
  const fills = [
    '<fill><patternFill patternType="none"/></fill>',
    '<fill><patternFill patternType="gray125"/></fill>'
  ];
  const borders = [
    "<border><left/><right/><top/><bottom/><diagonal/></border>"
  ];
  const numberFormats = [];
  const numberFormatIds = new Map();
  const cellFormats = [];

  styleNodes.forEach((style, index) => {
    const styleId = spreadsheetMlAttribute(style, "ID");
    if (styleIndexes.has(styleId)) {
      throw new Error(`Duplicate spreadsheet style: ${styleId}`);
    }
    styleIndexes.set(styleId, index);

    const fontNode = style.getElementsByTagNameNS(spreadsheetMlNamespace, "Font")[0];
    let fontId = 0;
    if (fontNode) {
      const fontParts = [];
      const fontName = spreadsheetMlAttribute(fontNode, "FontName");
      const fontSize = spreadsheetMlAttribute(fontNode, "Size");
      const fontColor = xmlColor(spreadsheetMlAttribute(fontNode, "Color"));
      if (spreadsheetMlAttribute(fontNode, "Bold") === "1") fontParts.push("<b/>");
      if (spreadsheetMlAttribute(fontNode, "Italic") === "1") fontParts.push("<i/>");
      if (fontColor) fontParts.push(`<color rgb="${fontColor}"/>`);
      if (fontSize) fontParts.push(`<sz val="${xmlEscape(fontSize)}"/>`);
      if (fontName) fontParts.push(`<name val="${xmlEscape(fontName)}"/>`);
      fonts.push(`<font>${fontParts.join("")}</font>`);
      fontId = fonts.length - 1;
    }

    const interiorNode = style.getElementsByTagNameNS(spreadsheetMlNamespace, "Interior")[0];
    let fillId = 0;
    if (interiorNode) {
      const fillColor = xmlColor(spreadsheetMlAttribute(interiorNode, "Color"));
      if (fillColor) {
        fills.push(`<fill><patternFill patternType="solid"><fgColor rgb="${fillColor}"/><bgColor indexed="64"/></patternFill></fill>`);
        fillId = fills.length - 1;
      }
    }

    const borderNodes = [...style.getElementsByTagNameNS(spreadsheetMlNamespace, "Border")];
    const borderEdges = { Left: "", Right: "", Top: "", Bottom: "" };
    borderNodes.forEach((border) => {
      const position = spreadsheetMlAttribute(border, "Position");
      if (!(position in borderEdges)) return;
      const weight = Number(spreadsheetMlAttribute(border, "Weight")) || 1;
      const lineStyle = spreadsheetMlAttribute(border, "LineStyle");
      const edgeStyle = lineStyle === "Continuous" ? (weight > 1 ? "medium" : "thin") : "";
      const color = xmlColor(spreadsheetMlAttribute(border, "Color"));
      borderEdges[position] = edgeStyle
        ? `<${position.toLowerCase()} style="${edgeStyle}">${color ? `<color rgb="${color}"/>` : ""}</${position.toLowerCase()}>`
        : `<${position.toLowerCase()}/>`;
    });
    const hasBorder = borderNodes.length > 0;
    let borderId = 0;
    if (hasBorder) {
      borders.push(`<border>${borderEdges.Left || "<left/>"}${borderEdges.Right || "<right/>"}${borderEdges.Top || "<top/>"}${borderEdges.Bottom || "<bottom/>"}<diagonal/></border>`);
      borderId = borders.length - 1;
    }

    const numberFormatNode = style.getElementsByTagNameNS(spreadsheetMlNamespace, "NumberFormat")[0];
    let numberFormatId = 0;
    if (numberFormatNode) {
      const formatCode = spreadsheetMlAttribute(numberFormatNode, "Format");
      if (!numberFormatIds.has(formatCode)) {
        const newId = 164 + numberFormats.length;
        numberFormatIds.set(formatCode, newId);
        numberFormats.push(`<numFmt numFmtId="${newId}" formatCode="${xmlEscape(formatCode)}"/>`);
      }
      numberFormatId = numberFormatIds.get(formatCode);
    }

    const alignmentNode = style.getElementsByTagNameNS(spreadsheetMlNamespace, "Alignment")[0];
    let alignmentXml = "";
    if (alignmentNode) {
      const horizontalValue = spreadsheetMlAttribute(alignmentNode, "Horizontal");
      const verticalValue = spreadsheetMlAttribute(alignmentNode, "Vertical");
      const alignmentAttributes = [];
      if (horizontalValue) alignmentAttributes.push(`horizontal="${xmlEscape(horizontalValue.toLowerCase())}"`);
      if (verticalValue) alignmentAttributes.push(`vertical="${xmlEscape(verticalValue.toLowerCase())}"`);
      if (spreadsheetMlAttribute(alignmentNode, "WrapText") === "1") alignmentAttributes.push('wrapText="1"');
      if (alignmentAttributes.length) alignmentXml = `<alignment ${alignmentAttributes.join(" ")}/>`;
    }

    const applyFlags = [
      numberFormatId ? 'applyNumberFormat="1"' : "",
      fontNode ? 'applyFont="1"' : "",
      interiorNode ? 'applyFill="1"' : "",
      hasBorder ? 'applyBorder="1"' : "",
      alignmentXml ? 'applyAlignment="1"' : ""
    ].filter(Boolean).join(" ");
    cellFormats.push(`<xf numFmtId="${numberFormatId}" fontId="${fontId}" fillId="${fillId}" borderId="${borderId}" xfId="0"${applyFlags ? ` ${applyFlags}` : ""}>${alignmentXml}</xf>`);
  });

  const numFmtsXml = numberFormats.length ? `<numFmts count="${numberFormats.length}">${numberFormats.join("")}</numFmts>` : "";
  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="${xlsxMainNamespace}">${numFmtsXml}<fonts count="${fonts.length}">${fonts.join("")}</fonts><fills count="${fills.length}">${fills.join("")}</fills><borders count="${borders.length}">${borders.join("")}</borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${cellFormats.length}">${cellFormats.join("")}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  return { stylesXml, styleIndexes };
}

function spreadsheetMlWorksheetToXlsx(workbookDocument, styleIndexes) {
  const worksheetNode = workbookDocument.getElementsByTagNameNS(spreadsheetMlNamespace, "Worksheet")[0];
  const tableNode = worksheetNode?.getElementsByTagNameNS(spreadsheetMlNamespace, "Table")[0];
  if (!tableNode) throw new Error("The workbook has no worksheet table.");

  let columnIndex = 1;
  let maxColumn = 0;
  let maxRow = 0;
  const columnXml = [];
  [...tableNode.children].filter((node) => node.localName === "Column").forEach((column) => {
    const span = Number(spreadsheetMlAttribute(column, "Span")) || 0;
    const endColumn = columnIndex + span;
    const hidden = spreadsheetMlAttribute(column, "Hidden") === "1";
    const widthValue = Number(spreadsheetMlAttribute(column, "Width"));
    const width = Number.isFinite(widthValue) && widthValue > 0 ? ` width="${(widthValue / 7).toFixed(2)}" customWidth="1"` : "";
    columnXml.push(`<col min="${columnIndex}" max="${endColumn}"${width}${hidden ? ' hidden="1"' : ""}/>`);
    columnIndex = endColumn + 1;
    maxColumn = Math.max(maxColumn, endColumn);
  });

  const rowXml = [];
  const mergeRanges = [];
  let rowIndex = 0;
  [...tableNode.children].filter((node) => node.localName === "Row").forEach((row) => {
    const explicitRowIndex = Number(spreadsheetMlAttribute(row, "Index"));
    rowIndex = explicitRowIndex > 0 ? explicitRowIndex : rowIndex + 1;
    maxRow = Math.max(maxRow, rowIndex);
    let nextColumn = 1;
    const cellXml = [];
    [...row.children].filter((node) => node.localName === "Cell").forEach((cell) => {
      const explicitColumnIndex = Number(spreadsheetMlAttribute(cell, "Index"));
      if (explicitColumnIndex > 0) nextColumn = explicitColumnIndex;
      const currentColumn = nextColumn;
      const reference = `${xlsxColumnName(currentColumn)}${rowIndex}`;
      const styleId = spreadsheetMlAttribute(cell, "StyleID");
      const styleIndex = styleIndexes.get(styleId);
      const styleAttribute = styleIndex === undefined ? "" : ` s="${styleIndex}"`;
      const dataNode = [...cell.children].find((node) => node.localName === "Data");
      const formula = (spreadsheetMlAttribute(cell, "Formula") || "").replace(/^=/, "");
      let contents = "";
      if (dataNode) {
        if (spreadsheetMlAttribute(dataNode, "Type") === "Number") {
          const value = dataNode.textContent.trim();
          contents = `${formula ? `<f>${xmlEscape(formula)}</f>` : ""}<v>${xmlEscape(value)}</v>`;
        } else {
          contents = `<is><t xml:space="preserve">${xmlEscape(dataNode.textContent)}</t></is>`;
        }
      }
      const typeAttribute = dataNode && spreadsheetMlAttribute(dataNode, "Type") !== "Number" ? ' t="inlineStr"' : "";
      cellXml.push(`<c r="${reference}"${styleAttribute}${typeAttribute}>${contents}</c>`);

      const mergeAcross = Number(spreadsheetMlAttribute(cell, "MergeAcross")) || 0;
      const mergeDown = Number(spreadsheetMlAttribute(cell, "MergeDown")) || 0;
      if (mergeAcross || mergeDown) {
        const endColumn = currentColumn + mergeAcross;
        const endRow = rowIndex + mergeDown;
        mergeRanges.push(`${reference}:${xlsxColumnName(endColumn)}${endRow}`);
      }
      nextColumn = currentColumn + mergeAcross + 1;
      maxColumn = Math.max(maxColumn, currentColumn + mergeAcross);
    });

    const heightValue = spreadsheetMlAttribute(row, "Height");
    const height = heightValue ? ` ht="${xmlEscape(heightValue)}" customHeight="1"` : "";
    const hidden = spreadsheetMlAttribute(row, "Hidden") === "1" ? ' hidden="1"' : "";
    rowXml.push(`<row r="${rowIndex}"${height}${hidden}>${cellXml.join("")}</row>`);
  });

  const finalColumn = xlsxColumnName(Math.max(1, maxColumn));
  const dimension = `A1:${finalColumn}${Math.max(1, maxRow)}`;
  const mergesXml = mergeRanges.length
    ? `<mergeCells count="${mergeRanges.length}">${mergeRanges.map((range) => `<mergeCell ref="${range}"/>`).join("")}</mergeCells>`
    : "";
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="${xlsxMainNamespace}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><dimension ref="${dimension}"/><sheetViews><sheetView workbookViewId="0"/></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>${columnXml.join("")}</cols><sheetData>${rowXml.join("")}</sheetData>${mergesXml}<pageMargins left="0.7" right="0.7" top="0.75" bottom="0.75" header="0.3" footer="0.3"/></worksheet>`;
}

function crc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = (crc >>> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function zipStoredFiles(files) {
  const encoder = new TextEncoder();
  const localRecords = [];
  const centralRecords = [];
  let localOffset = 0;
  let centralSize = 0;

  files.forEach(({ name, content }) => {
    const nameBytes = encoder.encode(name);
    const dataBytes = encoder.encode(content);
    const checksum = crc32(dataBytes);
    const localRecord = new Uint8Array(30 + nameBytes.length + dataBytes.length);
    const localView = new DataView(localRecord.buffer);
    localView.setUint32(0, 0x04034B50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 33, true);
    localView.setUint32(14, checksum, true);
    localView.setUint32(18, dataBytes.length, true);
    localView.setUint32(22, dataBytes.length, true);
    localView.setUint16(26, nameBytes.length, true);
    localView.setUint16(28, 0, true);
    localRecord.set(nameBytes, 30);
    localRecord.set(dataBytes, 30 + nameBytes.length);
    localRecords.push(localRecord);

    const centralRecord = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralRecord.buffer);
    centralView.setUint32(0, 0x02014B50, true);
    centralView.setUint16(4, 20, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 33, true);
    centralView.setUint32(16, checksum, true);
    centralView.setUint32(20, dataBytes.length, true);
    centralView.setUint32(24, dataBytes.length, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, localOffset, true);
    centralRecord.set(nameBytes, 46);
    centralRecords.push(centralRecord);
    localOffset += localRecord.length;
    centralSize += centralRecord.length;
  });

  const endRecord = new Uint8Array(22);
  const endView = new DataView(endRecord.buffer);
  endView.setUint32(0, 0x06054B50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, files.length, true);
  endView.setUint16(10, files.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, localOffset, true);
  endView.setUint16(20, 0, true);

  const archive = new Uint8Array(localOffset + centralSize + endRecord.length);
  let offset = 0;
  [...localRecords, ...centralRecords, endRecord].forEach((record) => {
    archive.set(record, offset);
    offset += record.length;
  });
  return archive;
}

function makeXlsxBlob(spreadsheetXml) {
  const workbookDocument = new DOMParser().parseFromString(spreadsheetXml, "application/xml");
  if (workbookDocument.getElementsByTagName("parsererror").length) {
    throw new Error("Could not parse the generated workbook data.");
  }

  const { stylesXml, styleIndexes } = spreadsheetMlStylesToXlsx(workbookDocument);
  const worksheetXml = spreadsheetMlWorksheetToXlsx(workbookDocument, styleIndexes);
  const relationshipsNamespace = "http://schemas.openxmlformats.org/package/2006/relationships";
  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`;
  const packageRelationshipsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${relationshipsNamespace}"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`;
  const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="${xlsxMainNamespace}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><bookViews><workbookView/></bookViews><sheets><sheet name="Bill of Materials" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`;
  const workbookRelationshipsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="${relationshipsNamespace}"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;
  const files = [
    { name: "[Content_Types].xml", content: contentTypesXml },
    { name: "_rels/.rels", content: packageRelationshipsXml },
    { name: "xl/workbook.xml", content: workbookXml },
    { name: "xl/_rels/workbook.xml.rels", content: workbookRelationshipsXml },
    { name: "xl/worksheets/sheet1.xml", content: worksheetXml },
    { name: "xl/styles.xml", content: stylesXml }
  ];
  return new Blob([zipStoredFiles(files)], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
}

exportButton.addEventListener("click", () => {
  if (rows.length === 0) {
    window.alert("Add at least one component before downloading the Excel file.");
    return;
  }

  try {
    const blob = makeXlsxBlob(makeSpreadsheetXml());
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "cell-tower-boq-measurement.xlsx";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    console.error("Excel export failed.", error);
    window.alert("Could not create the Excel file. Please try again; if the issue continues, contact the administrator.");
  }
});

renderTable();
