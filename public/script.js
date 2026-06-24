let currentPage = 1;
let totalPages = 1;
const limit = 5;

// Charger les plantes avec pagination
async function loadPlants(page = 1) {
    const response = await fetch(
        `http://localhost:3001/plants?page=${page}&limit=${limit}&sort=${currentSort}&order=${currentOrder}`
    );

    const result = await response.json();
    const plants = result.data;
    totalPages = result.totalPages;
    currentPage = result.page;

    const tableBody = document.querySelector("#plants-table tbody");
    tableBody.innerHTML = "";

    plants.forEach(plant => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${plant.id}</td>
            <td>${plant.name}</td>
            <td>${plant.species}</td>
            <td>${plant.sunlight}</td>
            <td>${plant.watering}</td>
            <td>${plant.pet_friendly ? "Oui" : "Non"}</td>
            <td>${plant.height_cm} cm</td>
            <td>${plant.category_label ?? "—"}</td>
            <td>
                <button class="edit-btn" data-id="${plant.id}">✏️</button>
                <button class="delete-btn" data-id="${plant.id}">🗑️</button>
            </td>
        `;

        tableBody.appendChild(row);
    });

    document.querySelector("#page-info").textContent =
        `Page ${currentPage} / ${totalPages}`;
}



// Charger les catégories
async function loadCategories() {
    const response = await fetch("http://localhost:3001/categories");
    const categories = await response.json();

    const select = document.querySelector("#category_id");
    select.innerHTML = `<option value="">Aucune</option>`;

    categories.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat.id;
        option.textContent = cat.label;
        select.appendChild(option);
    });
}

// Ajouter ou modifier une plante
document.querySelector("#plant-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const form = document.querySelector("#plant-form");
    const editId = form.dataset.editId;

    const plant = {
        name: document.querySelector("#name").value,
        species: document.querySelector("#species").value,
        sunlight: document.querySelector("#sunlight").value,
        watering: document.querySelector("#watering").value,
        pet_friendly: document.querySelector("#pet_friendly").value,
        height_cm: document.querySelector("#height_cm").value,
        category_id: document.querySelector("#category_id").value || null
    };

    if (editId) {
        await fetch(`http://localhost:3001/plants/${editId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plant)
        });

        form.dataset.editId = "";
        document.querySelector("#submit-btn").textContent = "Ajouter";
        document.querySelector("#form-title").textContent = "Ajouter une plante";

    } else {
        await fetch("http://localhost:3001/plants", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(plant)
        });
    }

    loadPlants(currentPage);
    form.reset();
});

// Pré-remplir pour modifier
document.addEventListener("click", async (e) => {
    if (e.target.classList.contains("edit-btn")) {
        const id = e.target.dataset.id;

        const response = await fetch(`http://localhost:3001/plants/${id}`);
        const plant = await response.json();

        document.querySelector("#name").value = plant.name;
        document.querySelector("#species").value = plant.species;
        document.querySelector("#sunlight").value = plant.sunlight;
        document.querySelector("#watering").value = plant.watering;
        document.querySelector("#pet_friendly").value = plant.pet_friendly;
        document.querySelector("#height_cm").value = plant.height_cm;
        document.querySelector("#category_id").value = plant.category_id ?? "";

        document.querySelector("#plant-form").dataset.editId = id;
        document.querySelector("#submit-btn").textContent = "Modifier";
        document.querySelector("#form-title").textContent = "Modifier une plante";
    }
});

// Supprimer
document.addEventListener("click", async (e) => {
    if (e.target.classList.contains("delete-btn")) {
        const id = e.target.dataset.id;

        await fetch(`http://localhost:3001/plants/${id}`, {
            method: "DELETE"
        });

        loadPlants(currentPage);
    }
});

// PAGINATION
document.querySelector("#prev-page").addEventListener("click", () => {
    if (currentPage > 1) loadPlants(currentPage - 1);
});

document.querySelector("#next-page").addEventListener("click", () => {
    if (currentPage < totalPages) loadPlants(currentPage + 1);
});

// Recherche instantanée
document.querySelector("#search").addEventListener("input", async (e) => {
    const query = e.target.value.toLowerCase();

    // On recharge la page actuelle
    const response = await fetch(`http://localhost:3001/plants?page=${currentPage}&limit=${limit}`);
    const result = await response.json();
    const plants = result.data;

    // Filtrage local
    const filtered = plants.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.species.toLowerCase().includes(query) ||
        p.sunlight.toLowerCase().includes(query) ||
        p.watering.toLowerCase().includes(query) ||
        (p.category_label ?? "").toLowerCase().includes(query)
    );

    const tableBody = document.querySelector("#plants-table tbody");
    tableBody.innerHTML = "";

    filtered.forEach(plant => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${plant.id}</td>
            <td>${plant.name}</td>
            <td>${plant.species}</td>
            <td>${plant.sunlight}</td>
            <td>${plant.watering}</td>
            <td>${plant.pet_friendly ? "Oui" : "Non"}</td>
            <td>${plant.height_cm} cm</td>
            <td>${plant.category_label ?? "—"}</td>
            <td>
                <button class="edit-btn" data-id="${plant.id}">✏️</button>
                <button class="delete-btn" data-id="${plant.id}">🗑️</button>
            </td>
        `;

        tableBody.appendChild(row);
    });
});
let currentSort = "id";
let currentOrder = "asc";

document.querySelectorAll("th[data-sort]").forEach(th => {
    th.style.cursor = "pointer";

    th.addEventListener("click", () => {
        const sort = th.dataset.sort;

        if (currentSort === sort) {
            currentOrder = currentOrder === "asc" ? "desc" : "asc";
        } else {
            currentSort = sort;
            currentOrder = "asc";
        }

        loadPlants(currentPage);
    });
});



// Démarrage
loadPlants();
loadCategories();
