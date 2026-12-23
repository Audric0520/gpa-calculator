const SUB_NAME_LABEL = "SubName";
const NUMOF_UNITS_LABEL = "NumOfUnits";
const PERCENT_GRADE_LABEL = "PercentGrade";

function getGPASubj(numOfSubjects){
    const gpaGrades = [];
    for(let i = 1; i <= numOfSubjects; i++){
    const gradeInput = document.getElementById(PERCENT_GRADE_LABEL+i);

    if(!gradeInput){
        continue;
    }

    const percentGrade = gradeInput.valueAsNumber;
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
    gpaGrades.push(gpaGrade);
    }
    return gpaGrades;
}
function unitsTimesGPAs(gpaGrades,numOfSubjects){ //TODO currently only calculates for one. Update to make it dynamic
    const weightedUnits = [];
    for(let i = 1; i <= numOfSubjects;i++){
        const unit = document.getElementById(NUMOF_UNITS_LABEL+i);
        if(!unit){
            continue
        }
        weightedUnits.push(unit.valueAsNumber * gpaGrades[i - 1]);
    }
    return weightedUnits;
}
function getTotalUnits(numOfSubjects){
    let totalUnits = 0;
    for(let i = 1; i <= numOfSubjects;i++){
        const unit = document.getElementById(NUMOF_UNITS_LABEL+i);
        if(!unit){
            continue
        }
        
        totalUnits += unit.valueAsNumber;
    }
    return totalUnits;
}
function getOverallGPA(GPAs,totalUnits){ //TODO currently only calculates for one. Update to make it dynamic
    let sum = 0;
    for(let i = 0; i < GPAs.length;i++){
        sum += GPAs[i];
    }
    return sum / totalUnits;
}

function createFormRows(container,numOfSubjects){
    for (let i = 1; i <= numOfSubjects; i++) {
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
    input.id = SUB_NAME_LABEL + number;
    input.placeholder = "Subject Name " + number;
    return input;
}
function createNumOfUnitsInput(number){
    const input = document.createElement("input");
    input.type = "number";
    input.id = NUMOF_UNITS_LABEL + number;
    input.placeholder = "Number of Units " + number;
    return input;
}
function createPercentGradeInput(number){
    const input = document.createElement("input");
    input.type = "number";
    input.id = PERCENT_GRADE_LABEL + number;
    input.placeholder = "Percent Grade " + number;
    return input;
}

function createCell(text) {
    const td = document.createElement("td");
    td.textContent = text;
    return td;
}

function createRow(values, backgroundColor = "grey") {
    const tr = document.createElement("tr");
    tr.style.backgroundColor = backgroundColor;
    values.forEach(value => tr.appendChild(createCell(value)));
    return tr;
}

function createHeaderRow() {
    return createRow(["Subject Name", "Number Of Units", "Percentage Grade"]);
}

function createDataRow(i) {
    return createRow([
        document.getElementById(SUB_NAME_LABEL + i).value,
        document.getElementById(NUMOF_UNITS_LABEL + i).value,
        document.getElementById(PERCENT_GRADE_LABEL + i).value
    ]);
}

function createTableElement() {
    const table = document.createElement("table");
    table.style.backgroundColor = "blue";
    table.style.width = "400px";
    table.style.height = "100px";
    return table;
}

function createDisplayTable(container, number) {
    container.innerHTML = "";

    const table = createTableElement();
    table.appendChild(createHeaderRow());

    for (let i = 1; i <= number; i++) {
        table.appendChild(createDataRow(i));
    }

    container.appendChild(table);
}


document.getElementById("countForm").addEventListener("submit", function (e){
    e.preventDefault();

    const numOfSubjects = document.getElementById("subCount").valueAsNumber;
    const container = document.getElementById("inputs");
    container.innerHTML = ""; 

    createFormRows(container,numOfSubjects);
    
    const submitButton = document.createElement("button");
    submitButton.type="button";
    submitButton.textContent = "Submit";
    submitButton.id="calcBTN";

    submitButton.onclick = function(){
    createDisplayTable(document.getElementById("displayTable"),numOfSubjects);
    const GPAs = getGPASubj(numOfSubjects);
    const totalUnits = getTotalUnits(numOfSubjects);
    const weightedGPAs = unitsTimesGPAs(GPAs,numOfSubjects);
    const overallGPA = getOverallGPA(weightedGPAs,totalUnits);
    console.log(GPAs);
    console.log(totalUnits);
    console.log(weightedGPAs);
    console.log(overallGPA);
    }

    container.appendChild(submitButton);
});
