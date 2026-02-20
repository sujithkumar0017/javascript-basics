//Key value pair
// duplication was not allowed in keys
// allows duplication in values

let customerDetails = new Map()

customerDetails.set("Name","sujith")
customerDetails.set("Mobile","998989999")
customerDetails.set("age",36)
customerDetails.set("email","sujith@yopmail.com")
customerDetails.set(110,"count")

console.log(customerDetails)

console.log("Customer age is ",customerDetails.get("age"));
console.log(customerDetails.size)

console.log(customerDetails.keys())
console.log(customerDetails.values())

customerDetails.delete("Mobile")
console.log(customerDetails)


if (customerDetails.has("email")){
    console.log("key already exists")
}
else{
    customerDetails.set("email","arun@yopmail.com")
}


customerDetails.clear()
console.log(customerDetails)


//Find the count of given word
//Example - Input --> Bala / output --> B=1,a=2,l=1

word = "bala"

for(i=0;i<word.length;i++){
    console.log(word[i])
}