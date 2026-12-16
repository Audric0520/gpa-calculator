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
function showInputs(){
    document.getElementById("inputSub").textContent = subjectName;
    document.getElementById("inputGrade").textContent = numUnits;
    document.getElementById("inputGPA").textContent = percentGrade;
}

let subjectName, numUnits, percentGrade;

document.getElementById("mySubmit").onclick = function(){
    subjectName = document.getElementById("subName1").value;
    numUnits = document.getElementById("numUnits").valueAsNumber;
    percentGrade = document.getElementById("percentGrade").valueAsNumber;
    showInputs();
     let sum = numUnits + percentGrade;
     document.getElementById("sum").textContent = sum;
     
}

document.getElementById("myReset").onclick = function(){
    document.getElementById("inputSub").textContent = "";
    document.getElementById("inputGrade").textContent = "";
    document.getElementById("inputGPA").textContent = "";
}