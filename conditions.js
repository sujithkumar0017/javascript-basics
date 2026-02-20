//<---------------------------------------------------------------------------------------->//
// write a method to find the age and return the output 
// write a another method which takes input from above method and check is eligible

function findAge(yearOfBirth){
    let currentYear = 2026
    year = currentYear - yearOfBirth;
    return year;
}

function ageEligibility(age){
    if(age >= 18){
        console.log("Eligible to vote");
    } else {
        console.log("Not eligible to vote");
    }   
}

ageEligibility(findAge(2005));

//<---------------------------------------------------------------------------------------->//

//Find the age of student and check is voting eligibility
//Find the rank of the Student
// Mark = 0 to 40 - Fail
// Mark = 41 to 60 - Third class
// Mark = 61 to 80 - Second class
// Mark = 81 to 100 - First class

function findRank(marks){
    if (marks >= 0 && marks <=40){
        console.log("Fail");
    } else if (marks >=41 && marks <=60){
        console.log("Third class");
    } else if (marks >=61 && marks <=80){
        console.log("Second class");
    } else if (marks >=81 && marks <=100){
        console.log("First class");
    } else {
        console.log("Invalid marks");
    }
}

findRank(85);