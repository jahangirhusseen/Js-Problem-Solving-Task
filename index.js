// Problem 1: Reverse a String
const reverseString = "hello";
let result = reverseString.split("").reverse().join("");
console.log(result);
// Problem 2: Count Vowels in a String
const CountValInput = "programming";
const countVowels = (str) => {
  let count = 0;
  const vowels = "aeiou";
  for (let letter of str.toLowerCase()) {
    if (vowels.includes(letter)) {
      count++;
    }
  }
  return count;
};
console.log(countVowels(CountValInput));

// Problem 3: Check for Palindrome

const isPalindrome = (strValue) => {
  const reversed = strValue.split("").reverse().join("");
  return strValue === reversed;
};
console.log(isPalindrome("madam"));
console.log(isPalindrome("hello"));

// Problem 4: Find the Maximum Number
const findMaxNumber = (arr) => {
  let max = [0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
};

console.log(findMaxNumber([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array

const removeDuplicates = (arr) => {
  return arr.filter((items, index) => arr.indexOf(items) === index);
};
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));

// Problem 6: Sum of All Numbers in an Array

const sumArray = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};

console.log(sumArray([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array

const evenNumber = (arr) => {
  const result = arr.filter((num) => num % 2 === 0);
  return result;
};
console.log(evenNumber([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word

const capitalizeFun = (str) => {
  const words = str.split(" ");

  for (let i = 0; i < words.length; i++) {
    words[i] = `${words[i][0].toUpperCase()}${words[i].slice(1)}`;
  }
  return words.join(" ");
};

console.log(capitalizeFun("hello world"));

// Problem 9: Find the Factorial of a Number

const factorialNumber = (n) => {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
};

console.log(factorialNumber(5));

// Problem 10: PingPong Challenge
const PingPongFun = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};
PingPongFun();
