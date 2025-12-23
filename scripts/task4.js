// 4. Count character types in a text (using loops only) 1 point
// Given:

// const text = "Hello123! Welcome to JS 2025.";
// Your task
// Write a loop (or multiple loops) that analyzes the string and produces an object like:

// {
//   letters: 16,
//   digits: 6,
//   spaces: 4,
//   symbols: 3
// }
// Rules
// letters → all A–Z or a–z
// digits → 0–9
// spaces → ' ' (space character)
// symbols → anything that is not a letter, digit, or space
// You must use a loop (for, while, or for...of) to iterate over characters.

const text = "Hello123! Welcome to JS 2025.";
const isNumeric = (string) => /^[+-]?\d+(\.\d+)?$/.test(string);
const symbolsArr = ["#","@","$","*","%","!","&", "."];


function analyzeString(text){
    let letters = 0;
    let digits = 0;
    let spaces = 0;
    let symbols = 0;


    for(let i of text){
        if(isNumeric(i)){
            digits++;
        }
        else if(i === " "){
            spaces++;
        }
        else if(symbolsArr.includes(i)){
            symbols++;
        }
        else{
            letters++;
        }
    }

    return {letters: letters,
            digits: digits,
            spaces: spaces,
            symbols: symbols
    }
}


console.log(analyzeString(text));