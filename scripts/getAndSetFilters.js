export function getAndSetFilters(array) {
    array = getTypes(array);
    array = getTriggers(array);
    array = getIcons(array);
    array = getFactions(array);

    return array;
}

function getTriggers(array) {
    let instant = document.querySelector(".js_instant").checked;
    let preCast = document.querySelector(".js_pre-cast").checked;
    let persistent = document.querySelector(".js_persistent").checked;
    let endGame = document.querySelector(".js_end-game").checked;
    let attack = document.querySelector(".js_attack").checked;
    let diceColor = document.querySelector(".js_dice-color").checked;
    let diceNumber = document.querySelector(".js_dice-number").checked;

    if (instant) {
        array = array.filter(entity => entity.hasInstantTrigger);
    }
    if (preCast) {
        array = array.filter(entity => entity.hasPreCastTrigger);
    }
    if (persistent) {
        array = array.filter(entity => entity.hasPersistentTrigger);
    }
    if (endGame) {
        array = array.filter(entity => entity.hasEndGameTrigger);
    }
    if (attack) {
        array = array.filter(entity => entity.hasAttackTrigger);
    }
    if (diceColor) {
        array = array.filter(entity => typeof entity.diceTrigger === "string");
    }
    if (diceNumber) {
        array = handleDiceNumber(array);
        // array = array.filter(entity => Array.isArray(entity.diceTrigger));
    }

    return array;
}

function handleDiceNumber(array) {
    let one = document.querySelector(".js_dn1").checked;
    let two = document.querySelector(".js_dn2").checked;
    let three = document.querySelector(".js_dn3").checked;
    let four = document.querySelector(".js_dn4").checked;
    let five = document.querySelector(".js_dn5").checked;
    let six = document.querySelector(".js_dn6").checked;
    let arrayOfNum = [];

    if (one) arrayOfNum.push(1);
    if (two) arrayOfNum.push(2);
    if (three) arrayOfNum.push(3);
    if (four) arrayOfNum.push(4);
    if (five) arrayOfNum.push(5);
    if (six) arrayOfNum.push(6);

    array = array.filter(entity =>
        Array.isArray(entity.diceTrigger) &&
        entity.diceTrigger.some(num => arrayOfNum.includes(num))
    );

    return array;
}

function getIcons(array) {
    let counter = document.querySelector(".js_counter").checked;
    let health = document.querySelector(".js_health").checked;
    let points = document.querySelector(".js_points-icon").checked;
    let strength = document.querySelector(".js_strength").checked;
    let recall = document.querySelector(".js_recall").checked;
    let destroy = document.querySelector(".js_destroy").checked;
    let ready = document.querySelector(".js_ready").checked;
    let exhaust = document.querySelector(".js_exhaust").checked;

    if (counter) {
        array = array.filter(entity => entity.hasCounterIcon);
    }
    if (health) {
        array = array.filter(entity => entity.hasHealthIcon);
    }
    if (points) {
        array = array.filter(entity => entity.hasPointIcon);
    }
    if (strength) {
        array = array.filter(entity => entity.hasStrengthModifier);
    }
    if (recall) {
        array = array.filter(entity => entity.hasRecallIcon);
    }
    if (destroy) {
        array = array.filter(entity => entity.hasDestroyIcon);
    }
    if (ready) {
        array = array.filter(entity => entity.hasReadyIcon);
    }
    if (exhaust) {
        array = array.filter(entity => entity.hasExhaustIcon);
    }

    return array;
}

function getFactions(array) {
    let selectedFactionsArray = [];

    if (document.querySelector(".js_exalted").checked) {
        selectedFactionsArray.push("Exalted");
    }

    if (document.querySelector(".js_limbic").checked) {
        selectedFactionsArray.push("Limbic");
    }

    if (document.querySelector(".js_luminary").checked) {
        selectedFactionsArray.push("Luminary");
    }

    if (document.querySelector(".js_whisperer").checked) {
        selectedFactionsArray.push("Whisperer");
    }

    if (document.querySelector(".js_void").checked) {
        selectedFactionsArray.push("Void");
    }

    if (selectedFactionsArray.length === 0) {
        return array;
    }

    return array.filter(entity => selectedFactionsArray.includes(entity.faction));
}

function getTypes(array) {
    let selectedTypesArray = [];

    if (document.querySelector(".js_follower").checked) {
        selectedTypesArray.push("Follower");
    }

    if (document.querySelector(".js_technology").checked) {
        selectedTypesArray.push("Technology");
    }

    if (document.querySelector(".js_ritual").checked) {
        selectedTypesArray.push("Ritual");
    }

    if (selectedTypesArray.length === 0) {
        return array;
    }

    return array.filter(entity => selectedTypesArray.includes(entity.type));
}