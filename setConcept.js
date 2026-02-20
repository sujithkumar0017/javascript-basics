//set --> No duplication , any data type, Faster


const names = new Set();

names.add("sujith")
names.add("john")
names.add("suriya")
names.add("rohit")
names.add(12)
names.add(true)

console.log(names)

for(let n of names){
    console.log(n)
}

//or

names.forEach(n => console.log(n))