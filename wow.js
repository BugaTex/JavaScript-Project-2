function reverseString(str) {
  return str.split('').reverse().join('');
}

console.log(reverseString("hello")); // This output "olleh"

function countCharacters(str) {
  return str.length;
}

console.log(countCharacters("Buga")); // 4


function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(capitalizeWords("hello world")); // "Hello World"

function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}

console.log(findMax([12, 5, 89, 3])); // 89
console.log(findMin([12, 5, 89, 3])); // 3

function sumArray(arr) {
  return arr.reduce((total, current) => total + current, 0);
}

console.log(sumArray([1, 2, 3, 4, 5])); // 15

function filterArray(arr, conditionFn) {
  return arr.filter(conditionFn);
}

console.log(filterArray([4, 15, 8, 23], num => num > 10)); // [15, 23]


function factorial(n) {
  if (n < 0) return undefined;
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); // 120

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(7));  // true
console.log(isPrime(10)); // false

function generateFibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const sequence = [0, 1];
  for (let i = 2; i < n; i++) {
    sequence.push(sequence[i - 1] + sequence[i - 2]);
  }
  return sequence;
}

console.log(generateFibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]