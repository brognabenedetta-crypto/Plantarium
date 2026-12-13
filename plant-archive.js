const CSV_URL =
    "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzljrfhSP3avtWDiC4bbEKS0b9vbIIZ3sKpBCFuDBYKG2LlL6gfvmczPMazVQoOUao5JeE3iFFgPcW/pub?gid=0&single=true&output=csv";

const searchInput = document.querySelector("#plant-search");
const categoryFilter = document.querySelector("#category-filter");
const sortOrder = document.querySelector("#sort-order");
const status = document.querySelector("#archive-status");
const grid = document.querySelector("#plant-grid");
const dialog = document.querySelector("#plant-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeButton = document.querySelector("#dialog-close");

let plants = [];

function clean(value) {
    return String(value ?? "").trim();
}

function showStatus(message) {
    status.textContent = message;
    status.hidden = false;
}

function loadPlants() {
    if (!window.Papa) {
        showStatus("Impossibile caricare la libreria necessaria all’archivio.");
        return;
    }

    showStatus("Caricamento piante…");

    Papa.parse(CSV_URL, {
        download: true,
        header: true,
        skipEmptyLines: "greedy",
        transformHeader: header => header.trim(),

        complete(results) {
            const rows = results.data ?? [];

            plants = rows
                .map(row => ({
                    id: clean(row.id),
                    commonName: clean(row.nome_comune),
                    scientificName: clean(row.nome_scientifico),
                    family: clean(row.famiglia),
                    origin: clean(row.origine),
                    category: clean(row.categoria),
                    description: clean(row.descrizione),
                    difficulty: clean(row.difficolta),
                    light: clean(row.luce),
                    water: clean(row.acqua),
                    humidity: clean(row.umidita),
                    image: clean(row.immagine_url),
                    source: clean(row.fonte_dati)
                }))
                .filter(plant => plant.commonName || plant.scientificName);

            if (plants.length === 0) {
                grid.replaceChildren();
                showStatus("L’archivio è stato caricato, ma non contiene piante.");
                return;
            }

            populateCategories();
            renderPlants();
        },

        error() {
            grid.replaceChildren();
            showStatus("Non è stato possibile caricare l’archivio. Riprova più tardi.");
        }
    });
}

function populateCategories() {
    const categories = [...new Set(
        plants.map(plant => plant.category).filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, "it"));

    for (const category of categories) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.append(option);
    }
}

function renderPlants() {
    const query = searchInput.value.trim().toLocaleLowerCase("it");
    const selectedCategory = categoryFilter.value;

    const visiblePlants = plants
        .filter(plant => {
            const name = `${plant.commonName} ${plant.scientificName}`
                .toLocaleLowerCase("it");

            const matchesSearch = name.includes(query);
            const matchesCategory =
                selectedCategory === "all" ||
                plant.category === selectedCategory;

            return matchesSearch && matchesCategory;
        })
        .sort((a, b) => {
            const result = a.commonName.localeCompare(b.commonName, "it");
            return sortOrder.value === "asc" ? result : -result;
        });

    grid.replaceChildren();

    if (visiblePlants.length === 0) {
        showStatus("Nessuna pianta trovata: prova a cambiare ricerca o categoria.");
        return;
    }

    status.hidden = true;

    for (const plant of visiblePlants) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "plant-card";
        card.setAttribute(
            "aria-label",
            `Apri la scheda di ${plant.commonName || plant.scientificName}`
        );

        if (plant.image) {
            const image = document.createElement("img");
            image.src = plant.image;
            image.alt = `Immagine di ${plant.commonName || plant.scientificName}`;
            image.loading = "lazy";
            card.append(image);
        }

        const name = document.createElement("span");
        name.className = "common-name";
        name.textContent = plant.commonName || plant.scientificName;
        card.append(name);

        if (plant.scientificName) {
            const scientificName = document.createElement("span");
            scientificName.className = "scientific-name";
            scientificName.textContent = plant.scientificName;
            card.append(scientificName);
        }

        if (plant.category) {
            const category = document.createElement("span");
            category.className = "card-category";
            category.textContent = plant.category;
            card.append(category);
        }

        card.addEventListener("click", () => openDetails(plant));
        grid.append(card);
    }
}

