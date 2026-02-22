//Strings are immutable
let x = "javascript";
//Based on index number, it gives the character
console.log(x.charAt(2));

//Based on character, it gives the index number
console.log(x.indexOf("s"));

//Based on character, it gives the last index number
console.log(x.lastIndexOf("a"));

//For UpperCase
console.log(x.toUpperCase());

//For LowerCase
console.log(x.toLowerCase());

//concat method
let a = "Javascript";
let b = "makes web pag dynamic";
console.log(a.concat(" " + b));

//split & join methods
// By using split method, we can make the string to array
// By using join method, we can make the array to string
console.log(a.split(""));
console.log(a.split("").join(""));

//length property
console.log(a.length);

//slice method
//first one is include, second one excludes
console.log(a.slice(0, 6));

// we should go left to right directivity, below doesn't work
console.log(a.slice(6, 0));

//Minus values works
console.log(a.slice(-3, -1));

//below doesn't work, in minus also left to right directivity works
console.log(a.slice(-1, -3));

//substring
//substring also works like slice, but minus wont work & right to left directivity also works
console.log(a.substring(4, 13));
console.log(a.substring(13, 4));

//Substr
//left parameter index nunchi, second parameter lo a value ite undo, anni values kavali
console.log(a.substr(2, 4)); // 2 index nunchi 4 values kavali

//includes
//true or false output isthadi, start thiskunna letter nunchi order follow avvali apude true isthadi
console.log(a.includes("scr"));

//repeat
//it repeats the string no. of times given by
console.log(a.repeat(2));

//replace
//first parameter lo yedi replace avvalo adi, second di m replace avvalo adi
console.log(a.replace("script", "css"));

//charCodeAt
//To get ASCII values of characters
//we should give the index numbers
console.log(a.charCodeAt(3));

console.log(a.startsWith("J")); //it gives boolean value

console.log(a.endsWith("t"));
