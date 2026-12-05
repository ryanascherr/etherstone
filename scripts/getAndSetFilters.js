export function getAndSetFilters(array) {
    array = getTypes(array);

    return array;
}

function getTypes(array) {
    let follower = document.querySelector(".js_follower").checked;
    let technology = document.querySelector(".js_technology").checked;
    let ritual = document.querySelector(".js_ritual").checked;

    // if (follower) {
    //     array = array.filter(entity => entity.type === "Follower");
    // }
    // if (technology) {
    //     array = array.filter(entity => entity.type === "Technology");
    // }
    // if (ritual) {
    //     array = array.filter(entity => entity.type === "Ritual");
    // }

    array = array.filter(entity =>
        (follower && entity.type === "Follower") ||
        (technology && entity.type === "Technology") ||
        (ritual && entity.type === "Ritual")
    );

    return array;
}