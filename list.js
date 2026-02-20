let name = "bala"

// List allows duplications values
// List can accepts all kind of datatypes values.

let names = ["Bala","John","Vijay","Bala",23,true]
console.log(names)
console.log(typeof names)

//to get data from specific index
console.log(names[2])

//upate the list
names[4] = 27
console.log(names)

//size
console.log(names.length)

//adding new data to existing list object

names.push("sujith")
console.log(names)

//add the data at front of the list 
names.unshift("1")
console.log(names)

//to delete the data - pop() removes last element of the list
names.pop()
console.log(names)

// Removes the first element of the list.
names.shift()
console.log(names)

//traversing using for-loop
for(let i=0;i<names.length;i++){
    console.log("Welcome",names[i])
}



