/* ===========================================================
   supplier.js
   Admin CRUD tool for managing medicine suppliers, stored
   under the "suppliers" key.
=========================================================== */

var suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

var supplierForm = document.getElementById("supplierForm");

supplierForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.getElementById("supplierName").value.trim();
    var phone = document.getElementById("supplierPhone").value.trim();
    var supplies = document.getElementById("supplierSupplies").value.trim();

    if (name === "" || phone === "") {
        alert("Please enter supplier name and phone.");
        return;
    }

    suppliers.push({
        id: Date.now(),
        name: name,
        phone: phone,
        supplies: supplies
    });

    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    supplierForm.reset();

    displaySuppliers();

});

function displaySuppliers() {

    var table = document.getElementById("supplierTable");

    table.innerHTML = "";

    if (suppliers.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center;">No suppliers found.</td></tr>';
        return;
    }

    suppliers.forEach(function (supplier, index) {

        table.innerHTML += '<tr>' +
            '<td>' + supplier.name + '</td>' +
            '<td>' + supplier.phone + '</td>' +
            '<td>' + (supplier.supplies || "-") + '</td>' +
            '<td><button class="delete-btn" onclick="deleteSupplier(' + index + ')">Delete</button></td>' +
            '</tr>';

    });

}

function deleteSupplier(index) {

    var confirmDelete = confirm("Remove this supplier?");

    if (!confirmDelete) return;

    suppliers.splice(index, 1);

    localStorage.setItem("suppliers", JSON.stringify(suppliers));

    displaySuppliers();

}

displaySuppliers();
