/* ===========================================================
   medicine.js
   Admin-only medicine CRUD (Create, Read, Update, Delete).
   Reads/writes the same "medicines" key that the customer
   storefront (store.js) displays, so any change here is
   instantly reflected for customers.
   NOTE: the starter catalog itself is seeded once in data.js,
   which must be loaded before this file.
=========================================================== */

var medicines = JSON.parse(localStorage.getItem("medicines")) || [];

var modal = document.getElementById("medicineModal");
var openModal = document.getElementById("openModal");
var closeModal = document.getElementById("closeModal");
var medicineForm = document.getElementById("medicineForm");
var modalTitle = document.getElementById("modalTitle");
var saveButton = document.getElementById("saveButton");

var editIndex = -1;

openModal.addEventListener("click", function () {

    editIndex = -1;
    modalTitle.innerText = "Add Medicine";
    saveButton.innerText = "Save Medicine";
    medicineForm.reset();
    modal.style.display = "flex";

});

closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

window.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});

medicineForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.getElementById("medicineName").value.trim();
    var category = document.getElementById("medicineCategory").value;
    var company = document.getElementById("medicineCompany").value.trim();
    var price = Number(document.getElementById("medicinePrice").value);
    var stock = Number(document.getElementById("medicineStock").value);
    var expiry = document.getElementById("medicineExpiry").value;
    var description = document.getElementById("medicineDescription").value.trim();

    if (name === "") {
        alert("Please enter medicine name.");
        return;
    }

    if (category === "") {
        alert("Please select category.");
        return;
    }

    if (company === "") {
        alert("Please enter company name.");
        return;
    }

    if (price <= 0) {
        alert("Please enter a valid price.");
        return;
    }

    if (stock < 0) {
        alert("Please enter a valid stock.");
        return;
    }

    if (expiry === "") {
        alert("Please select expiry date.");
        return;
    }

    if (editIndex !== -1) {

        var oldId = medicines[editIndex].id;

        medicines[editIndex] = {
            id: oldId,
            name: name,
            category: category,
            company: company,
            price: price,
            stock: stock,
            expiry: expiry,
            description: description
        };

        alert("Medicine updated successfully!");

    } else {

        var newId = 101;

        if (medicines.length > 0) {
            newId = Math.max.apply(null, medicines.map(function (m) { return m.id; })) + 1;
        }

        medicines.push({
            id: newId,
            name: name,
            category: category,
            company: company,
            price: price,
            stock: stock,
            expiry: expiry,
            description: description
        });

        alert("Medicine added successfully!");

    }

    saveMedicines();
    displayMedicines();
    medicineForm.reset();
    modal.style.display = "none";

});

function saveMedicines() {
    localStorage.setItem("medicines", JSON.stringify(medicines));
}

function displayMedicines() {

    var table = document.getElementById("medicineTable");

    table.innerHTML = "";

    if (medicines.length === 0) {
        table.innerHTML = '<tr><td colspan="8" style="text-align:center;">No medicines found.</td></tr>';
        return;
    }

    medicines.forEach(function (medicine, index) {

        var stockLabel = medicine.stock < 20 ? '<span style="color:#ef4444;font-weight:600;">' + medicine.stock + '</span>' : medicine.stock;

        table.innerHTML += '<tr>' +
            '<td>' + medicine.id + '</td>' +
            '<td>' + medicine.name + '</td>' +
            '<td>' + medicine.category + '</td>' +
            '<td>' + medicine.company + '</td>' +
            '<td>৳ ' + medicine.price + '</td>' +
            '<td>' + stockLabel + '</td>' +
            '<td>' + formatDate(medicine.expiry) + '</td>' +
            '<td>' +
            '<button class="edit-btn" onclick="editMedicine(' + index + ')">Edit</button> ' +
            '<button class="delete-btn" onclick="deleteMedicine(' + index + ')">Delete</button>' +
            '</td>' +
            '</tr>';

    });

}

function formatDate(date) {

    if (!date) {
        return "";
    }

    var parts = date.split("-");

    return parts[2] + "-" + parts[1] + "-" + parts[0];

}

function deleteMedicine(index) {

    var medicine = medicines[index];

    var confirmDelete = confirm("Are you sure you want to delete " + medicine.name + "?");

    if (!confirmDelete) {
        return;
    }

    medicines.splice(index, 1);

    saveMedicines();
    displayMedicines();

    alert("Medicine deleted successfully!");

}

function editMedicine(index) {

    editIndex = index;

    var medicine = medicines[index];

    modalTitle.innerText = "Edit Medicine";
    saveButton.innerText = "Update Medicine";

    document.getElementById("medicineName").value = medicine.name;
    document.getElementById("medicineCategory").value = medicine.category;
    document.getElementById("medicineCompany").value = medicine.company;
    document.getElementById("medicinePrice").value = medicine.price;
    document.getElementById("medicineStock").value = medicine.stock;
    document.getElementById("medicineExpiry").value = medicine.expiry;
    document.getElementById("medicineDescription").value = medicine.description || "";

    modal.style.display = "flex";

}

var searchInput = document.getElementById("searchMedicine");

searchInput.addEventListener("keyup", function () {

    var searchText = this.value.toLowerCase().trim();

    var rows = document.querySelectorAll("#medicineTable tr");

    rows.forEach(function (row) {

        var rowText = row.innerText.toLowerCase();

        if (rowText.includes(searchText)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }

    });

});

displayMedicines();
