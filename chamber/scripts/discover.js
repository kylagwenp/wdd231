import { places } from "../data/places.mjs";

const lastVisitKey = "tanay-discover-last-visit";
const millisecondsPerDay = 24 * 60 * 60 * 1000;
const visitMessage = document.querySelector("#visit-message");

function showVisitMessage() {
    const now = Date.now();
    let previousVisit;

    try {
        previousVisit = Number(localStorage.getItem(lastVisitKey));
        localStorage.setItem(lastVisitKey, String(now));
    } catch {
        // Keep the welcome message when storage is unavailable.
        return;
    }

    if (!Number.isFinite(previousVisit) || previousVisit <= 0 || previousVisit > now) return;

    const days = Math.floor((now - previousVisit) / millisecondsPerDay);
    visitMessage.textContent = days < 1
        ? "Back so soon! Awesome!"
        : `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}

const dialog = document.querySelector("#place-details");
const dialogTitle = document.querySelector("#place-title");
const dialogDescription = document.querySelector("#place-description");
const dialogMap = document.querySelector("#place-map");
const dialogCredit = document.querySelector("#place-credit");

function showPlaceDetails(place) {
    dialogTitle.textContent = place.name;
    dialogDescription.textContent = place.details;
    dialogMap.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ", " + place.address)}`;
    dialogCredit.textContent = place.photographer;
    dialogCredit.href = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(place.originalPhoto.replaceAll(" ", "_"))}`;
    dialog.showModal();
}

function createPlaceCard(place, index) {
    const card = document.createElement("article");
    card.className = "place-card";

    const title = document.createElement("h2");
    title.textContent = place.name;

    const photo = document.createElement("figure");
    const image = document.createElement("img");
    image.src = `images/${place.id}.webp`;
    image.alt = place.alt;
    image.width = 300;
    image.height = 200;
    image.loading = index === 0 ? "eager" : "lazy";
    photo.append(image);

    const summary = document.createElement("p");
    summary.textContent = place.description;

    const location = document.createElement("address");
    location.textContent = place.address;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    button.textContent = "Learn More";
    button.setAttribute("aria-label", `Learn More about ${place.name}`);
    button.addEventListener("click", () => showPlaceDetails(place));

    card.append(title, photo, summary, location, button);
    return card;
}

showVisitMessage();
document.querySelector("#places").append(...places.map(createPlaceCard));
