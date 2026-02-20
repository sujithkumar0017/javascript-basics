//Assignment
// Removes duplication for the list

let list = ["sujith","diwa","elango","sundar","sundar","sujith"];
let duplication = [];

for (let i = 0; i < list.length; i++) {
        found = false
    for(let j=0;j<duplication.length;j++){
        if(list[i]==duplication[j]){
            found=true;
            break;
        }
    }
    if(!found){
    duplication.push(list[i])
    }
}
console.log(duplication);


//Removing Duplication using set
const names = new Set(list);
console.log(names)

//Find the count of given word
//Example - Input --> Bala / output --> B=1,a=2,l=1
const word = "bala"
const wordmap ={}

for(let i=0;i<word.length;i++){
    let letter = word[i];
    if(wordmap[letter]){
        wordmap[letter] = wordmap[letter] + 1
    }
    else{
        wordmap[letter]=1
    }
    }
console.log(wordmap)