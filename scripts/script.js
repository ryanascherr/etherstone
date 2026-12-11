import { entities } from "./cards.js";
import { leaders } from "./cards.js";
import { threats } from "./cards.js";
import { openModal, closeModal } from "./modalControl.js";
import { manageInputs } from "./inputControl.js";
import { getAndSetFilters } from "./getAndSetFilters.js";
import { getAndSetOrder } from "./getAndSetOrder.js";
import { placeEntities } from "./placeEntities.js";
let filters = document.querySelectorAll(".js_criteria");

let array = entities;
array = getAndSetFilters(array);
array = getAndSetOrder(array);
placeEntities(array);
displayResultsCount();
function displayResultsCount() {
    let entityContainer = document.querySelector(".js_cards-entities");
    let resultCount = entityContainer.childElementCount;
    let resultsElem = document.querySelector(".js_results-number");
    resultsElem.textContent = resultCount + " Entities Found";
}

filters.forEach(function(filter, index){
    filter.addEventListener('click', function() {
        manageInputs(filter);
        prepareForCardPlacement();
    })
})

function prepareForCardPlacement() {
    let entityContainer = document.querySelector(".js_cards-entities");
    entityContainer.innerHTML = "";
    let array = entities;
    array = getAndSetFilters(array);
    array = getAndSetOrder(array);
    placeEntities(array);
    displayResultsCount();
}

// If element is a card, open modal showing that card
document.body.addEventListener('click', (e) => {
    let element = e.target;
    if (element.classList.contains("cards__card")) {
        let src = element.getAttribute('src');
        openModal(src);
    }
});

document.body.addEventListener('click', (e) => {
    if (e.target.closest('.modal')) {
        closeModal();
    }
});

document.documentElement.addEventListener('keyup', (e) => {
    let shouldCloseModal = false;

    if (e.key === 'Backspace' && document.querySelector('.modal').classList.contains('open')) {
        shouldCloseModal = true;
    }

    if (e.key === 'Escape' && document.querySelector('.modal').classList.contains('open')) {
        shouldCloseModal = true;
    }

    if (shouldCloseModal) {
        closeModal();
    }
});

// When a tab is clicked, hide all tab containers then show the correct one
document.body.addEventListener('click', function(event) {
    if (event.target.classList.contains("js_tab")) {
        let tabElems = document.querySelectorAll(".js_tab");
        let tabContainers = document.querySelectorAll(".tab")
        let entitiesTab = document.querySelector(".tab-entities");
        let leadersTab = document.querySelector(".tab-leaders");
        let threatsTab = document.querySelector(".tab-threats");

        tabElems.forEach((tab) => {
            tab.classList.remove("active");
        });

        event.target.classList.add("active");

        tabContainers.forEach((tabContainer) => {
            tabContainer.classList.add("hidden");
        });

        if (event.target.classList.contains("js_entities")) {
            entitiesTab.classList.remove("hidden");
        }
        if (event.target.classList.contains("js_leaders")) {
            leadersTab.classList.remove("hidden");
        }
        if (event.target.classList.contains("js_threats")) {
            threatsTab.classList.remove("hidden");
        }
    }
});

document.body.addEventListener('click', (e) => {
    let element = e.target;
    if (element.classList.contains("js_dice-number")) {
        if (element.checked) {
            document.querySelector(".js_dice-number-container").classList.remove("hidden");
        } else {
            document.querySelector(".js_dice-number-container").classList.add("hidden");
        }
    }
});