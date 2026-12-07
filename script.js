// Get HTML elements
const itemForm = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");

// Get saved items from Local Storage
let items = JSON.parse(localStorage.getItem("findItItems")) || [];

// Save items in Local Storage
function saveItems() {
    localStorage.setItem("findItItems", JSON.stringify(items));
}

// Add a new report
itemForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get information from the form
    const newItem = {

        id: Date.now(),

        type: document.getElementById("itemType").value,

        name: document.getElementById("itemName").value.trim(),

        category: document.getElementById("itemCategory").value,

        location: document.getElementById("itemLocation").value.trim(),

        date: document.getElementById("itemDate").value,

        contact: document.getElementById("itemContact").value.trim(),

        description: document.getElementById("itemDescription").value.trim(),

        resolved: false
    };

    // Check empty fields
    if (
        !newItem.name ||
        !newItem.location ||
        !newItem.contact ||
        !newItem.date ||
        !newItem.description
    ) {

        document.getElementById("message").textContent =
            "Please fill in all the fields.";
        return;
    }

    // Add item to the beginning of the array
    items.unshift(newItem);
    saveItems();
    showItems();

    // Clear form
    itemForm.reset();
    document.getElementById("message").textContent =
        "Your report was added successfully!";
        
    // Go to Browse Items
    document.getElementById("browse").scrollIntoView({
        behavior: "smooth"
    });
});

// Display all items
function showItems() {
    // Clear old cards
    itemList.innerHTML = "";

    // Display every item
    items.forEach(function(item) {
        const card = makeCard(item);
        itemList.appendChild(card);
    });

    // Show message if there are no items
    document.getElementById("noItems").style.display =
        items.length === 0 ? "block" : "none";

    // Display total reports
    document.getElementById("resultCount").textContent =
        "Total Reports: " + items.length;

    // Update dashboard
    updateStatistics();
}

// Create an item card
function makeCard(item) {

    const card = document.createElement("div");
    card.className = "item-card";

    // Show item type
    const top = document.createElement("div");
    top.className = "card-top";
    const type = document.createElement("span");
    type.className = "badge " + item.type.toLowerCase();
    type.textContent = item.type;
    // Show item status
    const status = document.createElement("span");
    status.className = "badge " +
        (item.resolved ? "resolved" : "found");
    status.textContent = item.resolved ? "Resolved" : "Open";
    top.append(type, status);

    // Show item name
    const title = document.createElement("h3");
    title.textContent = item.name;

    // Show description
    const description = document.createElement("p");
    description.className = "item-description";
    description.textContent = item.description;

    // Show item details
    const details = document.createElement("div");
    details.className = "item-details";

    const detailLines = [
        "Category: " + item.category,
        "Location: " + item.location,
        "Date: " + item.date,
        "Contact: " + item.contact
    ];

    detailLines.forEach(function(line) {
        const p = document.createElement("p");
        p.textContent = line;
        details.appendChild(p);
    });

    // Create buttons
    const buttons = document.createElement("div");
    buttons.className = "card-buttons";

    // Mark Resolved button
    if (!item.resolved) {
        const resolveButton = document.createElement("button");
        resolveButton.textContent = "Mark Resolved";
        resolveButton.addEventListener("click", function() {
            resolveItem(item.id);
        });
        buttons.appendChild(resolveButton);
    }

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function() {
        deleteItem(item.id);
    });
    buttons.appendChild(deleteButton);

    // Add everything to the card
    card.append(top, title, description, details, buttons);
    return card;
}

// Mark an item as resolved
function resolveItem(id) {
    items = items.map(function(item) {

        if (item.id === id) {
            item.resolved = true;
        }
        return item;
    });
    saveItems();
    showItems();
}

// Delete an item
function deleteItem(id) {
    const answer = confirm("Do you want to delete this report?");

    if (answer) {
        items = items.filter(function(item) {
            return item.id !== id;
        });
        saveItems();
        showItems();
    }
}

// Update dashboard statistics
function updateStatistics() {

    document.getElementById("totalCount").textContent =
        items.length;
    const lost = items.filter(function(item) {
        return item.type === "Lost" && !item.resolved;
    });

    const found = items.filter(function(item) {
        return item.type === "Found" && !item.resolved;

    });

    const done = items.filter(function(item) {
        return item.resolved;
    });

    document.getElementById("lostCount").textContent =
        lost.length;
    document.getElementById("foundCount").textContent =
        found.length;
    document.getElementById("doneCount").textContent =
        done.length;
}

// Set today's date automatically
document.getElementById("itemDate").value =
    new Date().toLocaleDateString("en-CA");

// Display saved items when website opens
showItems();
