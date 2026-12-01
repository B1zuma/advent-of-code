const fs = require("fs");
const { type } = require("os");
console.log("Start");

const file = fs.readFileSync('./input.txt', 'utf-8').split("\r\n");

const sorted = Object.entries(file.reduce((prev, curr) => {
    if(curr in prev){
        prev[curr]++;
    }else{
        prev[curr] = 0;
    }
    return prev;    
}, {})).sort((a, b) => b[1] - a[1]);



const resultA = parseInt(sorted[0])*parseInt(sorted[1])*parseInt(sorted[2]);
const resultB = parseInt(sorted[ sorted.length - 1 ])*parseInt(sorted[sorted.length - 2])*parseInt(sorted[sorted.length - 3]);


console.log(resultA)
console.log(resultB)