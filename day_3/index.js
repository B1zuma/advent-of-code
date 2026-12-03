const fs = require('fs');

String.prototype.replaceAt = function (index, replacement) {
    return this.substring(0, index) + replacement + this.substring(index + replacement.length);
}

const input = fs.readFileSync('./input.txt', 'utf8');

const forestWidth = input.indexOf("\n");
const forestHeight = input.match(new RegExp(/\n/g)).length;
const maxForestSize = forestWidth > forestHeight ? forestWidth : forestHeight;

const checkPosition = ({ x, y }) => {
    if (x > forestWidth || y > forestHeight) return null;
    const index = (forestWidth + 1) * (forestHeight - y + - 1) + x
    return input[index];
}

const indexToPosition = (index) => ({
    y: forestHeight - Math.floor(index / (forestWidth + 1)) - 1,
    x: index % (forestWidth + 1)
})

let potentialTopLeftCorners = [];

for (let i = 0; i < input.length; i++) {
    if (input[i] == "\n") continue;

    if (input[i] == "#") {
        const topLeftCornerPosition = indexToPosition(i);
        const potentialTopLeftCorner = {
            x: topLeftCornerPosition.x,
            y: topLeftCornerPosition.y,
            potentialTopRightCorners: []
        };

        for (let toRight = topLeftCornerPosition.x + 1; toRight <= topLeftCornerPosition.x + maxForestSize; toRight++) {
            for (let toBottom = topLeftCornerPosition.y; toBottom >= 0; toBottom--) {
                if (checkPosition({ x: toRight, y: toBottom }) === "#") {
                    potentialTopLeftCorner.potentialTopRightCorners.push({ x: toRight, y: toBottom });
                }
            }
        }

        potentialTopLeftCorners.push(potentialTopLeftCorner);
    }
}

const squares = [];

potentialTopLeftCorners.forEach((topLeftCorner) => {
    topLeftCorner.potentialTopRightCorners.forEach((topRightCorner) => {
        const topRightCornerOffset = {
            x: topRightCorner.x - topLeftCorner.x,
            y: topRightCorner.y - topLeftCorner.y
        }
        const toBottomLeftOffset = {
            x: -topRightCornerOffset.y,
            y: topRightCornerOffset.x
        }

        const topLeftCornerPosition = {
            ...topLeftCorner
        };
        const topRightCornerPosition = {
            ...topRightCorner
        };
        const bottomRightCornerPosition = {
            x: topRightCorner.x + toBottomLeftOffset.x,
            y: topRightCorner.y + toBottomLeftOffset.y
        };

        const bottomLeftCornerPosition = {
            x: topLeftCorner.x + toBottomLeftOffset.x,
            y: topLeftCorner.y + toBottomLeftOffset.y
        };

        if ([
            checkPosition(topLeftCornerPosition),
            checkPosition(topRightCornerPosition),
            checkPosition(bottomRightCornerPosition),
            checkPosition(bottomLeftCornerPosition)
        ].every(v => v === "#")
        ) {
            squares.push({
                topLeftCornerPosition,
                topRightCornerPosition,
                bottomRightCornerPosition,
                bottomLeftCornerPosition
            })
        }
    })
})

console.log(squares.length)