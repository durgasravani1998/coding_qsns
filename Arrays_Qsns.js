//removing duplicates
let arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5];
let originalArr = [];
let dupArr = [];
const removeDup = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    if (!originalArr.includes(arr[i])) {
      originalArr.push(arr[i]);
    } else {
      dupArr.push(arr[i]);
    }
  }
  return originalArr;
};
console.log(removeDup(arr));

//Second way to remove duplicates from an array
// debugger;
let ar = ["a", "a", "a", "b", "b", "c", "c", "d", "d", "e", "f", "g", "h"];
let obj = {};
function removeDups(a) {
  for (let i = 0; i < a.length; i++) {
    if (obj[a[i]]) {
      obj[a[i]] += 1;
    } else {
      obj[a[i]] = 1;
    }
  }
}
console.log(removeDups(ar));
console.log(obj);
let duparray = [];

let maximum = 0;
let result;
for (let key in obj) {
  console.log(`${key} :${obj[key]}`);
  if (obj[key] > 1) {
    duparray.push(key); //creating duplicates
  }
  if (obj[key] > maximum) {
    maximum = obj[key];
    result = key;
  }
}
console.log(duparray);
console.log(maximum);
console.log(result);

//7.Sort an Array
let arr1 = [5, 4, 3, 2, 11, 22, 7];
const sortAnArray = (arr) => {
  const sortedArr = arr.sort((a, b) => {
    return a - b;
  });
  return sortedArr;
};
console.log(sortAnArray(arr1));

//second way
let array = [5, 3, 1, 2, 10, 6, 8, 7, 9];
const arraySort = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
};
arraySort(array);
console.log(array);

//8.Merge two arrays
let arr2 = [1, 2, 3, 4];
let arr3 = [5, 6, 7, 8];
let mergedArr = arr2.concat(arr3);
console.log(mergedArr);

//9.Find the Largest Element in an Array
let arr4 = [99, 33, 44, 55, 22];

const findingGreatestElement = (arr) => {
  let greatestNum = Math.max(...arr);
  return greatestNum;
};
console.log(findingGreatestElement(arr4));

//another way
function findLargeNumber(arr) {
  let highValue = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > highValue) {
      highValue = arr[i];
    }
  }
  return highValue;
}
console.log(findLargeNumber(arr4));

let max = arr4.reduce((a, b) => {
  return a > b ? a : b;
});
console.log(max);

//16.Print the prime numbers in a range
let numbers = [1, 2, 3, 4, 5, 6];
let notPrime = [];
let prime = [];
const checkPrimeNumbers = (n) => {
  for (let i = 0; i < n.length; i++) {
    let primeStat = true;
    if (n[i] <= 1) {
      primeStat = false;
      notPrime.push(n[i]);
    } else {
      for (let j = 2; j < n[i]; j++) {
        if (n[i] % j === 0) {
          notPrime.push(n[i]);
          primeStat = false;
          continue;
        }
      }
    }
    if (primeStat) {
      prime.push(n[i]);
    }
  }
  return prime;
};
console.log(checkPrimeNumbers(numbers));

//17.Find the second largest element in an array.
let arr6 = [10, 20, 30, 40];
const secondLargestElement = (arr) => {
  let largestNum = Math.max(...arr6);
  let index = arr6.findIndex((value) => value === largestNum);
  arr6.splice(3, 1);
  let secondLargestNum = Math.max(...arr6);

  return secondLargestNum;
};
console.log(secondLargestElement(arr6));

//separate numbers and strings in an array
let arr7 = ["s", 1, "r", 2, "a", 3, "v", 4]; // we can do same operation by using foreach & filter methods
let numberArr = [];
let alphabetArr = [];
function separateData(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == "number") {
      //typeof operator returns a string value, so we are putting number in double quotations
      numberArr.push(arr[i]);
    } else {
      alphabetArr.push(arr[i]);
    }
  }
}
separateData(arr7);
console.log(numberArr);
console.log(alphabetArr);

//finding vowels and consonants

let allArr = ["h", "e", "l", "l", "o", "1", "!", "A"];
let vowels = [];
let consonant = [];

function countVowelsAndConsonants(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (/[aeiou]/i.test(arr[i])) {
      vowels.push(arr[i]);
    } else {
      if (/[a-z]/i.test(arr[i])) {
        consonant.push(arr[i]);
      }
    }
  }
  return vowels;
}
console.log(countVowelsAndConsonants(allArr));
console.log(vowels);
console.log(consonant);

//array merging
let arr11 = ["a", "b", "c", "d"];
let arr12 = [1, 2, 3, 4];

function arrayMergimg(arr1, arr2) {
  let arr13 = [];
  for (let i = 0; i < arr1.length; i++) {
    arr13.push(arr1[i]);
    if (i < arr2.length) {
      arr13.push(arr2[i]);
    }
  }
  return arr13;
}
console.log(arrayMergimg(arr11, arr12));

//Use json.stringify to compare two arrays

let arr16 = [1, 2, 3, 4, 5];
let arr17 = [1, 2, 3, 4, 5];

let str20 = "s";
let str21 = "s";
console.log(str20 === str21);

console.log(arr16 === arr17);

console.log(JSON.stringify(arr16) === JSON.stringify(arr17));

//Bubble Sort

let arrayy = [5, 2, 9, 1, 5, 6];

//i=0, j<5
//j=0  2,5,9,1,5,6
//j=1  2,5,9,1,5,6
//j=2  2,5,1,9,5,6
//j=3  2,5,1,5,9,6
//j=4  2,4,1,5,6,9

//i=1, j<4
//j=0 2,4,1,5,6,9
//j=1 2,1,4,5,6,9
//j=2 2,1,4,5,6,9
//j=3 2,1,4,5,6,9

//i=2,j<3
//j=0 1,2,4,5,6,9
//j=1 1,2,4,5,6,9
//j=2 1,2,4,5,6,9

// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = 0; j < arr.length - i - 1; j++) {
//     if (arr[j] > arr[j + 1]) {
//       // Swap elements
//       let temp = arr[j];
//       arr[j] = arr[j + 1];
//       arr[j + 1] = temp;
//     }
//   }
// }

// console.log(arr); // [1, 2, 5, 5, 6, 9]

for (let i = 0; i < arr.length - 1; i++) {
  for (let j = 0; j < arr.length - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      let temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
    }
  }
}

console.log(arrayy);
