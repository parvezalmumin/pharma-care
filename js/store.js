/* ===========================================================
   store.js
   Powers the customer-facing storefront on index.html:
   - Account dropdown (shows Customer/Admin login or the
     logged-in customer's name)
   - Category filter chips
   - Product grid rendering
   - Live search
   - Product quick-view modal
=========================================================== */

var activeCategory = "All";   // Currently selected category filter
var activeSearchTerm = "";    // Currently typed search text


/* ---------------- ACCOUNT DROPDOWN ---------------- */

function renderAccountMenu() {

    var accountLabel = document.getElementById("accountLabel");
    var accountMenu = document.getElementById("accountMenu");

    var customer = getLoggedInCustomer();

    if (customer) {

        // A customer is logged in - show their name and account options.
        accountLabel.innerHTML = '<i class="fa-solid fa-circle-user"></i> ' + customer.fullname.split(" ")[0];

        accountMenu.innerHTML =
            '<a href="#" id="myOrdersLink"><i class="fa-solid fa-box"></i> My Orders</a>' +
            '<button id="customerLogoutBtn"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>';

        document.getElementById("customerLogoutBtn").addEventListener("click", logoutCustomer);
        document.getElementById("myOrdersLink").addEventListener("click", function (e) {
            e.preventDefault();
            showMyOrders(customer.username);
        });

    } else {

        // Nobody logged in - offer the two separate login paths.
        accountLabel.innerHTML = '<i class="fa-solid fa-user"></i> Login';

        accountMenu.innerHTML =
            '<a href="customer-login.html"><i class="fa-solid fa-user"></i> Customer Login</a>' +
            '<a href="customer-register.html"><i class="fa-solid fa-user-plus"></i> Create Account</a>' +
            '<a href="login.html"><i class="fa-solid fa-user-shield"></i> Admin Login</a>';

    }

}

// Toggle the account dropdown open/closed on click.
document.getElementById("accountDropdown").addEventListener("click", function (event) {
    this.classList.toggle("open");
    event.stopPropagation();
});

// Close the dropdown when clicking anywhere else on the page.
document.addEventListener("click", function () {
    document.getElementById("accountDropdown").classList.remove("open");
});


// Shows a simple order-history alert box for the logged-in customer.
function showMyOrders(username) {

    var orders = JSON.parse(localStorage.getItem("onlineOrders")) || [];

    var myOrders = orders.filter(function (o) {
        return o.username === username;
    });

    if (myOrders.length === 0) {
        alert("You haven't placed any orders yet.");
        return;
    }

    var summary = myOrders.map(function (o) {
        return o.invoice + " - ৳" + o.total + " (" + o.status + ") on " + o.date;
    }).join("\n");

    alert("Your Orders:\n\n" + summary);

}


/* ---------------- CATEGORY CHIPS ---------------- */

function renderCategoryChips() {

    var bar = document.getElementById("categoryBar");

    var allCategories = ["All"].concat(MEDICINE_CATEGORIES);

    bar.innerHTML = "";

    allCategories.forEach(function (category) {

        var chip = document.createElement("div");
        chip.className = "chip" + (category === activeCategory ? " active" : "");
        chip.innerText = category;

        chip.addEventListener("click", function () {
            activeCategory = category;
            renderCategoryChips();
            renderProductGrid();
        });

        bar.appendChild(chip);

    });

}


/* ---------------- PRODUCT GRID ---------------- */

