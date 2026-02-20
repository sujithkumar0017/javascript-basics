
const firstName = "sujith";

console.log(firstName.toUpperCase());
console.log(firstName.toLowerCase());
console.log(firstName.length)
console.log(firstName.slice(0,3));
console.log(firstName.concat(" kumar"));
console.log(firstName.includes("suji"));
console.log(firstName.endsWith("th"));
console.log(firstName.startsWith("su"));

let location = "Chennai,Delhi,Pune,Bangalore";
console.log(location.split(","));
console.log(location.split(",")[1]);


let message = "   Hello World   ";
console.log(message.trim());
console.log(message.trimStart());
console.log(message.trimEnd());

console.log(message.repeat(3).trim());
console.log(message.replace("World","Javascript").trim());

const program = "I love Javascript because Javascript is versatile";
console.log(program.replace("Javascript","JS"));
console.log(program.replaceAll("Javascript","JS"));


//type casting
let value = 123;
console.log(typeof(value));
console.log(typeof(value.toString()));
console.log(typeof(parseInt(value)));
