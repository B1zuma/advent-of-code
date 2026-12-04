const fs = require('fs');

const input = fs.readFileSync('./input.txt', 'utf-8').trim().split("\n");

const isPatternCorrect = (code, pattern) => {
    if(pattern.includes("?")) return false;

    const repeat = Math.ceil(code.length / pattern.length);
    const repeatedPattern = Array(repeat).fill(pattern).join("").slice(0, code.length);

    for (let i = 0; i < code.length; i++) {
        if (code[i] === "?") continue;
        if (code[i] !== repeatedPattern[i]) return false;
    }

    return true;
}
const isAmbiguousPatternCorrect = (code, pattern) => {
    const questionMarks = (pattern.match(/\?/g) || []).length;
    const repeatedPattern = pattern.repeat(Math.ceil(code.length / pattern.length));

    const charactersMathedByQuestionMark = new Set();

    for (let i = 0; i < code.length; i++) {
        if (code[i] === "?") continue;

        if (repeatedPattern[i] === "?" && !charactersMathedByQuestionMark.has(code[i])) {
            charactersMathedByQuestionMark.add(code[i])
            if (charactersMathedByQuestionMark.size > questionMarks) return false;
        }

        if (repeatedPattern[i] !== "?" && repeatedPattern[i] !== code[i]) {
            return false;
        }
    }

    return true;
}

const calcShortestAmbiguousPattern = (code) => {
    for (let i = 1; i <= code.length; i++) {
        if (isAmbiguousPatternCorrect(code, code.slice(0, i))) return code.slice(0, i);
    }
}

const findPatternFor = (value) => {
    const colors = ["r", "o", "y", "g", "b", "v"];

    for (let i = 1; i <= value.length; i++) {
        const initialPattern = value.slice(0, i);


        if (isPatternCorrect(value, initialPattern)) {
            return initialPattern;
        }

        const missingColorsInInitialPatternCount = initialPattern.match(/\?/g)?.length || 0;

        if(missingColorsInInitialPatternCount === 0){
            if(!isPatternCorrect(value, initialPattern)) continue;
            return initialPattern;
        }

        const possibilitiesCount = Math.pow(colors.length, missingColorsInInitialPatternCount);

        for (let p = 0; p < possibilitiesCount; p++) {
            const pWithColorsLengthBase = p.toString(colors.length);
            const pWithColorsLengthBaseAsArray = String(pWithColorsLengthBase).split("");
            const arrayLength = missingColorsInInitialPatternCount - pWithColorsLengthBaseAsArray.length;

            const colorsToCheckAsNumbers = Array(arrayLength)
                .fill(0)
                .concat(pWithColorsLengthBaseAsArray);

            let pattern = initialPattern;

            for (let m = 1; m <= missingColorsInInitialPatternCount; m++) {
                pattern = pattern.replace("?", colors[colorsToCheckAsNumbers.shift()])
            }

            if (isPatternCorrect(value, pattern)) {
                return pattern;
            }
        }
    }
}

console.log(input.reduce((prev, next) => {
    return prev + findPatternFor(next).length;
}, 0))


console.log(calcShortestAmbiguousPattern( input.join("").trim() ).length)