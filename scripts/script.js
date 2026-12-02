import { entities } from "./cards.js";
import { leaders } from "./cards.js";
import { threats } from "./cards.js";

threats.forEach( function(threat, index) {
    // if (leader.faction != "Void") return;
    const img = document.createElement('img');
    img.src = './img/threats/' + threat.id + '.png';
    img.alt = threat.name;
    // img.height = 500;
    img.className = 'my-image';

    document.querySelector('.test').append(img);
});