function renderProductGrid() {

    var medicines = JSON.parse(localStorage.getItem("medicines")) || [];
    var grid = document.getElementById("productGrid");
    var resultCount = document.getElementById("resultCount");

    var filtered = medicines.filter(function (medicine) {

        var matchesCategory = activeCategory === "All" || medicine.category === activeCategory;

        var searchText = activeSearchTerm.toLowerCase();
        var matchesSearch = searchText === "" ||
            medicine.name.toLowerCase().includes(searchText) ||
            medicine.category.toLowerCase().includes(searchText) ||
            medicine.company.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;

    });

    resultCount.innerText = activeSearchTerm !== "" ? filtered.length + " result(s) found for \"" + activeSearchTerm + "\"" : "";

    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.innerHTML = '<p class="no-results">No medicines matched your search. Try a different keyword or category.</p>';
        return;
    }

    filtered.forEach(function (medicine) {

        var stockClass = "in-stock";
        var stockText = "In Stock";

        if (medicine.stock <= 0) {
            stockClass = "out-stock";
            stockText = "Out of Stock";
        } else if (medicine.stock < 20) {
            stockClass = "low-stock";
            stockText = "Only " + medicine.stock + " left";
        }

        var icon = CATEGORY_ICONS[medicine.category] || "fa-solid fa-pills";

        var card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML =
            '<div class="product-icon"><i class="' + icon + '"></i></div>' +
            '<span class="category-tag">' + medicine.category + '</span>' +
            '<h4>' + medicine.name + '</h4>' +
            '<p class="company">' + medicine.company + '</p>' +
            '<p class="price">৳ ' + medicine.price + '</p>' +
            '<p class="stock-status ' + stockClass + '">' + stockText + '</p>' +
            '<button class="cart-btn" ' + (medicine.stock <= 0 ? "disabled" : "") + '>Add to Cart</button>';

        // Clicking anywhere on the card (except the button) opens quick view.
        card.addEventListener("click", function (event) {
            if (!event.target.classList.contains("cart-btn")) {
                openQuickView(medicine.id);
            }
        });

        // The Add to Cart button adds directly without opening the modal.
        var cartBtn = card.querySelector(".cart-btn");
        cartBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            addToCart(medicine.id);
        });

        grid.appendChild(card);

    });

}


/* ---------------- QUICK VIEW MODAL ---------------- */

var quickViewModal = document.getElementById("quickViewModal");
var quickViewBody = document.getElementById("quickViewBody");
var closeQuickView = document.getElementById("closeQuickView");

function openQuickView(medicineId) {

    var medicines = JSON.parse(localStorage.getItem("medicines")) || [];

    var medicine = medicines.find(function (m) {
        return m.id === medicineId;
    });

    if (!medicine) {
        return;
    }

    var icon = CATEGORY_ICONS[medicine.category] || "fa-solid fa-pills";

    quickViewBody.innerHTML =
        '<div class="product-icon"><i class="' + icon + '"></i></div>' +
        '<span class="category-tag">' + medicine.category + '</span>' +
        '<h2>' + medicine.name + '</h2>' +
        '<p class="qv-price">৳ ' + medicine.price + '</p>' +
        '<p class="qv-desc">' + (medicine.description || "No description available.") + '</p>' +
        '<div class="qv-meta">' +
        '<span><i class="fa-solid fa-industry"></i> ' + medicine.company + '</span>' +
        '<span><i class="fa-solid fa-boxes-stacked"></i> ' + medicine.stock + ' in stock</span>' +
        '</div>' +
        '<button class="cart-btn" id="qvAddToCart" ' + (medicine.stock <= 0 ? "disabled" : "") + '>Add to Cart</button>';

    document.getElementById("qvAddToCart").addEventListener("click", function () {
        addToCart(medicine.id);
        quickViewModal.style.display = "none";
    });

    quickViewModal.style.display = "flex";

}

closeQuickView.addEventListener("click", function () {
    quickViewModal.style.display = "none";
});

window.addEventListener("click", function (event) {
    if (event.target === quickViewModal) {
        quickViewModal.style.display = "none";
    }
});


/* ---------------- SEARCH BAR ---------------- */

var searchInput = document.getElementById("searchInput");
var searchBtn = document.getElementById("searchBtn");

function runSearch() {

    activeSearchTerm = searchInput.value.trim();
    renderProductGrid();

    // Smoothly scroll the medicines section into view so the
    // user immediately sees their filtered results.
    document.getElementById("medicines").scrollIntoView({ behavior: "smooth" });

}

searchInput.addEventListener("keyup", function (event) {

    activeSearchTerm = searchInput.value.trim();
    renderProductGrid();

    if (event.key === "Enter") {
        document.getElementById("medicines").scrollIntoView({ behavior: "smooth" });
    }

});

searchBtn.addEventListener("click", runSearch);


/* ---------------- SMOOTH SCROLL NAV LINKS ---------------- */

// "Medicines" nav link and logo already use normal anchor/href
// behaviour, but we upgrade in-page anchors to a smooth scroll.
document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        var targetId = this.getAttribute("href");
        var targetEl = document.querySelector(targetId);

        if (targetEl) {
            event.preventDefault();
            targetEl.scrollIntoView({ behavior: "smooth" });
        }

    });

});


/* ---------------- INITIAL RENDER ---------------- */

renderAccountMenu();
renderCategoryChips();
renderProductGrid();
