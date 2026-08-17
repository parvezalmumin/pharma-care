/* ===========================================================
   report.js
   Builds sales & revenue reports for the admin from
   "salesHistory" and "medicines".
=========================================================== */

var salesHistory = JSON.parse(localStorage.getItem("salesHistory")) || [];
var medicines = JSON.parse(localStorage.getItem("medicines")) || [];

var totalRevenue = salesHistory.reduce(function (sum, sale) { return sum + sale.total; }, 0);

var totalInvoices = salesHistory.length;

var lowStockMedicines = medicines.filter(function (m) { return m.stock < 20; });

document.getElementById("totalRevenue").innerText = "৳ " + totalRevenue;
document.getElementById("totalInvoices").innerText = totalInvoices;
document.getElementById("lowStockCount").innerText = lowStockMedicines.length;

var reportTable = document.getElementById("reportTable");

if (salesHistory.length === 0) {
    reportTable.innerHTML = '<tr><td colspan="6" style="text-align:center;">No sales recorded yet.</td></tr>';
} else {

    salesHistory.slice().reverse().forEach(function (sale) {

        reportTable.innerHTML += '<tr>' +
            '<td>' + sale.invoice + '</td>' +
            '<td>' + sale.customer + '</td>' +
            '<td>' + sale.medicine + '</td>' +
            '<td>' + sale.quantity + '</td>' +
            '<td>৳ ' + sale.total + '</td>' +
            '<td>' + sale.date + '</td>' +
            '</tr>';

    });

}

var lowStockTable = document.getElementById("lowStockTable");

if (lowStockMedicines.length === 0) {
    lowStockTable.innerHTML = '<tr><td colspan="3" style="text-align:center;">All medicines are well stocked.</td></tr>';
} else {

    lowStockMedicines.forEach(function (medicine) {

        lowStockTable.innerHTML += '<tr>' +
            '<td>' + medicine.name + '</td>' +
            '<td>' + medicine.company + '</td>' +
            '<td>' + medicine.stock + '</td>' +
            '</tr>';

    });

}
