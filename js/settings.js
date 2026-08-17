/* ===========================================================
   settings.js
   Lets the admin update their display name and pharmacy
   name, stored under the "settings" key.
=========================================================== */

var settings = JSON.parse(localStorage.getItem("settings")) || {};

var settingsForm = document.getElementById("settingsForm");

var displayNameInput = document.getElementById("displayName");
var pharmacyNameInput = document.getElementById("pharmacyName");

displayNameInput.value = settings.displayName || "Admin";
pharmacyNameInput.value = settings.pharmacyName || "Pharma Care";

settingsForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var displayName = displayNameInput.value.trim();
    var pharmacyName = pharmacyNameInput.value.trim();

    if (displayName === "" || pharmacyName === "") {
        alert("Please fill all fields.");
        return;
    }

    settings.displayName = displayName;
    settings.pharmacyName = pharmacyName;

    localStorage.setItem("settings", JSON.stringify(settings));

    alert("Settings saved successfully!");

});
