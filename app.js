let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let first = arr[0];
let second = arr[1];
let newArr = [];

for (let i = 2; i < arr.length; i++) {
  newArr.push(arr[i]);
}

console.log(first);
console.log(second);
console.log(newArr);