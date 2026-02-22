// Check for Palindrome
let str2 = "MADAM";
const Palindrome = (str) => {
  str = str.toLowerCase();
  return str == str.split("").reverse().join("");
};

console.log(Palindrome(str2));

//CHECK TWO words ARE ANAGRAM
let str6 = "Army";
let str7 = "mary";

const checkAnagram = (str1, str2) => {
  return (
    str1.toLowerCase().split("").sort().join("") ===
    str2.toLowerCase().split("").sort().join("")
  );
};
console.log(checkAnagram(str6, str7));

//3. Fibanocci Series

//4.Factorial Number
let num = 5;
let fact = 1;
const factorialNum = (num) => {
  for (let i = 1; i <= num; i++) {
    fact *= i;
  }
  return fact;
};
console.log(factorialNum(num));

// 5.Prime Number Check
let num1 = 2;
const primeNumCheck = (num1) => {
  let primeStat = true;
  if (num1 < 1) {
    primeStat = false;
    return `${num1} is not possible for prime`;
  } else if (num1 == 1) {
    primeStat = false;
    return `${num1} is neither prime nor composite`;
  } else {
    for (let i = 2; i < num1; i++) {
      if (num1 % i == 0) {
        primeStat = false;
        return `${num1} is not a prime number`;
      }
    }
  }
  if (primeStat) {
    return `${num1} is a prime number`;
  }
};

console.log(primeNumCheck(num1));

//6.Count Vowels and Consonants

//1.Reverse a string

let str = "hello";
let reverseStr = "";
const reverseString = (str) => {
  for (let i = str.length - 1; i >= 0; i--) {
    // console.log(str[i]);
    reverseStr += str[i];
  }
  return reverseStr;
};
console.log(reverseString(str));
console.log(str);

//second way
const reversingString = (str) => {
  return str.split("").reverse().join("");
};

console.log(reversingString(str));

//using reduce method

let reversed = str.split("").reduce((acc, curr) => {
  console.log(acc);
  console.log(curr);
  return curr + acc;
});
console.log(reversed);

//12.Reverse a Number
let num2 = 12345;
num2 = num2.toString();
let reverseNum = " ";

const reverseNumber = (num) => {
  for (let i = num.length - 1; i >= 0; i--) {
    reverseNum += num[i];
  }
  reverseNum = +reverseNum;
  return reverseNum;
};
console.log(reverseNumber(num2));
console.log(typeof reverseNum);

//15.Count the number of digits in a number
let num3 = 12345678;
num3 = num3.toString();
const digitsCount = (n) => {
  let counter = 0;
  for (let i = 0; i < n.length; i++) {
    counter += 1;
    // console.log(n[i]);
  }
  return counter;
};
console.log(digitsCount(num3));

//19.Swap two numbers
let m = 1;
let n = 2;
const swap = (a, b) => {
  //   b = a;
  //   a = b;
  [a, b] = [b, a];
  return [a, b];
};
console.log(swap(m, n));

//fibanocci series
function fib(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  console.log(arr);
}
fib(5);

//fibannocci , To print seven fibanocci series
function fiba(n) {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr;
}
console.log(fiba(7));

