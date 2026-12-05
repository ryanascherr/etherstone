export function placeEntities(array) {
    array.forEach(function(entity, index){
        let container = document.querySelector('.entities');
        let htmlString = `
            <img loading="lazy" class="entities__entity" src="./img/entities/${entity.id}.png" alt="${entity.name}">
        `;
        container.insertAdjacentHTML('beforeend', htmlString);
    });
}