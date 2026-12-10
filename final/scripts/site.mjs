import { projectVideoUrl } from "./video.mjs";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");
const wideLayout = window.matchMedia("(min-width: 48rem)");

function setMenu(expanded) {
    navigation.hidden = !expanded;
    menuButton.setAttribute("aria-expanded", String(expanded));
}

function resetMenu() {
    menuButton.hidden = wideLayout.matches;
    setMenu(wideLayout.matches);
}

menuButton.addEventListener("click", () => setMenu(navigation.hidden));
document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !wideLayout.matches && !navigation.hidden) {
        setMenu(false);
        menuButton.focus();
    }
});
wideLayout.addEventListener("change", resetMenu);
resetMenu();

if (projectVideoUrl) {
    const videoLink = document.querySelector("#project-video");
    videoLink.href = projectVideoUrl;
    videoLink.hidden = false;
}
