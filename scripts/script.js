import { entities } from "./cards.js";

console.log(entities);

entities.forEach( function(entity, index) {
    const img = document.createElement('img');
    img.src = './img/entities/' + entity.id + '.png';
    img.alt = 'Photo';
    // img.height = 500;
    img.className = 'my-image';

    document.querySelector('.test').append(img);
});