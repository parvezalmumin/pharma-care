/* ===========================================================
   customer-auth.js
   Handles the CUSTOMER side login/registration system.
   This is completely separate from the admin login (auth.js) -
   customer accounts are stored under the "siteCustomers" key
   and the active session under "loggedInCustomer", so they
   never mix with the admin's "users" / "loggedInUser" keys.
=========================================================== */

// Returns the full customer record object for whoever is
// currently logged in, or null if nobody is logged in.
function getLoggedInCustomer() {

    var username = localStorage.getItem("loggedInCustomer");

    if (!username) {
        return null;
    }

    var customers = JSON.parse(localStorage.getItem("siteCustomers")) || [];

    return customers.find(function (c) {
        return c.username === username;
    }) || null;

}

// Logs the current customer out and refreshes the page's navbar.
function logoutCustomer() {
    localStorage.removeItem("loggedInCustomer");
    window.location.href = "index.html";
}


/* ---------------- CUSTOMER REGISTER FORM ---------------- */

var customerRegisterForm = document.getElementById("customerRegisterForm");

if (customerRegisterForm) {

    customerRegisterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var fullname = document.getElementById("cFullname").value.trim();
        var email = document.getElementById("cEmail").value.trim();
        var phone = document.getElementById("cPhone").value.trim();
        var username = document.getElementById("cUsername").value.trim();
        var password = document.getElementById("cPassword").value.trim();
        var confirmPassword = document.getElementById("cConfirmPassword").value.trim();

        if (fullname === "" || email === "" || phone === "" || username === "" || password === "" || confirmPassword === "") {
            alert("Please fill all fields!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        var customers = JSON.parse(localStorage.getItem("siteCustomers")) || [];

        var exists = customers.find(function (c) {
            return c.username === username;
        });

        if (exists) {
            alert("This username is already taken. Please choose another.");
            return;
        }

        customers.push({
            id: Date.now(),
            fullname: fullname,
            email: email,
            phone: phone,
            username: username,
            password: password,
            registeredAt: new Date().toLocaleString(),
            lastLogin: null
        });

        localStorage.setItem("siteCustomers", JSON.stringify(customers));

        alert("Registration successful! Please login to continue.");

        window.location.href = "customer-login.html";

    });

}


/* ---------------- CUSTOMER LOGIN FORM ---------------- */

var customerLoginForm = document.getElementById("customerLoginForm");

if (customerLoginForm) {

    customerLoginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var username = document.getElementById("cUsername").value.trim();
        var password = document.getElementById("cPassword").value.trim();

        if (username === "" || password === "") {
            alert("Please fill all fields!");
            return;
        }

        var customers = JSON.parse(localStorage.getItem("siteCustomers")) || [];

        var foundIndex = customers.findIndex(function (c) {
            return c.username === username && c.password === password;
        });

        if (foundIndex === -1) {
            alert("Invalid username or password.");
            return;
        }

        // Record the login time so the admin dashboard can show it.
        customers[foundIndex].lastLogin = new Date().toLocaleString();
        localStorage.setItem("siteCustomers", JSON.stringify(customers));

        localStorage.setItem("loggedInCustomer", username);

        // If the customer was sent here from the cart (to log in
        // before placing an order), take them straight back to it.
        var redirectTo = localStorage.getItem("redirectAfterLogin") || "index.html";
        localStorage.removeItem("redirectAfterLogin");

        window.location.href = redirectTo;

    });

}
