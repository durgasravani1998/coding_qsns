let arr = ["a", "b", "c", "d", "e", "f"];

//push - It adds the last element
//It changes the original array
arr.push("g");
console.log(arr);

//pop - It subtracts the last element
//It also changes the original array
arr.pop();
console.log(arr);

//Shift - It subtracts the first element
//changes original array
arr.shift();
console.log(arr);

//unshift - It adds the first element
//changes original array
arr.unshift("a");
console.log(arr);

//length property

console.log(arr.length);

//map - can modify elements in the array
//not changes original array, creates new array
let newArray = arr.map((eachele) => {
  return eachele + "a";
});
console.log(newArray);
console.log(arr);

//filter - can filter the array based on condition
//creates new array
//wants >18 ages
let arr2 = [10, 15, 18, 20, 22, 30];
let filteredArray = arr2.filter((eachEle, i, arr) => {
  return eachEle > 18;
});

console.log(filteredArray);

//reduce - can sum the all elements
//creates new
//wants all person salaries total

let personSalary = [1000, 2000, 3000, 4000];
let allPersonSalary = personSalary.reduce((acc, curr) => {
  console.log(acc);
  console.log(curr);

  return (acc += curr);
}, 0);

console.log(allPersonSalary);

//ForEach - it just loops or prints the  array with modifications
//doesn't return new array

let arr3 = [1, 2, 3, 4];
arr3.forEach((ele, index, arr) => {
  console.log(ele * 3);
});

// forEach() can mutate the original array if we modify elements using index or array reference.
let arr4 = [10, 20, 30];

arr4.forEach((value, i, arr) => {
  arr[i] = value + 10;
});

console.log(arr4); // [20, 30, 40]

//Find - we can find the element based on our condition
//returns first match only
let arr5 = [10, 11, 12, 13];
let foundArray = arr5.find((ele, index, arr) => {
  return ele > 10;
});
console.log(foundArray);


//includes - returns true or flase
let arr6 = ["a", "b"];
console.log(arr6.includes("a"));

//indexof - finds the index number
let arr7 = ["a", "b", "c"];
console.log(arr7.indexOf("a"));

//slice - it cuts the required part - first one includes & second one excludes
// It doesnt change the original array
let arr8 = ["a", "b", "c", "d", "e"];
let narr8 = arr8.slice(0, 2);
console.log(narr8);
console.log(arr8);

//splice - it adds or removes

// array.splice(start, deleteCount, item1, item2, ..., itemN)
//It changes the original array

let arr9 = ["a", "b", "c", "d", "e", "f"];

arr9.splice(0, 0, 1, 2, 3, 4);
console.log(arr9);

//concat method
let arr10 = [1, 2, 3];
let arr11 = ["a", "b", "c"];

console.log(arr10.concat(arr11));

//sort method
let arr12 = [3, 2, 1];
console.log(arr12.sort());

//join method
let arr13 = ["a", "b", "c"];
console.log(arr13.join("-"));
