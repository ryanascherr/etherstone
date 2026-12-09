export function placeEntities(array) {
    array.forEach(function(entity, index){
        let container = document.querySelector('.js_cards-entities');
        let htmlString = `
            <img loading="lazy" class="cards__card" src="./img/entities/${entity.id}.jpg" alt="${entity.name}">
        `;
        container.insertAdjacentHTML('beforeend', htmlString);
    });
}