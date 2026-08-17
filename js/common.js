/* ===========================================================
   common.js
   Shared logic for every ADMIN panel page (sidebar pages
   only - not the storefront). Handles:
   - Blocking direct access to admin pages unless an admin
     is logged in
   - Highlighting the active sidebar link
   - Showing the admin's display name in the topbar
   - Clearing the admin session on logout
=========================================================== */

// Pages that must never be opened without an active admin session.
var protectedAdminPages = [
    "dashboard.html",
    "medicine.html",
    "sales.html",
    "customer.html",
    "supplier.html",
    "report.html",
    "settings.html"
];

var currentPage = window.location.pathname.split("/").pop();

if (protectedAdminPages.indexOf(currentPage) !== -1) {

    var loggedInAdmin = localStorage.getItem("loggedInUser");

    if (!loggedInAdmin) {
        alert("Please login as admin to access this page.");
        window.location.href = "login.html";
    }

}


// Highlight the sidebar link that matches the current page.
var navLinks = document.querySelectorAll(".sidebar ul li a");

navLinks.forEach(function (link) {

    var linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

    if (linkPage === "login.html") {
        link.addEventListener("click", function () {
            localStorage.removeItem("loggedInUser");
        });
    }

});


// Show the admin's saved display name (or username) in the topbar.
var adminNameTag = document.getElementById("adminName");

if (adminNameTag) {

    var settings = JSON.parse(localStorage.getItem("settings")) || {};

    var loggedInUser = localStorage.getItem("loggedInUser") || "Admin";

    adminNameTag.innerText = settings.displayName || loggedInUser;

}
