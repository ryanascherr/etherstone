export function manageInputs(clickedInput) {
    if (clickedInput.classList.contains("js_order")) {
        manageOrderInputs(clickedInput);
    }
    if (clickedInput.classList.contains("js_order-type")) {
        manageOrderTypeInputs(clickedInput);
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