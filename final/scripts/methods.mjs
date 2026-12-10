import { loadMethods } from "./data.mjs";

const category = document.querySelector("#category");
const list = document.querySelector("#method-list");
const status = document.querySelector("#method-status");
const dialog = document.querySelector("#method-dialog");
const preferenceKey = "study-window-category";
let methods = [];

function restoreCategory() {
    try {
        const storedCategory = localStorage.getItem(preferenceKey);
        if ([...category.options].some((option) => option.value === storedCategory)) {
            category.value = storedCategory;
        }
    } catch {
        // The default category works when storage is unavailable.
    }
}

function showMethod(method) {
    document.querySelector("#method-title").textContent = method.title;
    document.querySelector("#method-category").textContent = method.category;
    document.querySelector("#method-summary").textContent = method.summary;

    const steps = method.steps.map((step) => {
        const item = document.createElement("li");
        item.textContent = step;
        return item;
    });
    document.querySelector("#method-steps").replaceChildren(...steps);

    const parameters = new URLSearchParams({
        method: method.title,
        duration: String(method.minutes),
    });
    document.querySelector("#plan-with-method").href = `planner.html?${parameters}`;
    dialog.showModal();
}

function methodCard(method) {
    const card = document.createElement("li");
    card.className = "panel method-card";

    const title = document.createElement("h3");
    title.textContent = method.title;
    const meta = document.createElement("p");
    meta.className = "method-meta";
    meta.textContent = `${method.category} · ${method.minutes} min`;
    const summary = document.createElement("p");
    summary.textContent = method.summary;
    const details = document.createElement("button");
    details.type = "button";
    details.className = "button button-outline";
    details.textContent = "View method";
    details.setAttribute("aria-label", `View method: ${method.title}`);
    details.addEventListener("click", () => showMethod(method));

    card.append(title, meta, summary, details);
    return card;
}

function renderMethods() {
    const matches = methods.filter((method) =>
        category.value === "all" || method.category === category.value
    );
    list.replaceChildren(...matches.map(methodCard));
    status.textContent = `${matches.length} ${matches.length === 1 ? "method" : "methods"} shown`;
}

category.addEventListener("change", () => {
    try {
        localStorage.setItem(preferenceKey, category.value);
    } catch {
        // Filtering still works for the current page without storage.
    }
    renderMethods();
});
category.disabled = true;

try {
    methods = await loadMethods();
    restoreCategory();
    renderMethods();
    category.disabled = false;
} catch {
    status.textContent = "Study methods couldn’t load. Refresh the page to try again.";
}
