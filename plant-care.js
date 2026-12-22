const FAVORITES_KEY = "plantarium-favorites";
const CARE_LOGS_KEY = "plantarium-care-logs";
const WATERING_HISTORY_KEY = "plantarium-watering-history";

const PLANT_CARE_GUIDES = {
    "monstera": {
        rinvaso: "Ogni 2 anni in primavera, usando un vaso leggermente più grande e terriccio drenante con perlite o corteccia.",
        potatura: "Taglia solo le foglie gialle alla base e pulisci spesso quelle sane con un panno umido.",
        concime: "Concime liquido per piante verdi ogni 2 settimane da aprile a settembre."
    },
    "calathea orbifolia": {
        rinvaso: "Ogni 1–2 anni in primavera con terriccio soffice, acido e ben drenante, senza comprimere troppo le radici.",
        potatura: "Rimuovi alla base le foglie ingiallite o con bordi secchi usando forbici pulite.",
        concime: "Concime liquido molto diluito una volta al mese in primavera ed estate; sospendi in inverno."
    },
    "anturio": {
        rinvaso: "Ogni 2 anni in primavera in un vaso solo poco più grande, con terriccio arioso (torba, perlite e corteccia).",
        potatura: "Recidi alla base le foglie vecchie e gli steli dei fiori ormai secchi per favorire nuove fioriture.",
        concime: "Concime per piante fiorite a metà dose ogni 3–4 settimane nella stagione di crescita."
    },
    "uccello del paradiso": {
        rinvaso: "Ogni 2–3 anni in primavera: fiorisce meglio se le radici stanno leggermente strette.",
        potatura: "Rimuovi gli steli sfioriti e le foglie esterne rovinate con forbici pulite.",
        concime: "Concime per piante fiorite ogni 15 giorni durante primavera ed estate."
    },
    "pothos": {
        rinvaso: "Ogni 1–2 anni in primavera quando le radici escono dai fori di scolo.",
        potatura: "Spunta i rami troppo lunghi per stimolare la crescita di nuovi getti alla base.",
        concime: "Concime liquido universale una volta al mese nei mesi caldi."
    },
    "palma da salotto": {
        rinvaso: "Solo ogni 2–3 anni in primavera, perché ha un apparato radicale delicato e preferisce non essere disturbata.",
        potatura: "Taglia solo le fronde completamente secche alla base; non tagliare il fusto centrale.",
        concime: "Concime per piante verdi molto diluito una volta al mese da aprile ad agosto."
    },
    "giglio della pace": {
        rinvaso: "Ogni 1–2 anni in primavera quando il vaso è pieno di radici, usando terriccio universale drenante.",
        potatura: "Taglia alla base i fiori quando diventano verdi o marroni e rimuovi le foglie gialle.",
        concime: "Concime bilanciato per piante fiorite ogni 3–4 settimane in primavera ed estate."
    },
    "felce di boston": {
        rinvaso: "Ogni 1–2 anni in primavera in un vaso leggermente più largo, con terriccio ricco e torboso.",
        potatura: "Elimina alla base le fronde secche o ingiallite per mantenere la pianta ariosa e ordinata.",
        concime: "Concime liquido leggero per piante verdi una volta al mese nella bella stagione."
    },
    "pianta ragno": {
        rinvaso: "Ogni 1–2 anni in primavera quando le radici carnose spingono fuori dal vaso.",
        potatura: "Taglia le punte secche con forbici pulite; puoi rimuovere i germogli sugli steli per farne nuove piantine.",
        concime: "Concime universale ogni 2–3 settimane da marzo a settembre."
    },
    "cocco": {
        rinvaso: "Ogni 2 anni in primavera in un vaso profondo con drenaggio abbondante e terriccio misto a sabbia.",
        potatura: "Rimuovi solo le foglie completamente secche alla base, senza danneggiare la parte centrale.",
        concime: "Concime specifico per palme (con potassio e magnesio) una volta al mese nei mesi caldi."
    },
    "dracena": {
        rinvaso: "Ogni 2 anni in primavera usando un vaso stabile e terriccio universale ben drenato.",
        potatura: "Togli le foglie inferiori secche e spolvera regolarmente le foglie con un panno morbido umido.",
        concime: "Concime per piante verdi ogni 3–4 settimane da aprile a settembre."
    },
    "guzmania": {
        rinvaso: "Non richiede quasi mai rinvasi perché ha radici piccole; dopo la fioritura si possono separare i germogli laterali.",
        potatura: "Rimuovi la brattea colorata e le foglie secche della pianta madre solo quando sono del tutto appassite.",
        concime: "Concime molto diluito ogni 4–6 settimane in estate, direttamente nel terreno o leggermente nebulizzato."
    },
    "orchidea farfalla": {
        rinvaso: "Ogni 2 anni a fine fioritura, sostituendo la corteccia di pino (bark) e usando un vaso trasparente forato.",
        potatura: "Taglia lo stelo sfiorito sopra il 2° o 3° nodo se è verde; recidi alla base solo se è completamente secco.",
        concime: "Concime specifico per orchidee molto diluito ogni 2–3 settimane nel periodo di crescita attiva."
    },
    "aralia giapponese": {
        rinvaso: "Ogni 2 anni in primavera in un vaso capiente con terriccio fertile e buon drenaggio.",
        potatura: "A inizio primavera accorcia i rami troppo lunghi o disordinati e rimuovi le foglie rovinate.",
        concime: "Concime liquido per piante verdi ogni 2 settimane da primavera a inizio autunno."
    },
    "loto sacro": {
        rinvaso: "Ogni 1–2 anni a fine inverno o inizio primavera, dividendo i rizomi in un contenitore largo senza fori di scolo.",
        potatura: "Taglia le foglie ingiallite e i fiori appassiti appena sopra il livello dell’acqua.",
        concime: "Pastiglie di concime a lento rilascio per piante acquatiche da inserire nel fango 1–2 volte a stagione."
    }
};

