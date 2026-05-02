// String Manipulation Functions
function reversesting(sting){
  return sting.split('').reverse().join('');
}
//fonction pour inverser sting
let text = "welcome";
let textinverse = reversesting(text);
console.log(textinverse); //afficher "emoclew"


// fonction pour compter les caractères dans une chaîne
function countCharacter(chaine){
  return chaine.length;
}

let texte = "cecinestpasunclip";
let characterNumbers = countCharacter(texte);

console.log(characterNumbers); //afficher 17


//capitalize words in a string
function putUpperCase(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

let sentence = "Hello big and nice world";
let sentenceWithUppercase = putUpperCase(sentence);
console.log(sentenceWithUppercase);  // "Hello Big And Nice World" //

// Array Functions
//find minimum and maximum in an array

function findMinimum(tab){
  return Math.min(...tab);
}

function findMaximum(tab){
  return Math.max(...tab);
}

const numbers=[13,34,23,7,99];
console.log(findMinimum(numbers));
console.log(findMaximum(numbers))


//Sum all elements in an array

function sumTab(tab) {
return tab.reduce((accumulateur, valeur)=> accumulateur + valeur, 0);
}

const number = [3,17,9,23,10,5]
const sum = sumTab(number);

console.log(sum) // afficher 67

// filter array

function filterTab(tab, condition){
  return tab.filter(condition);
}

let nombres = [1,2,3,4,5,6,7,8,9];
let impairs = filterTab(nombres, (n)=> n % 2 === 1);
console.log(impairs);

// Mathematical Functions

// create a function to calculate a factorial
function factorial(n){
  let result=1; // initialisation de "result" à 1
  for(let x=2; x<= n;x++){ // boucle pour multiplier les nombres de 2 à n
    result *= x;
    
  }
  return result; 
}

console.log(factorial(9));

// create a function to check if a number is prime
function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

console.log(isPrime(4));
console.log(isPrime(7));

// create a function to implement a fibonacci sequence
function fibonacciSequence(n) {
  if (n <= 0) return [];
  const sequence = [0, 1];
  
  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2];
  }
  
  return sequence.slice(0, n);
}

console.log(fibonacciSequence(8));  // [0, 1, 1, 2, 3, 5, 8, 13]