
// GET SAVED ITEMS FROM LOCAL STORAGE
let items = JSON.parse(localStorage.getItem("finditItems")) || [
    {
        id: 1,
        name: "Black Wallet",
        status: "lost",
        location: "Library",
        date: "2026-12-20",
        description: "A black leather wallet.",
        contact: "student@example.com"
    },
    {
        id: 2,
        name: "Dorm Keys",
        status: "found",
        location: "Front Desk",
        date: "2026-12-21",
        description: "Keys with a blue keychain.",
        contact: "student@example.com"
    },
    {
        id: 3,
        name: "Laptop Charger",
        status: "lost",
        location: "Room 204",
        date: "2026-12-22",
        description: "65W USB-C charger.",
        contact: "student@example.com"
    }
];

// SAVE ITEMS
localStorage.setItem("finditItems", JSON.stringify(items));


// HOMEPAGE ELEMENTS
const itemsGrid = document.getElementById("itemsGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const browseAllBtn = document.getElementById("browseAllBtn");
const browseLostBtn = document.getElementById("browseLostBtn");
const browseFoundBtn = document.getElementById("browseFoundBtn");

let currentFilter = "all";


// DISPLAY ITEMS
function displayItems() {

    if (!itemsGrid) return;

    itemsGrid.innerHTML = "";

    let searchText = searchInput ? searchInput.value.toLowerCase() : "";

    let filteredItems = items.filter(function(item) {

        let matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.location.toLowerCase().includes(searchText);

        let matchesFilter =
            currentFilter === "all" || item.status === currentFilter;

        return matchesSearch && matchesFilter;
    });

    filteredItems.forEach(function(item) {

        let card = document.createElement("div");

        card.className =
            "bg-white border border-slate-200 rounded-xl p-5 shadow-sm";

        let statusColor = item.status === "lost"
            ? "bg-red-100 text-red-700"
            : "bg-teal-100 text-teal-700";

        let statusText = item.status === "lost" ? "Lost" : "Found";

        card.innerHTML = `
            <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor} mb-3">
                ${statusText}
            </span>
            <h3 class="text-lg font-semibold text-slate-900"></h3>
            <p class="text-sm text-slate-600 mt-1"></p>
            <p class="text-xs text-slate-400 mt-3"></p>
            <p class="text-xs text-slate-400 mt-2"></p>
        `;

        // ADD ITEM INFORMATION
        card.children[1].textContent = item.name;
        card.children[2].textContent = item.description;
        card.children[3].textContent = "Location: " + item.location;
        card.children[4].textContent = "Date: " + item.date;

        itemsGrid.appendChild(card);
    });

    // NO RESULTS MESSAGE
    let noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.classList.toggle("hidden", filteredItems.length !== 0);
    }
}


// SEARCH BUTTON
if (searchBtn) {
    searchBtn.addEventListener("click", displayItems);
}

// SEARCH WHILE TYPING
if (searchInput) {
    searchInput.addEventListener("input", displayItems);
}


// BROWSE FILTER BUTTONS
if (browseAllBtn) {
    browseAllBtn.addEventListener("click", function() {
        currentFilter = "all";
        displayItems();
    });
}

if (browseLostBtn) {
    browseLostBtn.addEventListener("click", function() {
        currentFilter = "lost";
        displayItems();
    });
}

if (browseFoundBtn) {
    browseFoundBtn.addEventListener("click", function() {
        currentFilter = "found";
        displayItems();
    });
}


// REPORT FORM
const reportForm = document.getElementById("reportForm");

if (reportForm) {

    reportForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // GET FORM VALUES
        let newItem = {
            id: Date.now(),
            status: document.getElementById("itemStatus").value,
            name: document.getElementById("itemName").value.trim(),
            location: document.getElementById("itemLocation").value.trim(),
            date: document.getElementById("itemDate").value,
            description: document.getElementById("itemDescription").value.trim(),
            contact: document.getElementById("itemContact").value.trim()
        };

        // ADD NEW ITEM
        items.push(newItem);

        // SAVE TO LOCAL STORAGE
        localStorage.setItem("finditItems", JSON.stringify(items));

        alert("Your report has been submitted!");

        // CLEAR FORM
        reportForm.reset();

        // RETURN TO HOMEPAGE
        window.location.href = "index.html";
    });
}


// DISPLAY ITEMS WHEN HOMEPAGE LOADS
displayItems();