const favoritesGrid = document.querySelector("#favorites-grid");
const favoritesStatus = document.querySelector("#favorites-status");
const careFilters = document.querySelector("#care-filters");

const calMonthLabel = document.querySelector("#cal-month-label");
const calDaysGrid = document.querySelector("#calendar-days");
const calDetail = document.querySelector("#calendar-day-detail");
const calPrev = document.querySelector("#cal-prev");
const calNext = document.querySelector("#cal-next");

let selectedDifficulty = "all";
let currentCalDate = new Date();
currentCalDate.setDate(1);

function getFavorites() {
    try {
        const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY));
        return Array.isArray(favorites) ? favorites : [];
    } catch {
        return [];
    }
}

function getCareLogs() {
    try {
        const logs = JSON.parse(localStorage.getItem(CARE_LOGS_KEY));
        return logs && typeof logs === "object" ? logs : {};
    } catch {
        return {};
    }
}

function saveCareLogs(logs) {
    localStorage.setItem(CARE_LOGS_KEY, JSON.stringify(logs));
}

function getWateringHistory() {
    try {
        const history = JSON.parse(localStorage.getItem(WATERING_HISTORY_KEY));
        return history && typeof history === "object" ? history : {};
    } catch {
        return {};
    }
}

function saveWateringHistory(history) {
    localStorage.setItem(WATERING_HISTORY_KEY, JSON.stringify(history));
}

function getTodayKey() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
}

