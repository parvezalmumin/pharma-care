/* ===========================================================
   sales.js
   Admin Point-of-Sale (POS) tool for creating in-store sales,
   building a temporary sale cart and saving completed sales
   into "salesHistory". Separate from the customer online cart.
=========================================================== */

var medicines = JSON.parse(localStorage.getItem("medicines")) || [];
var salesHistory = JSON.parse(localStorage.getItem("salesHistory")) || [];

var cart = [];

var medicineSelect = document.getElementById("medicineSelect");

function loadMedicines() {

    medicineSelect.innerHTML = '<option value="">Select Medicine</option>';

    medicines.forEach(function (medicine) {
        medicineSelect.innerHTML += '<option value="' + medicine.id + '">' + medicine.name + '</option>';
    });

}

medicineSelect.addEventListener("change", function () {

    var medicineId = Number(this.value);

    if (!medicineId) {
        document.getElementById("stock").value = "";
        document.getElementById("price").value = "";
        return;
    }

    var medicine = medicines.find(function (m) { return m.id === medicineId; });

    if (!medicine) return;

    document.getElementById("stock").value = medicine.stock;
    document.getElementById("price").value = medicine.price;

});

function addToCart() {

    var customer = document.getElementById("customerName").value.trim();
    var medicineId = Number(document.getElementById("medicineSelect").value);
    var quantity = Number(document.getElementById("quantity").value);

    if (customer === "") {
        alert("Please enter customer name.");
        return;
    }

    if (!medicineId) {
        alert("Please select medicine.");
        return;
    }

    if (quantity <= 0) {
        alert("Please enter valid quantity.");
        return;
    }

    var medicine = medicines.find(function (m) { return m.id === medicineId; });

    if (!medicine) {
        alert("Medicine not found.");
        return;
    }

    var alreadyInCart = cart.reduce(function (sum, item) {
        return item.id === medicine.id ? sum + item.quantity : sum;
    }, 0);

    if (quantity + alreadyInCart > medicine.stock) {
        alert("Not enough stock!");
        return;
    }

    var total = quantity * medicine.price;

    cart.push({
        id: medicine.id,
        medicine: medicine.name,
        quantity: quantity,
        price: medicine.price,
        total: total
    });

    displayCart();

}

function displayCart() {

    var table = document.getElementById("cartTable");

    table.innerHTML = "";

    var grandTotal = 0;

    cart.forEach(function (item, index) {

        grandTotal += item.total;

        table.innerHTML += '<tr>' +
            '<td>' + item.medicine + '</td>' +
            '<td>' + item.quantity + '</td>' +
            '<td>৳ ' + item.price + '</td>' +
            '<td>৳ ' + item.total + '</td>' +
            '<td><button class="delete-btn" onclick="removeFromCart(' + index + ')"><i class="fa-solid fa-trash"></i></button></td>' +
            '</tr>';

    });

    document.getElementById("grandTotal").innerText = grandTotal;

}

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

function completeSale() {

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    var customer = document.getElementById("customerName").value.trim();

    var grandTotal = cart.reduce(function (sum, item) { return sum + item.total; }, 0);

    cart.forEach(function (item) {

        var medicine = medicines.find(function (m) { return m.id === item.id; });

        if (medicine) {
            medicine.stock -= item.quantity;
        }

    });

    localStorage.setItem("medicines", JSON.stringify(medicines));

    var invoiceNo = "INV-" + (1000 + salesHistory.length + 1);

    var medicineNames = cart.map(function (item) { return item.medicine + " x" + item.quantity; }).join(", ");

    var totalQuantity = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);

    salesHistory.push({
        invoice: invoiceNo,
        customer: customer,
        medicine: medicineNames,
        quantity: totalQuantity,
        total: grandTotal,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("salesHistory", JSON.stringify(salesHistory));

    alert("Sale completed successfully! Invoice: " + invoiceNo);

    cart = [];
    displayCart();
    displaySalesHistory();

    document.getElementById("customerName").value = "";
    document.getElementById("medicineSelect").value = "";
    document.getElementById("stock").value = "";
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = 1;

}

function displaySalesHistory() {

    var table = document.getElementById("salesHistory");

    if (!table) return;

    table.innerHTML = "";

    if (salesHistory.length === 0) {
        table.innerHTML = '<tr><td colspan="6" style="text-align:center;">No sales yet.</td></tr>';
        return;
    }

    salesHistory.slice().reverse().forEach(function (sale) {

        table.innerHTML += '<tr>' +
            '<td>' + sale.invoice + '</td>' +
            '<td>' + sale.customer + '</td>' +
            '<td>' + sale.medicine + '</td>' +
            '<td>' + sale.quantity + '</td>' +
            '<td>৳ ' + sale.total + '</td>' +
            '<td>' + sale.date + '</td>' +
            '</tr>';

    });

}

var searchSale = document.getElementById("searchSale");

if (searchSale) {

    searchSale.addEventListener("keyup", function () {

        var searchText = this.value.toLowerCase().trim();

        var rows = document.querySelectorAll("#salesHistory tr");

        rows.forEach(function (row) {

            var rowText = row.innerText.toLowerCase();

            if (rowText.includes(searchText)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}

loadMedicines();
displaySalesHistory();
