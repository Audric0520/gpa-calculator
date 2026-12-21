function showInputs(){
    document.getElementById("inputSub").textContent = subjectName;
    document.getElementById("inputGrade").textContent = percentGrade;
    document.getElementById("calculatedGPA").textContent = gpaGrade;
        Number.isFinite(percentGrade) ? percentGrade.toFixed(2) : "";
}

function getGPASubj(percentGrade){
    let gpaGrade;
    if (percentGrade >= 96) {
        gpaGrade = 4.00;
    }
    else if(percentGrade >=92){
        gpaGrade = 3.75;
    }
    else if(percentGrade >=87){
        gpaGrade = 3.50;
    }
    else if(percentGrade >=82){
        gpaGrade = 3.25;
    }
    else if(percentGrade >=77){
        gpaGrade = 3.00;
    }
    else if(percentGrade >=72){
        gpaGrade = 2.75;
    }
    else if(percentGrade >=68){
        gpaGrade = 2.50;
    }
    else if(percentGrade >=63){
        gpaGrade = 2.25;
    }
    else if(percentGrade >=60){
        gpaGrade = 2.00;
    }
    else{
        gpaGrade = 0.00;
    }
    return gpaGrade;
}
function unitsTimesGPAs(gpaGrade,numUnits){ //TODO currently only calculates for one. Update to make it dynamic
    return gpaGrade * numUnits;
}
function getTotalUnits(numUnits){//TODO Update so it can get more than one unit value
    return numUnits;
}
function getOverallGPA(gpaGrade,numUnits){ //TODO currently only calculates for one. Update to make it dynamic
    return gpaGrade / numUnits;
}

let subjectName, numUnits, percentGrade;
let gpaGrade, unitsTimesGPA, overallGPA;
let totalUnits;

document.getElementById("mySubmit").onclick = function(){
    subjectName = document.getElementById("subName1").value;
    numUnits = document.getElementById("numUnits").valueAsNumber;
    percentGrade = document.getElementById("percentGrade").valueAsNumber;
    gpaGrade = getGPASubj(percentGrade);
    unitsTimesGPA = unitsTimesGPAs(gpaGrade,numUnits);
    totalUnits = getTotalUnits(numUnits);
    overallGPA = getOverallGPA(unitsTimesGPA,totalUnits);
    showInputs();
    document.getElementById("translated").textContent = overallGPA.toFixed(2);
}

document.getElementById("myReset").onclick = function(){
    document.getElementById("inputSub").textContent = "";
    document.getElementById("inputGrade").textContent = "";
    document.getElementById("calculatedGPA").textContent = "";
    document.getElementById("translated").textContent = "";
}

document.getElementById("countForm").addEventListener("submit", function (e){
    e.preventDefault();

    const count = document.getElementById("count").valueAsNumber;
    const container = document.getElementById("inputs");
    container.innerHTML = ""; 

    for (let i = 1; i <= count; i++) {
        const input = document.createElement("input");
        input.type = "number";
        input.id = "grade" + i;
        input.placeholder = "Grade " + i;
        container.appendChild(input);
        container.appendChild(document.createElement("br"));
    }
    const button = document.createElement("button");
    button.type="button";
    button.textContent = "Submit";
    button.id="calcBTN";
    container.appendChild(button);
});