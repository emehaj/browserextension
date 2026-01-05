// -------------------------
//  DOM Elements
// -------------------------
const body = document.body;
const header = document.querySelector("header");
const logo = document.querySelector("img[alt='logo']");
const dayNight = document.querySelector(".day-night");
const themeIcon = document.querySelector(".moon-sun");

const buttons = document.querySelectorAll(
    ".allButton, .activeButton, .inactiveButton"
);
const extensionWrapper = document.querySelector(".extensionWrapper");

let extensions = [];
let currentFilter = "all"; // all, active, inactive
let isDarkMode = false;

// -------------------------
//  Fetch Data
// -------------------------
async function getExtensions() {
    const response = await fetch("data.json");
    extensions = await response.json();
    render();
}

// -------------------------
//  Render
// -------------------------
function render() {
    extensionWrapper.innerHTML = "";

    let filteredExtensions = extensions;

    if (currentFilter === "active") {
        filteredExtensions = extensions.filter((ex) => ex.isActive);
    } else if (currentFilter === "inactive") {
        filteredExtensions = extensions.filter((ex) => !ex.isActive);
    }

    filteredExtensions.forEach((ex) => {
        const div = document.createElement("div");
        div.className = "extension";
        div.dataset.name = ex.name;

        if (isDarkMode) div.classList.add("extensionDark");

        div.innerHTML = `
            <div class="extensionName">
                <img src="${ex.logo}" alt="extension logo">
                <div class="text">
                    <p>${ex.name}</p>
                    <p>${ex.description}</p>
                </div>
            </div>

            <div class="extensionStatus">
                <button type="button" class="removeBtn ${
                    isDarkMode ? "btnDark" : ""
                }">
                    Remove
                </button>

                <label class="switch">
                    <input type="checkbox" ${ex.isActive ? "checked" : ""}>
                    <span class="slider"></span>
                </label>
            </div>
        `;

        extensionWrapper.appendChild(div);
    });
}

// -------------------------
//  Filter Buttons
// -------------------------
function setActiveButton(clickedBtn, filter) {
    buttons.forEach((btn) => btn.classList.remove("active"));
    clickedBtn.classList.add("active");
    currentFilter = filter;
    render();
}

buttons[0].addEventListener("click", () => setActiveButton(buttons[0], "all"));

buttons[1].addEventListener("click", () =>
    setActiveButton(buttons[1], "active")
);

buttons[2].addEventListener("click", () =>
    setActiveButton(buttons[2], "inactive")
);

// -------------------------
//  Active / Inactive Toggle
// -------------------------
extensionWrapper.addEventListener("change", (e) => {
    if (!e.target.matches('input[type="checkbox"]')) return;

    const extensionEl = e.target.closest(".extension");
    const name = extensionEl.dataset.name;

    const ex = extensions.find((ex) => ex.name === name);
    ex.isActive = e.target.checked;

    render();
});

// -------------------------
//  Remove Extension
// -------------------------
extensionWrapper.addEventListener("click", (e) => {
    if (!e.target.matches(".removeBtn")) return;

    const extensionEl = e.target.closest(".extension");
    const name = extensionEl.dataset.name;

    extensions = extensions.filter((ex) => ex.name !== name);
    render();
});

// -------------------------
//  Theme Toggle
// -------------------------
dayNight.addEventListener("click", () => {
    isDarkMode = !isDarkMode;

    body.classList.toggle("bodyDark", isDarkMode);
    header.classList.toggle("headerDark", isDarkMode);
    dayNight.classList.toggle("dnDark", isDarkMode);

    buttons.forEach((btn) => btn.classList.toggle("darkButtons", isDarkMode));

    if (isDarkMode) {
        themeIcon.src = "./images/icon-sun.svg";
        logo.src = "./images/logo_white.svg";
    } else {
        themeIcon.src = "./images/icon-moon.svg";
        logo.src = "./images/logo.svg";
    }

    render();
});

getExtensions();
