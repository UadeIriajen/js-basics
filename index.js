// Day 1: Hello World
console.log("Hello, World!");

// Lesson 2: Variables using LET
let name = 'Uade';
console.log(name);

// Cannot be a reserved Keyword
// Should be meaningful
// Cannot start with a number (1name)
// Cannot contain a space or hyphen (-)
// Are case-sensitive

let firstName = 'Uade';
let lastName = 'Iriajen';

// Lesson 3: Constants using CONST

const PI = 3.14;
// PI = 3.14159; // This will throw an error because PI is a constant
console.log(PI);

// Lesson 4: Mutability of Objects and Arrays
 //N/B: Object literal - { } and Array literal - [ ] are mutable even if they are declared with const. You can change the properties of an object or the elements of an array, but you cannot reassign the variable itself to a new object or array.
let selectedColors = ['red', 'blue'];
selectedColors[2] = 'green';    
console.log(selectedColors); // Output: 'red'

// Lesson 5: Functions 
//performing a task
function greet(name, lastName) {
    console.log('Hello ' + name + ' ' + lastName);

}

greet('Uade', 'Iriajen');

//Calculating a value
function square(number) {
    return number * number;
}

let result = square(5);
console.log(result); // Output: 25
  
// Lesson 6: Dynamic Typing
var x = 10; 
var y = 20;
var c = "I am a";

c = c + " " + "string";
console.log(c);

// Lesson 7: Increment and Decrement Operators  
var myVar = 5;

myVar++ 
console.log(myVar); // Output: 6
myVar--
console.log(myVar); // Output: 5

var myStr= "I'll be great\", i will keep trusting\" the process, good things take time."
console.log(myStr); // Output: I'll be great", i will keep trusting" the process, good things take time.

/******
\'.  single quote
\".  double quote
\\.  backslash
\n.  new line
\r.  carriage return
\t.  tab
\b.  backspace
\f.  form feed
******/

// concatenating strings
var myName = "Uade";
var myMessage = "My name is " + myName + " and I am learning JavaScript.";
console.log(myMessage); // Output: My name is Uade and I am learning JavaScript.

// Appending variables to strings
var someAdjective = "awesome!";
var myStr = "Learning to code is ";
myStr += someAdjective;
console.log(myStr); // Output: Learning to code is awesome!

// Finding the length of a string
firstName = "Uade";
var lastLetterOfFirstName = firstName[firstName.length - 1];

console.log(lastLetterOfFirstName)


function wordBlanks(myNoun, myAdjective, myVerb,myAdverb) {
    var result = "";
    result += "The " + myAdjective + " " + myNoun + " " + myVerb + " to the store " + myAdverb

    return result;
}

console.log(wordBlanks("puppy", "cute", "ran", "quickly"))

// Global vs local variables
var outwear = "T-Shirt";

function myOutfit() {
    var outwear = "sweater";
    return outwear;
}

console.log(myOutfit()); // Output: sweater
console.log(outwear); // Output: T-Shirt

function timesFive(num) {
    return num * 5;
}  

console.log(timesFive(5)); // Output: 25

// If Statements
function trueOrFalse(wasThatTrue) {
    if (wasThatTrue) {
        return "Yes, that was true";
    }
    return "No, that was false";
}

console.log(trueOrFalse(true));

var myStorage = {
    "car": {
        "inside": {
            "glove box": "maps",
            "passenger seat": "crumbs"
        },
        "outside": {
            "trunk": "jack"
        }
    }
};

var gloveBoxContents = myStorage.car.inside["glove box"];
console.log(gloveBoxContents); // Output: maps

function randomNumber() {

    return Math.floor(Math.random() * 10);
}

function randomRange(myMin, myMax) {
    return Math.floor(Math.random() * (myMax - myMin + myMin))
}

var myRandom = randomRange(6, 12)

console.log(myRandom)

// Convert a String to an Integer with parseInt()
function convertToInteger(str) {
    return parseInt(str, 10);
}

convertToInteger("67");
console.log(convertToInteger("10px")); 

// Use the Conditional (Ternary) Operator
function checkSign(num) {
     num > 0 ? "positive" : num < 0 ? "negative" : "zero";
     console.log(checkSign(10)); // Output: positive
}

function printManyTimes(str, num) {
    "use strict";

    const SENTENCE = str + " is cool!"
    console.log(SENTENCE)

}

console.log("Coding");

// Mutation of arrays

const s = [5, 6, 7];
function putInPlace() {
    // s = [3,5,7]
    s[0] = 3;
    s[1] = 5;
    s[2] = 7;
}
putInPlace();

// Destructuring Assignment
const source = [1, 2, 3, 4, 5, 6];
function removeFirstTwo(list) {

    const[ , , ...arr] = list;
        
    return arr;
}
const arr = removeFirstTwo(source);
console.log(arr)
console.log(source)
