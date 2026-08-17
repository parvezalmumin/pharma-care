/* ===========================================================
   cart.js
   Manages the customer's shopping cart (stored under the
   "onlineCart" localStorage key) and the checkout / ordering
   flow, which requires the customer to be logged in.
=========================================================== */

// Reads the cart from localStorage (empty array if none saved yet).
function getCart() {
    return JSON.parse(localStorage.getItem("onlineCart")) || [];
}

// Saves the cart back to localStorage and refreshes the UI.
function saveCart(cart) {
    localStorage.setItem("onlineCart", JSON.stringify(cart));
    renderCartBadge();
    renderCartDrawer();
}

// Adds one unit of a medicine to the cart, or increases its
// quantity by one if it is already in the cart.
function addToCart(medicineId) {

    var medicines = JSON.parse(localStorage.getItem("medicines")) || [];

    var medicine = medicines.find(function (m) {
        return m.id === medicineId;
    });

    if (!medicine || medicine.stock <= 0) {
        return;
    }

    var cart = getCart();

    var existing = cart.find(function (item) {
        return item.id === medicineId;
    });

    if (existing) {

        if (existing.qty >= medicine.stock) {
            alert("No more stock available for this item.");
            return;
        }

        existing.qty += 1;

    } else {

        cart.push({
            id: medicine.id,
            name: medicine.name,
            category: medicine.category,
            price: medicine.price,
            qty: 1
        });

    }

    saveCart(cart);

    // Small confirmation without interrupting the shopping flow.
    var badge = document.getElementById("cartBadge");
    badge.style.transform = "scale(1.3)";
    setTimeout(function () { badge.style.transform = "scale(1)"; }, 150);

}

// Changes the quantity of a cart item by +1 / -1, removing it if it hits 0.
function changeQty(medicineId, delta) {

    var cart = getCart();

    var item = cart.find(function (i) {
        return i.id === medicineId;
    });

    if (!item) {
        return;
    }

    item.qty += delta;

    if (item.qty <= 0) {
        cart = cart.filter(function (i) {
            return i.id !== medicineId;
        });
    }

    saveCart(cart);

}

// Removes an item from the cart completely.
function removeFromCart(medicineId) {

    var cart = getCart().filter(function (item) {
        return item.id !== medicineId;
    });

    saveCart(cart);

}


/* ---------------- CART BADGE ---------------- */

function renderCartBadge() {

    var cart = getCart();

    var totalQty = cart.reduce(function (sum, item) {
        return sum + item.qty;
    }, 0);

    document.getElementById("cartBadge").innerText = totalQty;

}


/* ---------------- CART DRAWER UI ---------------- */

function renderCartDrawer() {

    var cart = getCart();
    var box = document.getElementById("cartItemsBox");
    var totalEl = document.getElementById("cartTotal");

    box.innerHTML = "";

    if (cart.length === 0) {
        box.innerHTML = '<p class="empty-cart-msg"><i class="fa-solid fa-cart-shopping"></i><br>Your cart is empty.</p>';
        totalEl.innerText = "0";
        return;
    }

    var grandTotal = 0;

    cart.forEach(function (item) {

        var lineTotal = item.price * item.qty;
        grandTotal += lineTotal;

        var icon = CATEGORY_ICONS[item.category] || "fa-solid fa-pills";

        var row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML =
            '<div class="ci-icon"><i class="' + icon + '"></i></div>' +
            '<div class="ci-info">' +
            '<h5>' + item.name + '</h5>' +
            '<span>৳ ' + item.price + ' x ' + item.qty + ' = ৳ ' + lineTotal + '</span>' +
            '<div class="qty-control">' +
            '<button class="qtyMinus">-</button>' +
            '<span>' + item.qty + '</span>' +
            '<button class="qtyPlus">+</button>' +
            '</div>' +
            '</div>' +
            '<button class="ci-remove"><i class="fa-solid fa-trash"></i></button>';

        row.querySelector(".qtyMinus").addEventListener("click", function () { changeQty(item.id, -1); });
        row.querySelector(".qtyPlus").addEventListener("click", function () { changeQty(item.id, 1); });
        row.querySelector(".ci-remove").addEventListener("click", function () { removeFromCart(item.id); });

        box.appendChild(row);

    });

    totalEl.innerText = grandTotal;

}


/* ---------------- OPEN / CLOSE DRAWER ---------------- */

var cartOverlay = document.getElementById("cartOverlay");

document.getElementById("cartIconBtn").addEventListener("click", function () {
    renderCartDrawer();
    cartOverlay.classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", function () {
    cartOverlay.classList.remove("open");
});

cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) {
        cartOverlay.classList.remove("open");
    }
});


/* ---------------- PLACE ORDER (login required) ---------------- */

document.getElementById("placeOrderBtn").addEventListener("click", function () {

    var cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty. Add some medicines first.");
        return;
    }

    var customer = getLoggedInCustomer();

    if (!customer) {

        // Customer must log in before ordering. Remember where to
        // send them back to once they are logged in.
        alert("Please login to your customer account before placing an order.");
        localStorage.setItem("redirectAfterLogin", "index.html");
        window.location.href = "customer-login.html";
        return;

    }

    var grandTotal = cart.reduce(function (sum, item) {
        return sum + (item.price * item.qty);
    }, 0);

    var orders = JSON.parse(localStorage.getItem("onlineOrders")) || [];

    var newOrder = {
        id: Date.now(),
        invoice: "ORD-" + Date.now().toString().slice(-6),
        username: customer.username,
        customerName: customer.fullname,
        items: cart,
        total: grandTotal,
        date: new Date().toLocaleString(),
        status: "Pending"
    };

    orders.push(newOrder);
    localStorage.setItem("onlineOrders", JSON.stringify(orders));

    // Clear the cart after a successful order.
    saveCart([]);
    cartOverlay.classList.remove("open");

    alert("Order placed successfully! Your invoice number is " + newOrder.invoice + ".");

});


/* ---------------- INITIAL RENDER ---------------- */

renderCartBadge();
