import { saveList, loadList } from "./storage.js";
import { listenOnMenu } from "./menu.js";

const INITIAL_PERFUMES = [
    { id: 1, name: "Rose de Nuit", concentration: "Parfum", price: 150 },
    { id: 2, name: "Ambre Rare", concentration: "Extrait", price: 290 },
    { id: 3, name: "Éclat d'Or", concentration: "Parfum", price: 150 }
];

let perfumes = loadList();
if (perfumes === null) {
    perfumes = INITIAL_PERFUMES;
}

let editingId = null;

function addPerfume(name, concentration, price) {
    perfumes.push({ id: Date.now(), name: name, concentration: concentration, price: price });
}

function findPerfume(targetId) {
    return perfumes.find(function (perfume) {
        return perfume.id === targetId;
    });
}

function updatePerfume(targetId, name, concentration, price) {
    perfumes = perfumes.map(function (perfume) {
        if (perfume.id === targetId) {
            return { id: perfume.id, name: name, concentration: concentration, price: price };
        }
        return perfume;
    });
}

function removePerfume(targetId) {
    perfumes = perfumes.filter(function (perfume) {
        return perfume.id !== targetId;
    });
}

function escapeText(text) {
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;");
}

function renderPerfumes() {
    const tableBody = document.getElementById("perfume-table-body");

    if (perfumes.length === 0) {
        tableBody.innerHTML = "<tr><td colspan=\"4\">No hay perfumes en el catálogo.</td></tr>";
        return;
    }

    const rows = perfumes.map(function (perfume) {
        return "<tr>" +
            "<td><strong>" + escapeText(perfume.name) + "</strong></td>" +
            "<td>" + perfume.concentration + "</td>" +
            "<td>" + perfume.price + "&euro;</td>" +
            "<td>" +
            "<button type=\"button\" class=\"button table-button\" data-action=\"edit\" data-id=\"" + perfume.id + "\">Editar</button> " +
            "<button type=\"button\" class=\"button table-button\" data-action=\"delete\" data-id=\"" + perfume.id + "\">Eliminar</button>" +
            "</td>" +
            "</tr>";
    });

    tableBody.innerHTML = rows.join("");
}

function resetForm() {
    editingId = null;
    document.getElementById("perfume-name").value = "";
    document.getElementById("perfume-concentration").value = "Parfum";
    document.getElementById("perfume-price").value = "";
    document.getElementById("form-error").textContent = "";
    document.getElementById("save-perfume-btn").textContent = "Añadir Perfume";
    document.getElementById("cancel-edit-btn").style.display = "";
}

function startEditing(targetId) {
    const perfume = findPerfume(targetId);

    editingId = targetId;
    document.getElementById("perfume-name").value = perfume.name;
    document.getElementById("perfume-concentration").value = perfume.concentration;
    document.getElementById("perfume-price").value = perfume.price;
    document.getElementById("save-perfume-btn").textContent = "Guardar Cambios";
    document.getElementById("cancel-edit-btn").style.display = "inline-block";
}

function validateForm(event) {
    event.preventDefault();

    const name = document.getElementById("perfume-name").value.trim();
    const concentration = document.getElementById("perfume-concentration").value;
    const price = Number(document.getElementById("perfume-price").value);
    const errorMessage = document.getElementById("form-error");

    if (name === "") {
        errorMessage.textContent = "El nombre no puede estar vacío.";
    } else if (price <= 0) {
        errorMessage.textContent = "El precio debe ser mayor que 0.";
    } else {
        if (editingId === null) {
            addPerfume(name, concentration, price);
        } else {
            updatePerfume(editingId, name, concentration, price);
        }
        saveList(perfumes);
        renderPerfumes();
        resetForm();
    }
}

function handleTableClick(event) {
    const action = event.target.getAttribute("data-action");

    if (action === null) {
        return;
    }

    const targetId = Number(event.target.getAttribute("data-id"));

    if (action === "edit") {
        startEditing(targetId);
    }

    if (action === "delete") {
        removePerfume(targetId);
        saveList(perfumes);
        renderPerfumes();
        resetForm();
    }
}

function listenOnCatalog() {
    document.getElementById("perfume-form").addEventListener("submit", validateForm);
    document.getElementById("cancel-edit-btn").addEventListener("click", resetForm);
    document.getElementById("perfume-table-body").addEventListener("click", handleTableClick);
}

listenOnMenu();
listenOnCatalog();
renderPerfumes();