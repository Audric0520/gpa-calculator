const SUB_NAME_LABEL = "SubName";
const NUMOF_UNITS_LABEL = "NumOfUnits";
const PERCENT_GRADE_LABEL = "PercentGrade";
const GPA_LABEL = "GPA";
const WEIGHTED_GPA_LABEL = "WeightedGPA"; 


const pointRanges = ["96 - 100", "92 - 95", "87 - 91", "82 - 86", "77 - 81", "72 - 76", "68 - 71", "63 - 67", "60 - 62", "0 - 59"];
const percentRanges = ["98% - 100%", "95% - 97%", "92% - 94%", "89% - 91%", "86% - 88%", "83% - 85%", "80% - 82%", "77% - 79%", "75% - 76%", "65% - 74%"];
const gradePointEquivalents = ["4.00", "3.75", "3.50", "3.25", "3.00", "2.75", "2.50", "2.25", "2.00", "0.00"];
const letterGrades = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"];

function storeValue(id, value, targetDiv) {
    let el = document.getElementById(id);
    if (!el) {
        el = document.createElement("span");
        el.id = id;
        el.hidden = true;
        document.getElementById(targetDiv).appendChild(el);
    }
    el.textContent = value;
}

function readValue(id) {
    return Number(document.getElementById(id).textContent);
}

function percentToGPA(percentGrade) {
    if (percentGrade >= 96) return 4.00;
    if (percentGrade >= 92) return 3.75;
    if (percentGrade >= 87) return 3.50;
    if (percentGrade >= 82) return 3.25;
    if (percentGrade >= 77) return 3.00;
    if (percentGrade >= 72) return 2.75;
    if (percentGrade >= 68) return 2.50;
    if (percentGrade >= 63) return 2.25;
    if (percentGrade >= 60) return 2.00;
    return 0.00;
}

function getGPASubj(numOfSubjects){
    for (let i = 1; i <= numOfSubjects; i++) {
        const gradeInput = document.getElementById(PERCENT_GRADE_LABEL + i);
        if (!gradeInput) continue;

        storeValue(GPA_LABEL + i, percentToGPA(gradeInput.valueAsNumber), "inputs");
    }
}

function unitsTimesGPAs(numOfSubjects){ 
    for (let i = 1; i <= numOfSubjects; i++) {
        const unit = document.getElementById(NUMOF_UNITS_LABEL + i);
        if (!unit) continue;

        storeValue(WEIGHTED_GPA_LABEL + i, unit.valueAsNumber * readValue(GPA_LABEL + i),"inputs");
    }
}

function getTotalUnits(numOfSubjects){
    let totalUnits = 0;
    for(let i = 1; i <= numOfSubjects;i++){
        const unit = document.getElementById(NUMOF_UNITS_LABEL+i);
        if(!unit){continue}
        totalUnits += unit.valueAsNumber;
    }
    return totalUnits;
}
function getOverallGPA(numOfSubjects, totalUnits) {
    let sum = 0;
    for (let i = 1; i <= numOfSubjects; i++) {
        if (!document.getElementById(WEIGHTED_GPA_LABEL + i)) continue;
        sum += readValue(WEIGHTED_GPA_LABEL + i);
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
//May merge these 2 functions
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
    return createRow(["Subject Name", "Number Of Units", "Percentage Grade","Grade Point Average","Weighted GPA"]);
}

function createDataRow(i) {
    return createRow([
        document.getElementById(SUB_NAME_LABEL + i).value,
        document.getElementById(NUMOF_UNITS_LABEL + i).value,
        document.getElementById(PERCENT_GRADE_LABEL + i).value,
        readValue(GPA_LABEL+i),
        readValue(WEIGHTED_GPA_LABEL+i)
    ]);
}

function createTableElement() {
    const table = document.createElement("table");
    table.style.backgroundColor = "blue";
    table.style.width = "800px";
    table.style.height = "200px";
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

function createRefTable(container,number){
    container.innerHTML = ""

    const table = createTableElement();
    table.appendChild(createRow(["Point Ranges","% Ranges", "Grd pt. equiv","Letter Grade"]));

    for(let i = 0; i < number;i++){
        table.appendChild(createRefRow(i));
    }

    container.appendChild(table);
}

function createRefRow(i){
    return createRow([
        pointRanges[i],
        percentRanges[i],
        gradePointEquivalents[i],
        letterGrades[i]
    ]);
}

createRefTable(document.getElementById("refTable"), pointRanges.length);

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

    getGPASubj(numOfSubjects);
    unitsTimesGPAs(numOfSubjects);

    const totalUnits = getTotalUnits(numOfSubjects);
    const overallGPA = getOverallGPA(numOfSubjects,totalUnits);

    createDisplayTable(document.getElementById("displayTable"),numOfSubjects);

    console.log(document.getElementById(GPA_LABEL + 1).textContent);
    console.log(totalUnits);
    console.log(document.getElementById(WEIGHTED_GPA_LABEL + 1).textContent);
    console.log(overallGPA);

    document.getElementById("totalUnits").textContent = "Total Units: " + totalUnits;
    document.getElementById("overallGPA").textContent = "Overall GPA: " + overallGPA;
    }

    container.appendChild(submitButton);
});
