/* ===========================================================
   dashboard.js
   Populates the admin dashboard stat cards and monitoring
   tables: medicines, POS sales, registered site customers
   and online orders placed through the storefront cart.
=========================================================== */

var medicines = JSON.parse(localStorage.getItem("medicines")) || [];
var salesHistory = JSON.parse(localStorage.getItem("salesHistory")) || [];
var siteCustomers = JSON.parse(localStorage.getItem("siteCustomers")) || [];
var onlineOrders = JSON.parse(localStorage.getItem("onlineOrders")) || [];

var totalMedicines = medicines.length;

var lowStockCount = medicines.filter(function (m) { return m.stock < 20; }).length;

var today = new Date().toLocaleDateString();

var todaysSales = salesHistory.filter(function (s) { return s.date === today; }).length;

document.getElementById("totalMedicines").innerText = totalMedicines;
document.getElementById("todaysSales").innerText = todaysSales;
document.getElementById("totalCustomers").innerText = siteCustomers.length;
document.getElementById("totalOrders").innerText = onlineOrders.length;
document.getElementById("lowStock").innerText = lowStockCount;


/* ---------------- REGISTERED CUSTOMERS TABLE ---------------- */

var customerAccountsTable = document.getElementById("customerAccountsTable");

if (customerAccountsTable) {

    if (siteCustomers.length === 0) {

        customerAccountsTable.innerHTML = '<tr><td colspan="6" style="text-align:center;">No customers have registered yet.</td></tr>';

    } else {

        customerAccountsTable.innerHTML = "";

        siteCustomers.slice().reverse().forEach(function (customer) {

            customerAccountsTable.innerHTML += '<tr>' +
                '<td>' + customer.fullname + '</td>' +
                '<td>' + customer.email + '</td>' +
                '<td>' + customer.phone + '</td>' +
                '<td>' + customer.username + '</td>' +
                '<td>' + customer.registeredAt + '</td>' +
                '<td>' + (customer.lastLogin || 'Never logged in') + '</td>' +
                '</tr>';

        });

    }

}


/* ---------------- ONLINE ORDERS TABLE ---------------- */

var onlineOrdersTable = document.getElementById("onlineOrdersTable");

if (onlineOrdersTable) {

    if (onlineOrders.length === 0) {

        onlineOrdersTable.innerHTML = '<tr><td colspan="7" style="text-align:center;">No online orders placed yet.</td></tr>';

    } else {

        onlineOrdersTable.innerHTML = "";

        onlineOrders.slice().reverse().forEach(function (order) {

            var itemsSummary = order.items.map(function (item) {
                return item.name + " x" + item.qty;
            }).join(", ");

            var statusClass = order.status === "Completed" ? "status-completed" : "status-pending";

            onlineOrdersTable.innerHTML += '<tr>' +
                '<td>' + order.invoice + '</td>' +
                '<td>' + order.customerName + '</td>' +
                '<td>' + itemsSummary + '</td>' +
                '<td>৳ ' + order.total + '</td>' +
                '<td>' + order.date + '</td>' +
                '<td><span class="status-badge ' + statusClass + '">' + order.status + '</span></td>' +
                '<td>' +
                (order.status === "Pending"
                    ? '<button class="edit-btn" onclick="markOrderCompleted(' + order.id + ')">Mark Completed</button>'
                    : '-') +
                '</td>' +
                '</tr>';

        });

    }

}

// Lets the admin mark a pending online order as completed once fulfilled.
function markOrderCompleted(orderId) {

    var orders = JSON.parse(localStorage.getItem("onlineOrders")) || [];

    var order = orders.find(function (o) { return o.id === orderId; });

    if (order) {
        order.status = "Completed";
        localStorage.setItem("onlineOrders", JSON.stringify(orders));
        window.location.reload();
    }

}


/* ---------------- RECENT POS SALES TABLE ---------------- */

var recentTable = document.getElementById("recentSales");

if (recentTable) {

    recentTable.innerHTML = "";

    if (salesHistory.length === 0) {
        recentTable.innerHTML = '<tr><td colspan="5" style="text-align:center;">No sales yet.</td></tr>';
    } else {

        salesHistory.slice(-5).reverse().forEach(function (sale) {

            recentTable.innerHTML += '<tr>' +
                '<td>' + sale.invoice + '</td>' +
                '<td>' + sale.customer + '</td>' +
                '<td>' + sale.medicine + '</td>' +
                '<td>৳ ' + sale.total + '</td>' +
                '<td>' + sale.date + '</td>' +
                '</tr>';

        });

    }

}
