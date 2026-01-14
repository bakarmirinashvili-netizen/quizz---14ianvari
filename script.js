/*
//დავალება 1
a) let x = 5;


//დავალება 2
a) == ადარებს მხოლოდ მნიშვნელობებს, === ადარებს მნიშვნელობებსა და ტიპებს

//დავალება 3

function sum(a, b) {
  return a + b;
}

console.log(sum(10, 5));

//davaleba 4
function getMax(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}

console.log(getMax([1,2,3,4,15,14,178]))


//davaleba 5

function stringLength(str) {
  let count = 0;

  for (let char of str) {
    count++;
  }

  return count;
}

console.log(stringLength("bakarmirinashvili"))

//davaleba 6

function isEven(number) {
  if (number % 2 === 0) {
    return true;
  } else {
    return false;
  }
}

console.log(isEven(2))
console.log(isEven(5))


//davaleba 7

function doubleNumber(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i] * 2);
  }

  return result;
}

console.log(doubleNumber([1,2,3,4,5,6,784,4,8]))


//davaleba 8

function hasKey(obj, key) {
  return key in obj;
}

const person = { name: "Bakar"};

console.log(hasKey(person, "name")); 


//davaleba 9

function uniqeuNumber(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (!result.includes(arr[i])) {
      result.push(arr[i]);
    }
  }

  return result;
}
console.log(uniqeuNumber([1, 2, 3, 4, 1, 5, 51, 5]));


//davaleba 10

function tanakveta(arr1, arr2) {
  let result = [];

  for (let i = 0; i < arr1.length; i++) {
    if (arr2.includes(arr1[i]) && !result.includes(arr1[i])) {
      result.push(arr1[i]);
    }
  }

  return result;
}

console.log(tanakveta([1,2,3,4,5,6,7,8,98],[1,2,3,9,11,12,13]))


//davaleba 11

function arrayNumbers(arr) {
  let sum = 0;
  let min = arr[0];
  let max = arr[0];

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];

    if (arr[i] < min) {
      min = arr[i];
    }

    if (arr[i] > max) {
      max = arr[i];
    }
  }

  let avg = sum / arr.length;

  return {
    sum: sum,
    avg: avg,
    min: min,
    max: max,
  };
}

console.log(arrayNumbers([1,2,3,4,5,6,4,4,4,84,87]))


//davaleba 12

function CapitalChar(str) {
  let result = [];
  let capitalizeNext = true;

  let small = "abcdefghijklmnopqrstuvwxyz";
  let big = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (capitalizeNext) {
      for (let j = 0; j < small.length; j++) {
        if (char === small[j]) {
          char = big[j];
        }
      }
      capitalizeNext = false;
    }

    result.push(char);

    if (char === " ") {
      capitalizeNext = true;
    }
  }

  let finalStr = "";
  for (let i = 0; i < result.length; i++) {
    finalStr += result[i];
  }

  return finalStr;
}

console.log(CapitalChar("bakar mir"));


//davaleba 13

function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result = result * i;
  }

  return result;
}
console.log(factorial(5));
*/

//davaleba 14