function formatToday() {
    return new Date().toLocaleDateString("it-IT", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function addSpec(list, label, value) {
    if (!value) return;
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = value;
    list.append(dt, dd);
}

function renderCalendar() {
    const year = currentCalDate.getFullYear();
    const month = currentCalDate.getMonth();
    const history = getWateringHistory();
    const todayKey = getTodayKey();

    calMonthLabel.textContent = currentCalDate.toLocaleDateString("it-IT", {
        month: "long",
        year: "numeric"
    });

    calDaysGrid.replaceChildren();

    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < startOffset; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty";
        calDaysGrid.append(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const mStr = String(month + 1).padStart(2, "0");
        const dStr = String(day).padStart(2, "0");
        const dateKey = `${year}-${mStr}-${dStr}`;
        const wateredPlants = Array.isArray(history[dateKey]) ? history[dateKey] : [];

        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "calendar-day";
        cell.textContent = String(day);

        if (dateKey === todayKey) {
            cell.classList.add("today");
        }

        if (wateredPlants.length > 0) {
            cell.classList.add("watered");
            cell.title = `Annaffiate: ${wateredPlants.join(", ")}`;
            cell.addEventListener("click", () => {
                const formatted = new Date(year, month, day).toLocaleDateString("it-IT", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                });
                calDetail.textContent = `Il ${formatted} hai annaffiato: ${wateredPlants.join(", ")}.`;
            });
        }

        calDaysGrid.append(cell);
    }
}

calPrev.addEventListener("click", () => {
    currentCalDate.setMonth(currentCalDate.getMonth() - 1);
    renderCalendar();
});

calNext.addEventListener("click", () => {
    currentCalDate.setMonth(currentCalDate.getMonth() + 1);
    renderCalendar();
});

function renderFilters(favorites) {
    careFilters.replaceChildren();
    if (favorites.length === 0) return;

    const difficulties = [...new Set(
        favorites
            .map(p => (p.difficulty || "").trim())
            .filter(Boolean)
    )].sort((a, b) => a.localeCompare(b, "it"));

    if (difficulties.length <= 1) return;

    const options = [{ label: "Tutte", value: "all" }];
    for (const diff of difficulties) {
        options.push({ label: diff, value: diff });
    }

    for (const opt of options) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "care-filter-btn";
        btn.textContent = opt.label;
        btn.setAttribute("aria-pressed", String(selectedDifficulty === opt.value));
        btn.addEventListener("click", () => {
            selectedDifficulty = opt.value;
            renderFavorites();
        });
        careFilters.append(btn);
    }
}

