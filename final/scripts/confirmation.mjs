import { fieldNames } from "./fields.mjs";

const parameters = new URLSearchParams(window.location.search);
const details = document.querySelector("#plan-details");
const status = document.querySelector("#plan-status");
const plannerLink = document.querySelector("#planner-link");

const values = fieldNames.map((name) => [name, parameters.get(name)]);
if (values.every(([, value]) => value !== null && value.trim() !== "")) {
    values.forEach(([name, value]) => {
        details.querySelector(`[data-field="${name}"]`).textContent =
            name === "duration" ? `${value} minutes` : value;
    });
    details.hidden = false;
    status.hidden = true;
    plannerLink.href = `planner.html?${new URLSearchParams(values)}`;
    plannerLink.textContent = "Edit this plan";
} else {
    status.textContent = "Open the session planner to create a plan.";
}
