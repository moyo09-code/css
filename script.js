let name ="Faiza"
let greeting =" Good morning everyone"

console.log(name)
console.log(greeting)
// Data Types 
// this refers to what kind of data you can store in a variable
// and their are two primitive and non-primitive

// primitive are 5
// string,number,boolean,null,underfined

// non primitive re atleast three
// arrays,objects and functions

// string
// a string data type contains alphanumeric characters and punctuations.and enclosed in a quotation.

let organisation ="Digital Fortress 289837 ><?><,><.>"
let greetings ="Hello. I am a student"

// number
// this consist of numeric characters

console.log(`My name is ${name1} and I registered for ${course} but i'm currently in ${present}`)
console.log(" My name is " + name +" and I registered " + course +" but i'm currently in " + present +".")

function sayHello() {
    console.log("Hello everyone. How are you doing?")   
}
sayHello()

function callOnlyOnePerson(name1) {
    console.log(`Hello ${name1}. How are you doing?`)   
}

callOnlyOnePerson("Moyo")

function addTwoNumbers(num1,num2) {
    let sum = num1 + num2;
    console.log(`The sum of ${num1} and ${num2} is ${sum} `)
}

addTwoNumbers(10,334)
addTwoNumbers(928,386)


function addTwoNumbers(num1,num2) {
    let sum = num1 - num2;
    console.log(`The difference of ${num1} and ${num2} is ${sum} `)
}

addTwoNumbers(10,334)
addTwoNumbers(928,386)

function productofTwoNumbers(num1,num2,num3,num4) {
    let sum = num1 + num2;
    let sum2 = num3 + num4;
    const product = sum * sum2;
    console.log(`The product of ${num1} and ${num2} is ${sum} and product of ${num3} and ${num4} is ${sum2}  which the product of  ${sum} and ${sum2} is ${product}`)
}

productofTwoNumbers(10,29,20,50)
productofTwoNumbers(20,30,30,54)

let age = 18

if(age < 18) {
    console.log("User is a minor")
} else{
    console.log("User is not a minor")
}

let ages = 18

if(age <= 18) {
    console.log("User is a minor")
} else if( ages > 18 && ages <21){
    console.log("User is an adult but still a in minor according to US laws.")
} else if (age >= 21 ) {
    console.log("User is not a minor.")
} else {
    console.log("Invalid number.")
}

let weather = 20

if( weather < 20) {
   console.log("It is cold.")
} else if( weather >= 20 && weather < 32){
   console.log("It is warm.")
} else if (weather >= 32) {
   console.log("It is hot")
} else {
   console.log("Invalid number.")
}
if (5) {
    console.log("")
}