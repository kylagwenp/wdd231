import { fieldNames } from "./fields.mjs";

const values = new URLSearchParams(window.location.search);
const form = document.querySelector(".plan-form");

fieldNames.forEach((name) => {
    const value = values.get(name);
    if (value !== null) {
        form.elements.namedItem(name).value = value;
    }
});

const goal = form.elements.namedItem("goal");
function validateGoal() {
    goal.setCustomValidity(goal.value.length > 0 && goal.value.trim() === ""
        ? "Enter a study goal."
        : "");
}

goal.addEventListener("input", validateGoal);
validateGoal();
