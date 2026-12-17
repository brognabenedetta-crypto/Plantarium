const SUPABASE_URL = "https://lrihuzrbnwohtexhbtyl.supabase.co";
const SUPABASE_KEY = "sb_publishable_P4QxwPM9LiRELT5_nXgL_A_JcMirbe_";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const statusEl = document.querySelector("#swiper-status");
const swiperWrapper = document.querySelector("#gbif-swiper-wrapper");

// SCRIVI QUI I NOMI DELLE TUE NUOVE FOTO (dentro la cartella assets/)
const SWIPER_CUSTOM_IMAGES = {
    "monstera": "assets/monstera swiper.jpg",
    "uccello del paradiso": "assets/uccello del paradiso swiper.jpg",
    "pothos": "assets/photos swiper.jpg",
    "photos": "assets/photos swiper.jpg"
};

function clean(value) {
    return String(value ?? "").trim();
}

async function fetchGbifInfo(scientificName) {
    if (!scientificName) {
        return { genus: "N/D", rank: "N/D", occurrences: "N/D" };
    }

    const url = new URL("https://api.gbif.org/v1/species/match");
    url.searchParams.set("kingdom", "Plantae");
    url.searchParams.set("name", scientificName);
    url.searchParams.set("strict", "true");

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Errore HTTP GBIF: ${response.status}`);
    }

    const data = await response.json();

    if (!data.scientificName || data.matchType === "NONE") {
        return { genus: "Non trovato", rank: "Non trovato", occurrences: "N/D" };
    }

    let occurrences = "N/D";
    if (data.usageKey) {
        const countUrl = new URL("https://api.gbif.org/v1/occurrence/count");
        countUrl.searchParams.set("taxonKey", data.usageKey);
        const countRes = await fetch(countUrl);
        if (countRes.ok) {
            const countNum = await countRes.json();
            if (typeof countNum === "number") {
                occurrences = countNum.toLocaleString("it-IT");
            }
        }
    }

    return {
        genus: data.genus || "N/D",
        rank: data.rank || "N/D",
        occurrences
    };
}

function selectOnePerCategory(allPlants) {
    const preferredOrder = [
        "Pianta da interno",
        "Pianta ornamentale",
        "Pianta rampicante"
    ];

    const byCategory = new Map();

    for (const plant of allPlants) {
        if (!plant.category) continue;
        const key = plant.category.toLocaleLowerCase("it");
        if (!byCategory.has(key)) {
            byCategory.set(key, plant);
        }
    }

    const selected = [];
    for (const cat of preferredOrder) {
        const match = byCategory.get(cat.toLocaleLowerCase("it"));
        if (match) {
            selected.push(match);
            byCategory.delete(cat.toLocaleLowerCase("it"));
        }
    }

    for (const remaining of byCategory.values()) {
        selected.push(remaining);
    }

    return selected;
}

async function initHomeSwiper() {
    try {
        const { data, error } = await supabaseClient
            .from("piante")
            .select("id, nome_comune, nome_scientifico, categoria, descrizione, immagine_url")
            .order("id", { ascending: true });

        if (error) throw error;

        const allPlants = (data ?? [])
            .map(row => ({
                commonName: clean(row.nome_comune),
                scientificName: clean(row.nome_scientifico),
                category: clean(row.categoria),
                description: clean(row.descrizione),
                image: clean(row.immagine_url)
            }))
            .filter(p => p.commonName || p.scientificName);

        const representativePlants = selectOnePerCategory(allPlants);

        if (representativePlants.length === 0) {
            statusEl.textContent = "Nessuna tipologia disponibile nell’archivio.";
            return;
        }

        let gbifHasError = false;

        const gbifDataList = await Promise.all(
            representativePlants.map(plant =>
                fetchGbifInfo(plant.scientificName).catch(() => {
                    gbifHasError = true;
                    return {
                        genus: "Non disponibile",
                        rank: "Non disponibile",
                        occurrences: "Non disponibile"
                    };
                })
            )
        );

        swiperWrapper.replaceChildren();

        representativePlants.forEach((plant, index) => {
            const gbif = gbifDataList[index];

            const slide = document.createElement("div");
            slide.className = "swiper-slide";

            const card = document.createElement("article");
            card.className = "swiper-plant-card";

            const customImage =
                SWIPER_CUSTOM_IMAGES[plant.commonName.toLocaleLowerCase("it")] ||
                SWIPER_CUSTOM_IMAGES[plant.category.toLocaleLowerCase("it")];

            const imageSrc = customImage || plant.image;

            if (imageSrc) {
                const img = document.createElement("img");
                img.src = imageSrc;
                img.alt = `Immagine di ${plant.commonName || plant.scientificName}`;
                img.loading = "lazy";
                card.append(img);
            }

            const body = document.createElement("div");
            body.className = "swiper-card-body";

            if (plant.category) {
                const categoryBadge = document.createElement("span");
                categoryBadge.className = "swiper-category";
                categoryBadge.textContent = plant.category;
                body.append(categoryBadge);
            }

            const title = document.createElement("h3");
            title.textContent = plant.commonName || plant.scientificName;
            body.append(title);

            if (plant.scientificName) {
                const sciName = document.createElement("p");
                sciName.className = "scientific-name";
                sciName.textContent = plant.scientificName;
                body.append(sciName);
            }

            if (plant.description) {
                const desc = document.createElement("p");
                desc.className = "swiper-description";
                desc.textContent = plant.description;
                body.append(desc);
            }

            const gbifBox = document.createElement("dl");
            gbifBox.className = "swiper-gbif-data";

            const dtGenus = document.createElement("dt");
            dtGenus.textContent = "Genere (GBIF)";
            const ddGenus = document.createElement("dd");
            ddGenus.textContent = gbif.genus;

            const dtRank = document.createElement("dt");
            dtRank.textContent = "Rango (GBIF)";
            const ddRank = document.createElement("dd");
            ddRank.textContent = gbif.rank;

            const dtOcc = document.createElement("dt");
            dtOcc.textContent = "Osservazioni (GBIF)";
            const ddOcc = document.createElement("dd");
            ddOcc.textContent = gbif.occurrences;

            gbifBox.append(dtGenus, ddGenus, dtRank, ddRank, dtOcc, ddOcc);
            body.append(gbifBox);

            const sourceNote = document.createElement("p");
            sourceNote.className = "plant-source";
            sourceNote.style.marginTop = "12px";
            sourceNote.style.fontSize = "0.68rem";
            sourceNote.textContent = "Fonte: GBIF Species & Occurrence API (licenza secondo i dataset d’origine).";
            body.append(sourceNote);

            card.append(body);
            slide.append(card);
            swiperWrapper.append(slide);
        });

        if (gbifHasError) {
            statusEl.textContent = "Avviso: il servizio esterno GBIF non risponde al momento, ma l’archivio resta consultabile.";
            statusEl.hidden = false;
        } else {
            statusEl.hidden = true;
        }

        new Swiper(".plant-swiper", {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            grabCursor: true,
            observer: true,
            observeParents: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            }
        });
    } catch (error) {
        statusEl.textContent = "Errore nel caricamento delle tipologie o dei dati GBIF.";
        statusEl.hidden = false;
        console.error(error);
    }
}

initHomeSwiper();