//gcf Greatest Common Factor
function gcf(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
gcf(48, 18);
console.log(gcf(48, 18));
function Gcf(a, b) {
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
console.log(Gcf(6, 18));

//duplicates in a string
let str66 = "abbccddef";

function findingDuplicates(str) {
  let orignalStr = "";
  for (let i = 0; i < str.length; i++) {
    if (!orignalStr.includes(str[i])) {
      orignalStr += str[i];
    }
  }
  return orignalStr;
}

console.log(findingDuplicates(str66));

//another way
let originalObj = {};
let originalStrings = "";
function findingDups(str) {
  for (let i = 0; i < str.length; i++) {
    if (originalObj[str[i]]) {
      originalObj[str[i]]++;
    } else {
      originalObj[str[i]] = 1;
    }
  }
  return originalObj;
}
console.log(findingDups(str6));

for (key in originalObj) {
  if (originalObj[key] == 1) {
    originalStrings += key;
  }
}
console.log(originalStrings);

//Find Non repeating characters of a string
let str5 = "aabbcde";
let originalStr = " ";
let duplicateStr = " ";
// function originalString(str) {
//   console.log(str);

//   for (let i = 0; i < str.length; i++) {
//     console.log(str[i]);
//     if (!originalStr.includes(str[i])) {
//       originalStr += str[i];
//     } else {
//       duplicateStr += str[i];
//     }
//   }
//   return originalStr;
// }
// console.log(originalString(str5));

//finding vowels in a string
let word = "abeiou23ko156#$s";
let vowel = "";
let consonants = "";

// function findingVowels(word) {
//   vowel = word.match(/[aeiou]/gi);
//   consonants = word.match(/[b-df-hj-np-tv-z]/gi);
// }

function findingVowels(word) {
  vowel = word.match(/[aeiou]/gi);
  consonants = word.match(/[a-df-hj-np-tv-z]/gi);
}
findingVowels(word);
console.log(vowel);
console.log(consonants);

console.log("hello");
console.log("this is from coding qsns");
//important qsn
// var check = 200;
// function check() {
//   return 100;
// }

// console.log(check());
// In JavaScript, both var declarations and function declarations are hoisted (moved to the top of their scope before execution).
// But function declarations are hoisted before variable declarations.

//count number of vowels, consonants, spaces, numbers in a string
let words = "aeiousravs";
let vowels = words.match(/[aeiou]/gi);
console.log(vowels);
// /[aeiou]/ → This is a regular expression that matches any single vowel (a, e, i, o, u).

// i → Case-insensitive flag → matches both uppercase and lowercase letters (A as well as a).

// g → Global flag → means "find all matches in the string, not just the first one."

//capitalizing the first letter
let word2 = "My name is Sravani";
let spaces = word2.split(" ");
console.log(
  spaces.map(
    (eachItem) =>
      eachItem.charAt(0).toUpperCase() + eachItem.slice(1).toLowerCase(),
  ),
);

//converting the first number to string
//finding only numbers
let word3 = "ajkl1244343";
let findNumbers = word3.match(/[0-9]/g);
console.log(findNumbers);

//Find the ASCII value of a character in javascript
let str1 = "hello Sravani";
console.log(str1.charCodeAt(3));

//Remove all vowels from the string
let word9 = "heaeioulO";
let removeVowels = word9.match(/[a-df-hj-np-tv-z]/gi);
console.log(removeVowels);

//Remove spaces from a string
const nam = "My Name is Sravani";
let randomWord = "";
function removeSpaces(name) {
  for (let i = 0; i < name.length; i++) {
    console.log(name[i]);
    if (name[i] !== " ") {
      randomWord += name[i];
    }
  }
  return randomWord;
}
console.log(removeSpaces(nam));

// Remove characters from a string except alphabets
let word4 = "abc@$%345";
let removeChars = word4.match(/[a-z0-9]/gi);
console.log(removeChars);

//Sum of the Numbers in a string
let str3 = "12345";
//12345 number ni add cheyalante string ga convert chesi loop chesi malli + petti number ga convert chesi add cheskovali

let sum = 0;
function sumOfNumbers(str) {
  for (let i = 0; i < str.length; i++) {
    sum += +str[i];
  }
  return sum;
}
console.log(sumOfNumbers(str3));

//Capitalize first and last character of each word of a string

let str4 = "My name is sravani";
function capitalizing(str) {
  let str5 = str.split("");
  let str6 = str5.map(
    (eachItem) =>
      eachItem.charAt(0).toUpperCase() +
      eachItem.slice(1, eachItem.length - 1).toLowerCase() +
      eachItem.charAt(-1).toUpperCase(),
  );
  return str6.join(" ");
}
console.log(capitalizing(str4));

//Frequency of characters in a String
//Maximum occuring character in a string

let str8 = "Helloooo";

//Remove characters from first string present in the second string
let str9 = "helosravani";
let str10 = "helodurga";

function removeChar(str1, str2) {
  let result = "";
  for (let i = 0; i < str1.length; i++) {
    if (!str2.includes(str1[i])) {
      result += str1[i];
    }
  }
  return result;
}
console.log(removeChar(str9, str10));

//Find th largest word in a string
let str11 = "Durgaz";
let newArr = [];
function findingLargestWord(str) {
  for (let i = 0; i < str.length; i++) {
    console.log(str.charCodeAt(str.indexOf(str[i])));
    newArr.push(str.charCodeAt(str.indexOf(str[i])));
  }
  return Math.max(...newArr);
}

console.log(findingLargestWord(str11));

//write a program to sort characters in a string

//count the number of words in a given string
let str12 = "My name is Durga";

function countWords(str) {
  let splitStr = str.split(" ");
  return splitStr.length;
}
console.log(countWords(str12));

//Find word with highest number of repeated letters in string
let word5 = "aabbccc";
let obj = {};
word5.split("").forEach((eachItem) => {
  if (obj[eachItem]) {
    obj[eachItem] += 1;
  } else {
    obj[eachItem] = 1;
  }
});

console.log(obj);
let maxCount = 0;
maxChar = "";
for (key in obj) {
  if (obj[key] > maxCount) {
    maxCount = obj[key];
    maxChar = key;
  }
}
console.log(maxCount, maxChar);

//Change case of each character in a string
let str13 = "sravani";
console.log(str13.toUpperCase());

//Find the position of a Substring within a string in javascript & reversing words

let str14 = "My Name is sravani";
let str15 = "sravani";

function findPositionOfSubstring(str1, str2) {
  let newStr = str14.split(" ");
  console.log(str14.split("").reverse().join(""));

  return newStr.indexOf(str15);
}
console.log(findPositionOfSubstring(str14, str15));

//swapping two variables without third variable

function swapp() {
  let a = 3;
  let b = 4;

  a = a * b;
  b = a / b;
  a = a / b;

  console.log(a, b);
}
swapp();

//Merged String
let str16 = "Krishna";
let str17 = "Veni";
let mergedStr = "";

// function mergingStrings() {
//   for (let i = 0; i < str16.length; i++) {
//     mergedStr += str16[i];

//     for (let j = i; j < str17.length; j++) {
//       if (j === undefined) {
//         console.log("hello");
//       }
//       mergedStr += str17[j];

//       break;
//     }
//   }
//   return mergedStr;
// }

// console.log(mergingStrings());
console.log(mergedStr);

//another way
// mergedStr += str16[0];

// start loop from second letter
// for (let i = 1, j = 0; i < str16.length; i++) {
//   mergedStr += str16[i];
//   if (j < str17.length) {
//     mergedStr += str17[j];
//     j++;
//   }
// }
// console.log(mergedStr);

//third way

for (let i = 0; i < str16.length; i++) {
  mergedStr += str16[i];
  if (i < str17.length) {
    mergedStr += str17[i];
  }
}
console.log(mergedStr);

//starting letter capital

let str18 = "my name is sravani";
function capitalLetters(str) {
  let capital = "";
  let arr = str.split(" ");
  for (let i = 0; i < arr.length; i++) {
    // capital += arr[i][0].toUpperCase() + arr[i].slice(1) + " ";
    console.log(arr[i][0].toUpperCase() + arr[i].slice(1));
  }
  return capital;
}
console.log(capitalLetters(str18));
