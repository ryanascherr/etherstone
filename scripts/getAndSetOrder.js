export function getAndSetOrder(array) {
    let name = document.querySelector(".js_name").checked;
    let cost = document.querySelector(".js_cost").checked;
    let points = document.querySelector(".js_points").checked;
    let highToLow = document.querySelector(".js_htl").checked;
    let faction = document.querySelector(".js_faction-order").checked;

    if (name) {
        array = orderByName(array, highToLow);
    }
    if (cost) {
        array = orderByCost(array, highToLow);
    }
    if (points) {
        array = orderByPoints(array, highToLow);
    }
    if (faction) {
        array = orderByFaction(array, highToLow);
    }

    return array;
}

function orderByName(array, highToLow) {
    let entitiesByName = [];

    if (highToLow) {
        entitiesByName = array.sort(function(a, b) {
            return a === b ? 0 : a.name < b.name ? -1 : 1;
        });
    } else {
        entitiesByName = array.sort(function(a, b) {
            return a === b ? 0 : b.name < a.name ? -1 : 1;
        });
    }

    return entitiesByName;
}

function orderByCost(array, highToLow) {
    let entitiesByCost = [];

    function getTotalCost(entity) {
        let cost = entity.cost;

        return (
            cost.black +
            cost.red +
            cost.white +
            cost.green +
            cost.purple
        );
    }

    entitiesByCost = array.sort((a, b) =>
        highToLow ? getTotalCost(b) - getTotalCost(a) : getTotalCost(a) - getTotalCost(b)
    );

    return entitiesByCost;
}

function orderByPoints(array, highToLow) {
    let entitiesByPoints = [];

    entitiesByPoints = array.sort(function(a, b) {
        return a === b ? 0 : a.name < b.name ? -1 : 1;
    });

    if (highToLow) {
        entitiesByPoints = array.sort((a, b) => b.points - a.points);
    } else {
        entitiesByPoints = array.sort((a, b) => a.points - b.points);
    }

    return entitiesByPoints;
}

function orderByFaction(array, highToLow) {
    let entitiesByFaction = [];

    if (highToLow) {
        entitiesByFaction = array.sort((a, b) => {
            if (a.faction < b.faction) return -1;
            if (a.faction > b.faction) return 1;
            return 0;
        });
    } else {
        entitiesByFaction = array.sort((b, a) => {
            if (a.faction < b.faction) return -1;
            if (a.faction > b.faction) return 1;
            return 0;
        });
    }

    return entitiesByFaction;
}