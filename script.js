/*
function greet(){
    console.log("Hello")
}

function add(first,second){
    return first + second;
}

function signup(name){
    names.push(name)
    return names;
}

//window.alert("Hello");

let testVar = "Test";
let first = 10;
let second = 20;

let names = ["John","Ken","James"];

signup("Mark")
console.log(names)
*/
let firstGrade,secondGrade;
document.getElementById("mySubmit").onclick = function(){
     firstGrade = document.getElementById("numUnits").valueAsNumber;
     secondGrade = document.getElementById("percentGrade").valueAsNumber;
     let sum = firstGrade + secondGrade;
     console.log(sum)
     document.getElementById("sum").textContent = sum;
}