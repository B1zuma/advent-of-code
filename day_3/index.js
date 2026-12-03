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
    if(x > forestWidth || y > forestHeight) return null;
    const index = (forestWidth + 1) * (forestHeight - y + - 1) + x
    return input[index];
}

const indexToPosition = (index) => ({
    y: forestHeight - Math.floor(index / (forestWidth + 1)) - 1,
    x: index % (forestWidth + 1)
})


const potentialTopLeftCorners = [];

for(let i = 0; i < input.length; i++){
    if(input[i] == "\n") continue;
    
    if(input[i] == "#"){
        const topLeftCornerPosition = indexToPosition(i);
        const potentialTopLeftCorner = {
            ...topLeftCornerPosition,
            potentialTopRightCorners: []
        };

        for(let toRight = topLeftCornerPosition.x + 1; toRight <= topLeftCornerPosition.x + maxForestSize; toRight++){
            for(let toBottom = topLeftCornerPosition.y - 1; toBottom >= 0; toBottom--){
                if(checkPosition({x: toRight, y: toBottom}) === "#"){
                    potentialTopLeftCorner.potentialTopRightCorners.push({x: toRight, y: toBottom});
                }
            }
        }

        potentialTopLeftCorners.push(potentialTopLeftCorner);
    }
}
// console.log(checkPosition({x:0, y:0}))
// console.log(checkPosition({x:0, y:4}))
// console.log(checkPosition({x:6, y:2}))
console.log(potentialTopLeftCorners)

return;
const getSquaresFor = (topLeftCornerPositon) => {
    const squares = [];

    for (
        let potentialSquareSize = 1;
        potentialSquareSize < maxForestSize;
        potentialSquareSize++
    ) {

        const allPotentialTopRightCorners = [];


        for (let rotateStep = 0; rotateStep < potentialSquareSize; rotateStep++) {
            // if (rotateStep != 0) continue;

            if(topLeftCornerPositon.x + potentialSquareSize >= forestWidth) continue;
            if(topLeftCornerPositon.y - potentialSquareSize < 0) continue;

            let topRightCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x + potentialSquareSize - rotateStep,
                y: topLeftCornerPositon.y - rotateStep
            }

            let bottomRightCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x + potentialSquareSize,
                y: topLeftCornerPositon.y - potentialSquareSize
            }

            let bottomLeftCornerPosition = {
                // rotateStep,
                x: topLeftCornerPositon.x - rotateStep,
                y: topLeftCornerPositon.y - potentialSquareSize + rotateStep
            }

            if (![
                checkPosition(topLeftCornerPositon) === "#",
                checkPosition(topRightCornerPosition) === "#",
                // checkPosition(bottomRightCornerPosition) === "#",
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