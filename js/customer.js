/* ===========================================================
   customer.js
   Admin CRM tool for manually logging walk-in / POS customers.
   Stored under the "customers" key - separate from the real
   online storefront accounts ("siteCustomers") used for login.
=========================================================== */

var customers = JSON.parse(localStorage.getItem("customers")) || [];

var customerForm = document.getElementById("customerForm");

customerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.getElementById("customerName").value.trim();
    var phone = document.getElementById("customerPhone").value.trim();
    var address = document.getElementById("customerAddress").value.trim();

    if (name === "" || phone === "") {
        alert("Please enter customer name and phone.");
        return;
    }

    customers.push({
        id: Date.now(),
        name: name,
        phone: phone,
        address: address
    });

    localStorage.setItem("customers", JSON.stringify(customers));

    customerForm.reset();

    displayCustomers();

});

function displayCustomers() {

    var table = document.getElementById("customerTable");

    table.innerHTML = "";

    if (customers.length === 0) {
        table.innerHTML = '<tr><td colspan="4" style="text-align:center;">No customers found.</td></tr>';
        return;
    }

    customers.forEach(function (customer, index) {

        table.innerHTML += '<tr>' +
            '<td>' + customer.name + '</td>' +
            '<td>' + customer.phone + '</td>' +
            '<td>' + (customer.address || "-") + '</td>' +
            '<td><button class="delete-btn" onclick="deleteCustomer(' + index + ')">Delete</button></td>' +
            '</tr>';

    });

}

function deleteCustomer(index) {

    var confirmDelete = confirm("Remove this customer?");

    if (!confirmDelete) return;

    customers.splice(index, 1);

    localStorage.setItem("customers", JSON.stringify(customers));

    displayCustomers();

}

displayCustomers();
