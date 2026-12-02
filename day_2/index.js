const fs = require('fs');

const steps = fs.readFileSync('./input.txt', 'utf-8');

const waypoints = {
    r: 1,
    o: 2,
    y: 3,
    g: 4,
    b: 5,
    v: 6
}

const waypointsCount = new Map();

const distanceToNext = (curr, next) => {
    return waypoints[next] - waypoints[curr] > 0 
        ? waypoints[next] - waypoints[curr]
        : waypoints["v"] - waypoints[curr] + waypoints[next]
}

let distance = 0;
let last = "r";

for(let i = 0; i < steps.length; i++){
    distance += distanceToNext(last, steps[i]);
    last = steps[i];

    waypointsCount.has(last) 
        ? waypointsCount.set(last, waypointsCount.get(last) + 1)
        : waypointsCount.set(last, 1);
}

console.log(distance)

const getFurthestWaypoint = (from) => {
    let furthestWaypoint = null;
    let furthestDistance = 0;

    waypointsCount.entries().forEach(([key, value], index) => {
        if(distanceToNext(from, key) > furthestDistance) {
            furthestWaypoint = key;
            furthestDistance = distanceToNext(from, key);
        }
    })

    return furthestWaypoint;
}

const MAX_LOOP_DISTANCE = 6;
let maxDistance = 0;
let lastWaypoint = "r";

while(waypointsCount.size > 0){
    let furthestWaypoint = getFurthestWaypoint(lastWaypoint);
    
    maxDistance += distanceToNext(lastWaypoint, furthestWaypoint);
    maxDistance += MAX_LOOP_DISTANCE * (waypointsCount.get(furthestWaypoint) - 1);

    waypointsCount.delete(furthestWaypoint);
    lastWaypoint = furthestWaypoint;
}

console.log(maxDistance)
