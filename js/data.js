/* ===========================================================
   data.js
   Shared data layer for Pharma Care.
   This file is loaded on EVERY page (storefront + admin) so
   that both sides always read/write the exact same
   localStorage records. It only sets up data on first run -
   it never overwrites data that already exists.
=========================================================== */

// List of every medicine/product category available in the store.
// Used to build the admin "Add Medicine" dropdown and the
// storefront category filter chips, so both stay in sync.
var MEDICINE_CATEGORIES = [
    "Tablet",
    "Capsule",
    "Syrup",
    "Injection",
    "Cream",
    "Drops",
    "Baby & Mom Care",
    "Herbal",
    "Supplement",
    "Pet Care",
    "Veterinary"
];

// A small icon is mapped to every category so product cards on the
// storefront look nice without needing real product photography.
var CATEGORY_ICONS = {
    "Tablet": "fa-solid fa-tablets",
    "Capsule": "fa-solid fa-capsules",
    "Syrup": "fa-solid fa-bottle-droplet",
    "Injection": "fa-solid fa-syringe",
    "Cream": "fa-solid fa-pump-soap",
    "Drops": "fa-solid fa-eye-dropper",
    "Baby & Mom Care": "fa-solid fa-baby-carriage",
    "Herbal": "fa-solid fa-leaf",
    "Supplement": "fa-solid fa-dumbbell",
    "Pet Care": "fa-solid fa-paw",
    "Veterinary": "fa-solid fa-cow"
};

// Runs once on the very first visit only (checks localStorage first).
// Seeds a starter catalog that already covers every category asked
// for so the storefront never looks empty on a fresh browser.
function initMedicineData() {

    var existing = localStorage.getItem("medicines");

    if (existing) {
        return; // Data already saved by a previous visit - do nothing.
    }

    var starterMedicines = [

        // ---- Tablets ----
        { id: 101, name: "Napa Extra", category: "Tablet", company: "Beximco", price: 15, stock: 250, expiry: "2028-05-12", description: "Fast relief from fever, headache and body pain." },
        { id: 102, name: "Ace Plus", category: "Tablet", company: "Square", price: 10, stock: 180, expiry: "2027-11-18", description: "Paracetamol tablet for pain and fever." },

        // ---- Capsules ----
        { id: 103, name: "Seclo 20", category: "Capsule", company: "Square", price: 8, stock: 15, expiry: "2027-03-20", description: "Reduces stomach acid and treats gastric ulcer." },
        { id: 104, name: "Moxaclav 625", category: "Capsule", company: "Incepta", price: 22, stock: 90, expiry: "2027-09-10", description: "Antibiotic capsule for bacterial infections." },

        // ---- Syrups ----
        { id: 105, name: "Napa Syrup", category: "Syrup", company: "Beximco", price: 45, stock: 60, expiry: "2027-06-30", description: "Paracetamol suspension for children's fever." },
        { id: 106, name: "Adovas Cough Syrup", category: "Syrup", company: "ACI", price: 55, stock: 40, expiry: "2027-08-15", description: "Relieves dry and wet cough." },

        // ---- Injections ----
        { id: 107, name: "Insulin Mixtard", category: "Injection", company: "Novo Nordisk", price: 320, stock: 25, expiry: "2027-12-01", description: "Insulin injection for diabetes management." },
        { id: 108, name: "Ceftriaxone 1gm", category: "Injection", company: "Renata", price: 60, stock: 50, expiry: "2027-07-22", description: "Broad spectrum antibiotic injection." },

        // ---- Creams ----
        { id: 109, name: "Betnovate Cream", category: "Cream", company: "GSK", price: 65, stock: 70, expiry: "2028-01-05", description: "Treats skin rashes, eczema and itching." },
        { id: 110, name: "Fungin Cream", category: "Cream", company: "Square", price: 40, stock: 55, expiry: "2027-10-14", description: "Anti-fungal cream for skin infections." },

        // ---- Drops ----
        { id: 111, name: "Ciprocin Eye Drop", category: "Drops", company: "ACI", price: 35, stock: 45, expiry: "2027-05-19", description: "Antibiotic eye drop for eye infections." },
        { id: 112, name: "Nasivion Nasal Drop", category: "Drops", company: "Opsonin", price: 50, stock: 30, expiry: "2027-04-11", description: "Relieves nasal congestion quickly." },

        // ---- Baby & Mom Care ----
        { id: 113, name: "Zincid Baby Syrup", category: "Baby & Mom Care", company: "Square", price: 60, stock: 40, expiry: "2027-11-02", description: "Zinc supplement syrup for children." },
        { id: 114, name: "Materna Prenatal Tablet", category: "Baby & Mom Care", company: "ACI", price: 180, stock: 35, expiry: "2027-09-25", description: "Multivitamin tablet for pregnant mothers." },
        { id: 115, name: "Baby Diaper Rash Cream", category: "Baby & Mom Care", company: "Johnson & Johnson", price: 250, stock: 20, expiry: "2028-02-18", description: "Soothes and protects baby's sensitive skin." },

        // ---- Herbal ----
        { id: 116, name: "Neem Extract Capsule", category: "Herbal", company: "Hamdard", price: 120, stock: 50, expiry: "2028-03-30", description: "Natural herbal capsule for skin and blood purification." },
        { id: 117, name: "Tulsi Drops", category: "Herbal", company: "Himalaya", price: 90, stock: 40, expiry: "2027-12-20", description: "Herbal immunity booster drops." },

        // ---- Supplements ----
        { id: 118, name: "Vitamin C 1000mg", category: "Supplement", company: "Square", price: 150, stock: 100, expiry: "2028-06-10", description: "Boosts immunity and overall wellness." },
        { id: 119, name: "Omega-3 Fish Oil", category: "Supplement", company: "Renata", price: 280, stock: 65, expiry: "2028-04-08", description: "Supports heart and brain health." },
        { id: 120, name: "Calcium + D3 Tablet", category: "Supplement", company: "Beximco", price: 200, stock: 80, expiry: "2028-01-27", description: "Strengthens bones and teeth." },

        // ---- Pet Care ----
        { id: 121, name: "Pet Multivitamin Tablet", category: "Pet Care", company: "VetPlus", price: 350, stock: 30, expiry: "2027-10-05", description: "Daily multivitamin for dogs and cats." },
        { id: 122, name: "Flea & Tick Shampoo", category: "Pet Care", company: "PetCare Labs", price: 420, stock: 25, expiry: "2028-02-14", description: "Removes fleas and ticks from pets safely." },

        // ---- Veterinary ----
        { id: 123, name: "Vet Dewormer Tablet", category: "Veterinary", company: "Renata Animal Health", price: 100, stock: 45, expiry: "2027-11-30", description: "Deworming tablet for cattle and pets." },
        { id: 124, name: "Livestock Vitamin Injection", category: "Veterinary", company: "ACI Animal Health", price: 260, stock: 20, expiry: "2027-08-08", description: "Vitamin injection to support livestock growth." }

    ];

    localStorage.setItem("medicines", JSON.stringify(starterMedicines));

}

// Initialize data as soon as this script loads on any page.
initMedicineData();
