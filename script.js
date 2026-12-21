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

function createFormRows(container,numOfGrades){
    for (let i = 1; i <= numOfGrades; i++) {
        const row = document.createElement("div");
        row.appendChild(createSubNameInput(i));
        row.appendChild(createNumOfUnitsInput(i));
        row.appendChild(createPercentGradeInput(i));
        container.appendChild(row);
    }
}

function createSubNameInput(number){
    const input = document.createElement("input");
    input.type = "text";
    input.id = "SubName" + number;
    input.placeholder = "Subject Name " + number;
    return input;
}
function createNumOfUnitsInput(number){
    const input = document.createElement("input");
    input.type = "number";
    input.id = "NumOfUnits" + number;
    input.placeholder = "Number of Units " + number;
    return input;
}
function createPercentGradeInput(number){
    const input = document.createElement("input");
    input.type = "number";
    input.id = "PercentGrade" + number;
    input.placeholder = "Percent Grade " + number;
    return input;
}

function createDisplayTable(table, number){
    table.innerHTML = "";

    const wholeTable = document.createElement("table");
    wholeTable.style.backgroundColor = "blue";
    wholeTable.style.width = "400px";
    wholeTable.style.height = "100px";

    const tableRowHeader = document.createElement("tr");
    tableRowHeader.style.backgroundColor = "grey";

    const subNameHeader = document.createElement("td");
    subNameHeader.textContent = "Subject Name";

    const numOfUnitsHeader = document.createElement("td");
    numOfUnitsHeader.textContent = "Number Of Units";

    const percentGradeHeader = document.createElement("td");
    percentGradeHeader.textContent = "Percentage Grade";

    tableRowHeader.appendChild(subNameHeader);
    tableRowHeader.appendChild(numOfUnitsHeader);
    tableRowHeader.appendChild(percentGradeHeader);
    wholeTable.appendChild(tableRowHeader);

    for(let i = 1; i <= number;i++){
    const tableRowData = document.createElement("tr");
    tableRowData.style.backgroundColor = "grey";

    const subNameTD = document.createElement("td");
    subNameTD.textContent = document.getElementById("SubName"+i).value;

    const numOfUnitsTD = document.createElement("td");
    numOfUnitsTD.textContent = document.getElementById("NumOfUnits"+i).value;

    const percentGradeTD = document.createElement("td");
    percentGradeTD.textContent = document.getElementById("PercentGrade"+i).value;

    tableRowData.appendChild(subNameTD);
    tableRowData.appendChild(numOfUnitsTD);
    tableRowData.appendChild(percentGradeTD);
    wholeTable.appendChild(tableRowData);
    }
    table.appendChild(wholeTable);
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

    const numOfGrades = document.getElementById("count").valueAsNumber;
    const container = document.getElementById("inputs");
    container.innerHTML = ""; 

    createFormRows(container,numOfGrades);
    
    const submitButton = document.createElement("button");
    submitButton.type="button";
    submitButton.textContent = "Submit";
    submitButton.id="calcBTN";

    submitButton.onclick = function(){
    createDisplayTable(document.getElementById("displayTable"),numOfGrades);
    }

    container.appendChild(submitButton);
});