function renderFavorites() {
    const favorites = getFavorites();
    const careLogs = getCareLogs();
    favoritesGrid.replaceChildren();

    if (favorites.length === 0) {
        careFilters.replaceChildren();
        favoritesStatus.textContent = "Non hai ancora piante preferite.";

        const message = document.createElement("p");
        message.className = "care-empty";
        message.append(document.createTextNode("Vai al "));

        const link = document.createElement("a");
        link.href = "plant-archive.html";
        link.textContent = "Plant archive";

        message.append(
            link,
            document.createTextNode(" per aggiungere una pianta ai preferiti.")
        );

        favoritesGrid.append(message);
        renderCalendar();
        return;
    }

    renderFilters(favorites);

    const visibleFavorites = selectedDifficulty === "all"
        ? favorites
        : favorites.filter(p => (p.difficulty || "").trim() === selectedDifficulty);

    favoritesStatus.textContent =
        visibleFavorites.length === 1
            ? "1 pianta preferita"
            : `${visibleFavorites.length} piante preferite`;

    for (const plant of visibleFavorites) {
        const plantId = String(plant.id);
        const plantName = plant.commonName || plant.scientificName || "Pianta";
        const plantLog = careLogs[plantId] || {};

        const card = document.createElement("article");
        card.className = "care-card";

        // Colonna sinistra: foto + azioni rapide
        const mediaCol = document.createElement("div");
        mediaCol.className = "care-card-media";

        if (plant.image) {
            const image = document.createElement("img");
            image.src = plant.image;
            image.alt = `Immagine di ${plantName}`;
            image.loading = "lazy";
            mediaCol.append(image);
        }

        const waterStatus = document.createElement("p");
        waterStatus.className = "water-status";
        waterStatus.textContent = plantLog.lastWatered
            ? `Ultima annaffiatura: ${plantLog.lastWatered}`
            : "Nessuna annaffiatura registrata";

        const waterBtn = document.createElement("button");
        waterBtn.type = "button";
        waterBtn.className = "water-btn";
        waterBtn.textContent = "Segna come annaffiata oggi";
        waterBtn.addEventListener("click", () => {
            const updatedLogs = getCareLogs();
            updatedLogs[plantId] = {
                ...(updatedLogs[plantId] || {}),
                lastWatered: formatToday()
            };
            saveCareLogs(updatedLogs);
            waterStatus.textContent = `Ultima annaffiatura: ${updatedLogs[plantId].lastWatered}`;

            const todayKey = getTodayKey();
            const history = getWateringHistory();
            if (!Array.isArray(history[todayKey])) {
                history[todayKey] = [];
            }
            if (!history[todayKey].includes(plantName)) {
                history[todayKey].push(plantName);
                saveWateringHistory(history);
            }
            renderCalendar();
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "remove-favorite";
        removeButton.textContent = "Rimuovi dai preferiti";
        removeButton.setAttribute("aria-label", `Rimuovi ${plantName} dai preferiti`);

        removeButton.addEventListener("click", () => {
            const updatedFavorites = getFavorites().filter(
                favorite => String(favorite.id) !== plantId
            );
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
            if (selectedDifficulty !== "all") {
                const stillExists = updatedFavorites.some(
                    p => (p.difficulty || "").trim() === selectedDifficulty
                );
                if (!stillExists) selectedDifficulty = "all";
            }
            renderFavorites();
        });

        const mediaActions = document.createElement("div");
        mediaActions.className = "care-media-actions";
        mediaActions.append(waterStatus, waterBtn, removeButton);
        mediaCol.append(mediaActions);

        // Colonna destra: titolo, schede tecniche e note personali
        const body = document.createElement("div");
        body.className = "care-card-body";

        const header = document.createElement("div");
        header.className = "care-card-header";

        const name = document.createElement("span");
        name.className = "common-name";
        name.textContent = plantName;
        header.append(name);

        if (plant.scientificName) {
            const scientificName = document.createElement("span");
            scientificName.className = "scientific-name";
            scientificName.textContent = plant.scientificName;
            header.append(scientificName);
        }

        if (plant.category) {
            const category = document.createElement("span");
            category.className = "card-category";
            category.textContent = plant.category;
            header.append(category);
        }

        body.append(header);

        const specsWrap = document.createElement("div");
        specsWrap.className = "care-specs-wrap";

        const specs = document.createElement("dl");
        specs.className = "care-specs";
        addSpec(specs, "Difficoltà", plant.difficulty);
        addSpec(specs, "Luce", plant.light);
        addSpec(specs, "Acqua", plant.water);
        addSpec(specs, "Umidità", plant.humidity);
        if (specs.children.length > 0) {
            specsWrap.append(specs);
        }

        const plantKey = (plant.commonName || "").trim().toLocaleLowerCase("it");
        const specificGuide = PLANT_CARE_GUIDES[plantKey];

        if (specificGuide) {
            const guideBox = document.createElement("dl");
            guideBox.className = "care-specs";
            addSpec(guideBox, "Rinvaso", specificGuide.rinvaso);
            addSpec(guideBox, "Potatura", specificGuide.potatura);
            addSpec(guideBox, "Concime", specificGuide.concime);
            if (guideBox.children.length > 0) {
                specsWrap.append(guideBox);
            }
        }

        if (specsWrap.children.length > 0) {
            body.append(specsWrap);
        }

        const noteBlock = document.createElement("div");
        noteBlock.className = "care-tracker";

        const noteLabel = document.createElement("label");
        noteLabel.className = "care-note-label";
        const noteId = `note-${plantId}`;
        noteLabel.setAttribute("for", noteId);
        noteLabel.textContent = "Note personali";

        const noteInput = document.createElement("textarea");
        noteInput.id = noteId;
        noteInput.className = "care-note";
        noteInput.placeholder = "Es. spostata vicino alla finestra…";
        noteInput.value = plantLog.note || "";
        noteInput.addEventListener("input", () => {
            const updatedLogs = getCareLogs();
            updatedLogs[plantId] = {
                ...(updatedLogs[plantId] || {}),
                note: noteInput.value
            };
            saveCareLogs(updatedLogs);
        });

        noteBlock.append(noteLabel, noteInput);
        body.append(noteBlock);

        card.append(mediaCol, body);
        favoritesGrid.append(card);
    }

    renderCalendar();
}

renderFavorites();