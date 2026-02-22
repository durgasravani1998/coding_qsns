//Finding duplicates in an array
let arr = [1, 1, 2, 3, 3, 4];
let originalArr = [];
let dupArr = [];
let findDup = (a) => {
  for (let i = 0; i < a.length; i++) {
    if (!originalArr.includes(a[i])) {
      originalArr.push(a[i]);
    } else {
      dupArr.push(a[i]);
    }
  }
  return dupArr;
};
console.log(findDup(arr));
console.log(arr);

//Array reverse
let arr1 = [1, 2, 3, 4, 5];
let reverseArr = [];

const reversedArray = (arr) => {
  for (let i = arr.length - 1; i >= 0; i--) {
    reverseArr.push(arr[i]);
  }
  return reverseArr;
};
console.log(reversedArray(arr1));

//Sorting an Array - single digit
let arr2 = [5, 3, 1, 2, 4];
const arraySort = (arr) => {
  return arr.sort((a, b) => a - b);
};
console.log(arraySort(arr2));
//
//
//
//

//Find the largest and smallest  elements
let arr3 = [1, 2, 3, 4];

const findLarge = (arr) => {
  let greatest = Math.max(...arr);
  return greatest;
};
console.log(findLarge(arr3));

//second way
const findLargest = (arr) => {
  let highValue = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > highValue) {
      highValue = arr[i];
    }
  }
  return highValue;
};
console.log(findLargest(arr3));

//smallest
const findSmallest = (arr) => {
  let lowValue = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < lowValue) {
      lowValue = arr[i];
    }
  }
  return lowValue;
};
console.log(findSmallest(arr3));

//
//
//
//Second Largest
//
let arr6 = [10, 20, 30, 40];
const secondLargestElement = (arr) => {
  let largestNum = Math.max(...arr);
  let index = arr.findIndex((value) => value === largestNum);
  arr.splice(index, 1);
  let secondLargestNum = Math.max(...arr);
  return secondLargestNum;
};
console.log(secondLargestElement(arr6));
console.log(arr6); // splice changes original array

//
//
//
// Two Sum Problem

// Question:
// Given an array and a target, find two numbers whose sum equals the target.
// Example:
// [2,7,11,15], target = 9 → [2,7]
let arr7 = [2, 7, 11, 15];
let target = 9;
const sum = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        console.log(arr[i], arr[j]);
      }
    }
  }
};
console.log(sum(arr7));

//String Problems

//Finding duplicates in a string
let str = "aabbccd";
let originalStr = "";
let dupStr = "";
let findDupStr = (str) => {
  for (let i = 0; i < str.length; i++) {
    if (!originalStr.includes(str[i])) {
      originalStr += str[i];
    } else {
      dupStr += str[i];
    }
  }
  return dupStr;
};
console.log(findDupStr(str));

//String reverse
let str1 = "abcd";
let reverseStr = "";

const reverseString = (str) => {
  for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
  }
  return reverseStr;
};
console.log(reverseString(str1));

//Finding Vowels
let word = "abeiou23ko156#$s";
let vowel = "";
let consonants = "";

const findVowels = (w) => {
  vowel = word.match(/[aeiou]/gi);
  consonants = word.match(/[a-df-hj-np-tv-z]/gi);
};
console.log(findVowels(word));
console.log(vowel);
console.log(consonants);

//Anagram
let a1 = "army";
let a2 = "mary";

const findAnagram = (a1, a2) => {
  console.log(a1.split(" ")); // don;t give space in split

  return (
    a1.toLowerCase().split("").sort().join("") ===
    a2.toLowerCase().split("").sort().join("")
  );
};
console.log(findAnagram(a1, a2));

//palindrome
let a3 = "madam";

const findPalindrome = (a) => {
  a = a.toLowerCase();
  return a == a.split("").reverse().join("");
};
console.log(findPalindrome(a3));
