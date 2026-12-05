const fs = require('fs');

const input = fs.readFileSync('./input.txt', 'utf-8').trim().split(" ");

const pressButton = (value, button, maxSumLength) => {
    let newValue = value;

    if (button === "NO_ACTION") {
        newValue = value;
    }

    if (button === "[1->9]") {
        newValue = parseInt(String(value).replaceAll("1", "9"))
    }

    if (button === "[*5]") {
        newValue = value * 5;
    }

    if (button === "[/3]") {
        newValue = Math.floor(value / 3);
    }

    if (button === "[/2]") {
        newValue = Math.floor(value / 2);
    }

    if (button === "[bksp]") {
        if (String(value).length === 1) {
            newValue = 0;
        } else {
            newValue = parseInt(String(value).slice(0, String(value).length - 1))
        }
    }

    if (button === "[2]") {
        if (value === 0) {
            newValue = 2;
        } else {
            newValue = parseInt(`${value}2`);
        }
    }

    if (button === "[9]") {
        if (value === 0) {
            newValue = 9
        } else {
            newValue = parseInt(`${value}9`);
        }
    }

    if (button === "[0->8]") {
        newValue = parseInt(String(value).replaceAll("0", "8"));
    }

    if (button === "[*7]") {
        newValue = value * 7;
    }

    if (button === "[*9]") {
        newValue = value * 9;
    }

    if (button === "[oct]") {
        newValue = parseInt(value.toString(8))
    }

    return String(newValue).length > maxSumLength ? value : newValue;
}

const actions = ["NO_ACTION", ...input]

const calcFor = (maxSequenceLength, maxSumLength) => {
    const values = [];

    const allActionsSequences = Math.pow(actions.length, maxSequenceLength)

    for (let action = 0; action < allActionsSequences; action++) {
        const sequence = action.toString(actions.length);

        const sequenceWithLeadingZeros = Array(maxSequenceLength - String(sequence).length)
            .fill(0)
            .concat(sequence.split(""))

        const newValue = sequenceWithLeadingZeros.reduce((prev, next) => {
            const action = actions[next];
            return {
                value: pressButton(prev.value, actions[next], maxSumLength),
                sequence: [...prev.sequence, action]
            }
        }, { value: 0, sequence: [] })

        values.push(
            newValue
        );
    }

    return values;
}

// day 1
console.log(
    Array.from(new Set(calcFor(3, 4).map(v => v.value)))
        .reduce((prev, next) => { return prev + next }, 0)
)


// day 2
const MAX_DIGITS = 4;

const getNeighbours = (value) => {
    const neighbours = new Set();

    actions.forEach(action => {
        const newNeighbourValue = pressButton(value, action, MAX_DIGITS);
        neighbours.add(newNeighbourValue)
    })

    return Array.from(neighbours);
}

const reachables = new Set();

const isReachableFrom = (start, target) => {
    const openSet = [start];
    const closedSet = [];

    while (openSet.length > 0) {
        const currentNode = openSet.shift();

        if (currentNode === target) return true;

        closedSet.push(currentNode);

        const neighbours = getNeighbours(currentNode).filter((n) => n !== currentNode);
        neighbours.forEach(n => {
            reachables.add(n)
            if (!openSet.includes(n) && !closedSet.includes(n)) {
                openSet.push(n);
            }
        })
    }

    return false;
}

let sum = 0;

console.time('time')
const notReachables = new Set();

for (let i = 9999; i >= 0; i--) {
    console.log("i", i)
    if (notReachables.has(i)) {
        continue;
    }
    if (reachables.has(i)) {
        sum += i;
        continue
    }
    if (isReachableFrom(0, i)) {
        sum += i;
    } else {
        notReachables.add(i)
    };
}

console.timeEnd('time')


console.log(sum)

// tests

// given
// const testCases = [
//     [0, "NO_ACTION"],
//     [1, "[9][oct][bksp]"],
//     [2, "[9][/2][/2]"],
//     [4, "[9][/2]"],
//     [5, "[9][oct][/2]"],
//     [8, "[9][*9][bksp]"],
//     [9, "[9]"],
//     [11, "[9][oct]"],
//     [13, "[9][oct][oct]"],
//     [36, "[9][/2][*9]"],
//     [40, "[9][*9][/2]"],
//     [49, "[9][9][/2]"],
//     [81, "[9][*9]"],
//     [89, "[9][*9][1->9]"],
//     [99, "[9][9]"],
//     [119, "[9][oct][9]"],
//     [121, "[9][*9][oct]"],
//     [143, "[9][9][oct]"],
//     [729, "[9][*9][*9]"],
//     [819, "[9][*9][9]"],
//     [891, "[9][9][*9]"],
//     [999, "[9][9][9]"],
// ]

// // when then
// testCases.forEach(tc => {
//     let sum = 0;
//     let restSequence = tc[1];
//     while (restSequence.length > 0) {
//         let nextButton = actions.find(f => restSequence.startsWith(f));
//         restSequence = restSequence.replace(nextButton, "");
//         sum = pressButton(sum, nextButton)
//     }

//     if( sum !== tc[0] ) throw new Error(`Error for: Sequence: ${tc[1]} | Excepted value: ${tc[0]} | Current value: ${sum}`);
// })