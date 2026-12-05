import { entities } from "./cards.js";
import { leaders } from "./cards.js";
import { threats } from "./cards.js";
import { openModal, closeModal } from "./modalControl.js";
import { manageInputs } from "./inputControl.js";
// import { getAndSetFilters } from "./getAndSetFilters.js";
import { getAndSetOrder } from "./getAndSetOrder.js";
import { placeEntities } from "./placeEntities.js";
let filters = document.querySelectorAll(".js_criteria");


let array = entities;
// array = getAndSetFilters(array);
array = getAndSetOrder(array);
placeEntities(array);
displayResultsCount();
function displayResultsCount() {
    let entityContainer = document.querySelector(".entities");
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
    let entityContainer = document.querySelector(".entities");
    entityContainer.innerHTML = "";
    let array = entities;
    // array = getAndSetFilters(array);
    array = getAndSetOrder(array);
    placeEntities(array);
    displayResultsCount();
}

// If element is a card, open modal showing that card
document.body.addEventListener('click', (e) => {
    let element = e.target;
    if (element.classList.contains("entities__entity")) {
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