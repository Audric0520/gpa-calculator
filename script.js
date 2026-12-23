const SUB_NAME_LABEL = "SubName";
const NUMOF_UNITS_LABEL = "NumOfUnits";
const PERCENT_GRADE_LABEL = "PercentGrade";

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
