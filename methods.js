
//Function without parameters and without return type
function add(){
    let i = 10;
    let j = 20;
    let sum = i + j;
    console.log("The sum of two numbers is",sum);
}

add();

//Function with parameters and without return type
function multiply(a,b){
    let mul = a * b;
    console.log("The multiplication of two numbers is",mul);
}

multiply(5,4);

//Function with parameters and with default parameters and without return type
function subtract(a,b=2){
    let sub = a - b;
    console.log("The subtraction of two numbers is",sub);
}

subtract(10);
subtract(10,5);

//Function with parameters and with return type

function divide(a,b){
    let div = a / b;
    return div;
}

let result = divide(20,4);
console.log("The division of two numbers is",result);



//Exercise:

//add() - no parameters and no return type
//subtract(a,b) - with parameters and no return type
//multiply(a,b) - with parameters and with default parameters and no return type -> number
//divide(a,b) - with parameters and with return type -> number
//percentage() - no parameters and returns number


function add_1(){
    let a = 15;
    let b = 25;
    let sum = a + b;
    console.log("The sum of two numbers is",sum);
}

function subtract_1(a,b){
    let sub = a - b;
    console.log("The subtraction of two numbers is",sub);
}
function multiply_1(a,b=3){
    let mul = a * b;
    console.log("The multiplication of two numbers is",mul);
}

function divide_1(a,b){
    let div = a / b;
    return div;
}
function percentage_1(){
    let total = 500;
    let score = 450;
    let percent = (score/total) * 100;
    return percent;
}