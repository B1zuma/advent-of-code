const fs = require('fs');

String.prototype.replaceAt = function (index, replacement) {
    return this.substring(0, index) + replacement + this.substring(index + replacement.length);
}

const input = fs.readFileSync('./input.txt', 'utf8');

const forestWidth = input.indexOf("\n");
const forestHeight = input.match(new RegExp(/\n/g)).length;
const maxForestSize = forestWidth > forestHeight ? forestWidth : forestHeight;

console.log({ forestWidth, forestHeight, maxForestSize })

const checkPosition = ({ x, y }) => {
    const index = ((forestHeight - 1 - y) * (forestWidth + 1)) + x;
    return input[index];
}

const getSquaresFor = (topLeftCornerPositon) => {
    const squares = [];

    for (
        let potentialSquareSize = 1;
        potentialSquareSize < maxForestSize;
        potentialSquareSize++
    ) {
        for (let rotateStep = 0; rotateStep < potentialSquareSize; rotateStep++) {
            if (rotateStep != 0) continue;

            if(topLeftCornerPositon.x + potentialSquareSize >= forestWidth) continue;
            if(topLeftCornerPositon.y - potentialSquareSize < 0) continue;

            let topRightCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x + potentialSquareSize,
                y: topLeftCornerPositon.y
            }

            let bottomRightCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x + potentialSquareSize,
                y: topLeftCornerPositon.y - potentialSquareSize
            }

            let bottomLeftCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x,
                y: topLeftCornerPositon.y - potentialSquareSize
            }

            if (![
                checkPosition(topLeftCornerPositon) === "#",
                checkPosition(topRightCornerPosition) === "#",
                checkPosition(bottomRightCornerPosition) === "#",
                checkPosition(bottomLeftCornerPosition) === "#",
            ].includes(false)) {
                squares.push({
                    topLeftCornerPositon,
                    topRightCornerPosition,
                    bottomLeftCornerPosition,
                    bottomRightCornerPosition
                })
            }
        }
    }

    return squares;
}

const squares = [];

for (let x = 0; x < forestWidth; x++) {
    for (let y = forestHeight - 1; y >= 0; y--) {
        if (checkPosition({ x, y }) === "#") {
            squares.push(...getSquaresFor({ x, y }))
        }
    }
}

console.log(squares.length)