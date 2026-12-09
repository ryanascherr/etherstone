export function manageInputs(clickedInput) {
    if (clickedInput.classList.contains("js_order")) {
        manageOrderInputs(clickedInput);
    }
    if (clickedInput.classList.contains("js_order-type")) {
        manageOrderTypeInputs(clickedInput);
    }
    if (clickedInput.classList.contains("js_faction")) {
        manageFactionInputs(clickedInput);
    }
    if (clickedInput.classList.contains("js_type")) {
        manageTypeInputs(clickedInput);
    }
}

function manageOrderInputs(clickedInput) {
    document.querySelectorAll('.js_order').forEach(input => {
        input.checked = false;
    });
    clickedInput.checked = true;
}

function manageOrderTypeInputs(clickedInput) {
    document.querySelectorAll('.js_order-type').forEach(input => {
        input.checked = false;
    });
    clickedInput.checked = true;
}

function manageFactionInputs(clickedInput) {
    if (clickedInput.classList.contains("js_all-factions")) {
        document.querySelectorAll(".js_faction").forEach(input => {
            input.checked = false;
        });
        clickedInput.checked = true;
    } else {
        document.querySelector(".js_all-factions").checked = false;
    }

    let allFactionInputs = document.querySelectorAll(".js_faction");

    let areAnyChecked = false;
    allFactionInputs.forEach(input => {
        if (input.checked) {
            areAnyChecked = true;
        }
    })

    if (!areAnyChecked) {
        document.querySelector(".js_all-factions").checked = true;
    }
}

function manageTypeInputs(clickedInput) {
    if (clickedInput.classList.contains("js_all-types")) {
        document.querySelectorAll(".js_type").forEach(input => {
            input.checked = false;
        });
        clickedInput.checked = true;
    } else {
        document.querySelector(".js_all-types").checked = false;
    }

    let allTypeInputs = document.querySelectorAll(".js_type");

    let areAnyChecked = false;
    allTypeInputs.forEach(input => {
        if (input.checked) {
            areAnyChecked = true;
        }
    })

    if (!areAnyChecked) {
        document.querySelector(".js_all-types").checked = true;
    }
}