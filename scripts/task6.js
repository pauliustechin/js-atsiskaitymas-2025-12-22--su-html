// 6: Flatten a list of arrays using reduce() 2 points
// Given:

// const arrOfArrs = [
//   ["aaron", "ake", "anna", "aje"],
//   ["becky", "ben", "bright"],
//   ["cara", "chris"],
//   ["david", "daniel", "danielle", "djenue"],
// ];
// Your task
// Use reduce() to transform the list of arrays into one single flat array containing all the names.

// Expected result
// [
//   "aaron",
//   "ake",
//   "anna",
//   "aje",
//   "becky",
//   "ben",
//   "bright",
//   "cara",
//   "chris",
//   "david",
//   "daniel",
//   "danielle",
//   "djenue",
// ];
// Requirements
// Must use reduce().
// No loops allowed.
// The output must be a single flattened array.


const arrOfArrs = [
  ["aaron", "ake", "anna", "aje"],
  ["becky", "ben", "bright"],
  ["cara", "chris"],
  ["david", "daniel", "danielle", "djenue"],
];

function flattenArray(arrOfArrs){
    const myArr = arrOfArrs.reduce((accumArray, value) => {
        accumArray.push(...value);
        return accumArray;
    }, []);
    return myArr;
}

const myArr = flattenArray(arrOfArrs);
console.log(myArr);