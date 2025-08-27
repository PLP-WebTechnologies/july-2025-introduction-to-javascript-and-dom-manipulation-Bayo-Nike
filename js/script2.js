const birthYear = 2003;
console.log('I was born in: ' + birthYear);

// Arithmetic (mathematical) operators
console.log(10 + 5) // addition
console.log(10 - 5) // substraction
console.log(10 * 5) // maltiplication
console.log(10 / 5) // division
console.log(10 % 5) // modulus

// comparison operators
console.log(5 == "5") // true (loose comparison- only comparing the values)
console.log(5 === "5") // false ( strict comparison- compare both value and datatype)

// JS Functions -named block of code
//  1.to reuse a code

// 1. Declaring a function
/*
function functionName(){

statements...
}
*/

function greet(){
    console.log("Hello World. This message is through a function")
}

greet();

// 2. Declaring a function- using function expression (store a function in a variable))
/*
const name=function(){

statements...
}
*/

const hello=function(){

    console.log("Hello World. This message using a function expression")
}

hello();

// 2. Declaring a function- using arrow function (recommended)
/*
const goodbye=()=>

statements...

*/

const goodbye=()=>console.log("Hello World. This message using an arrow function")


goodbye();

// parameters and return values

function multiply(numOne,numTwo,numThree){
    return numOne * numTwo * numThree;

}

console.log(multiply(3,2,10));
console.log(multiply(6,3,1));


// DOM -Document Object Model
// 1. select an element
    // using its ID attribute . document.getElementById()
    // queryselector()-top down approach, 1st matching to criteria
    // selectSelectorAll()-select every thing, any thing matching to criteria

function changeText(){
    // changing an element
    let title=document.getElementById('title');
    title.textContent="Hello Web Module Session One";
    title.style.color='red';
    // adding an element
    let newDiv=document.createElement('div')
    newDiv.textContent="Hey! It was not here before !!!";
    document.body.appendChild(newDiv);
}