function addDetail(list, label, value) {
    if (!value) return;

    const term = document.createElement("dt");
    term.textContent = label;

    const description = document.createElement("dd");
    description.textContent = value;

    list.append(term, description);
}
async function loadGbifInfo(plant, container) {
    const section = document.createElement("section");
    section.className = "gbif-info";

    const heading = document.createElement("h3");
    heading.textContent = "Informazioni scientifiche da GBIF";

    const message = document.createElement("p");
    message.setAttribute("role", "status");
    message.textContent = "Ricerca delle informazioni…";

    section.append(heading, message);
    container.append(section);

    if (!plant.scientificName) {
        message.textContent =
            "Nome scientifico non disponibile: impossibile cercare la specie.";
        return;
    }

    try {
        const url = new URL("https://api.gbif.org/v1/species/match");
        url.searchParams.set("name", plant.scientificName);
        url.searchParams.set("strict", "true");

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Risposta GBIF: ${response.status}`);
        }

        const data = await response.json();

        if (!data.scientificName || data.matchType === "NONE") {
            message.textContent =
                "GBIF non ha trovato una corrispondenza per questa specie.";
            return;
        }

        message.remove();

        const details = document.createElement("dl");

if (data.genus && data.genus !== plant.scientificName) {
    addDetail(details, "Genere", data.genus);
}

if (data.rank) {
    addDetail(details, "Rango", data.rank);
}

if (details.children.length > 0) {
    section.append(details);
} else {
    message.textContent =
        "GBIF non ha trovato informazioni aggiuntive da mostrare.";
    return;
}


        const source = document.createElement("p");
        source.className = "plant-source";
        source.textContent =
            "Fonte: GBIF Species API. La licenza dipende dai dati e dai dataset d’origine; consultare i metadati GBIF prima di riutilizzare o redistribuire queste informazioni.";

        const link = document.createElement("a");
        link.href = `https://www.gbif.org/species/${encodeURIComponent(data.usageKey)}`;
        link.textContent = "Apri la scheda della specie su GBIF";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        section.append(source, link);
    } catch (error) {
        message.textContent =
            "Le informazioni GBIF non sono al momento disponibili. Puoi comunque consultare la scheda della pianta.";
        console.error("Errore nel caricamento dei dati GBIF:", error);
    }
}

function openDetails(plant) {
    dialogContent.replaceChildren();

    const article = document.createElement("article");
    article.className = "dialog-plant";

    if (plant.image) {
        const image = document.createElement("img");
        image.src = plant.image;
        image.alt = `Immagine di ${plant.commonName || plant.scientificName}`;
        article.append(image);
    }

    const content = document.createElement("div");

    const heading = document.createElement("h2");
    heading.id = "dialog-title";
    heading.textContent = plant.commonName || plant.scientificName;
    content.append(heading);

    if (plant.scientificName) {
        const scientificName = document.createElement("p");
        scientificName.className = "scientific-name";
        scientificName.textContent = plant.scientificName;
        content.append(scientificName);
    }

    const details = document.createElement("dl");
    addDetail(details, "Famiglia botanica", plant.family);
    addDetail(details, "Origine", plant.origin);
    addDetail(details, "Categoria", plant.category);
    addDetail(details, "Difficoltà", plant.difficulty);
    addDetail(details, "Luce", plant.light);
    addDetail(details, "Acqua", plant.water);
    addDetail(details, "Umidità", plant.humidity);
    content.append(details);

    if (plant.description) {
        const description = document.createElement("p");
        description.textContent = plant.description;
        content.append(description);
    }

    if (plant.source) {
        const source = document.createElement("p");
        source.className = "plant-source";
        source.textContent = `Fonte dei dati: ${plant.source}`;
        content.append(source);
    }

   article.append(content);
dialogContent.append(article);
dialog.showModal();

loadGbifInfo(plant, content);

}

searchInput.addEventListener("input", renderPlants);
categoryFilter.addEventListener("change", renderPlants);
sortOrder.addEventListener("change", renderPlants);
closeButton.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", event => {
    if (event.target === dialog) {
        dialog.close();
    }
});

loadPlants();
