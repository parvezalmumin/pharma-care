/* ===========================================================
   auth.js
   Handles the ADMIN side login/registration system.
   Admin accounts are stored under the "users" key and the
   active session under "loggedInUser" - kept separate from
   the customer accounts in customer-auth.js.
=========================================================== */

var loginForm = document.getElementById("loginForm");

if (loginForm) {

    var users = JSON.parse(localStorage.getItem("users")) || [];

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var username = document.getElementById("username").value.trim();
        var password = document.getElementById("password").value.trim();

        if (username === "" || password === "") {
            alert("Please fill all fields!");
            return;
        }

        // Built-in demo admin account.
        if (username === "admin" && password === "1234") {
            localStorage.setItem("loggedInUser", "admin");
            window.location.href = "dashboard.html";
            return;
        }

        var found = users.find(function (u) {
            return u.username === username && u.password === password;
        });

        if (found) {
            localStorage.setItem("loggedInUser", username);
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Username or Password");
        }

    });

}


var registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        var fullname = document.getElementById("fullname").value.trim();
        var email = document.getElementById("email").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var username = document.getElementById("username").value.trim();
        var password = document.getElementById("password").value.trim();
        var confirmPassword = document.getElementById("confirmPassword").value.trim();

        if (fullname === "" || email === "" || phone === "" || username === "" || password === "" || confirmPassword === "") {
            alert("Please fill all fields!");
            return;
        }

        if (password !== confirmPassword) {
            alert("Password does not match!");
            return;
        }

        var users = JSON.parse(localStorage.getItem("users")) || [];

        var exists = users.find(function (u) {
            return u.username === username;
        });

        if (exists) {
            alert("Username already taken!");
            return;
        }

        users.push({
            fullname: fullname,
            email: email,
            phone: phone,
            username: username,
            password: password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

}
