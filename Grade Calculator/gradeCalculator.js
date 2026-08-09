/**
 * VARIABLES:
 * courseName -> Carries course name
 * mark1 -> Stores 1st semester mark
 * mark2 -> Stores 2nd semester mark
 * result -> Used to display a grade at the end
 * btn -> function is called when clicked
 */
let courseName = document.getElementById('course-name');
let mark1 = document.getElementById('mark1');
let mark2 = document.getElementById('mark2');
let result = document.getElementById('result');
const btn = document.getElementById('btn');

// Object: For a given course
let course = {
    'name' : '',
    'creditValue' : 4,
    'semesterGrades' : [],
    'grades' : ['A', 'B', 'C', 'D', 'F']
}





btn.onclick = () => {
    /**
     * When btn is clicked:
     *      course name stored in course.name
     *      mark1 in course.semesterGrades
     *      mark2 in course.semesterGrades
     *      loop through course.semesterGrades to get total
     *      average is gotten by diving by 2
     *      uses if-statements to generate results
     */
    course['name'] = courseName.value;
    course['semesterGrades'].push(Number(mark1.value));
    course['semesterGrades'].push(Number(mark2.value));

    let totalMark = (total = 0) => {
        /**
         * returns the total of 1st and 2nd sem marks
         */
        for(let i = 0; i < course.semesterGrades.length; i++) {
            total += course.semesterGrades[i];
        }
        return total;
    }

    let agvMark = totalMark() / 2;

    if (agvMark <= 19) {
        result.textContent = 'Grade: F, Very Bad ❌ ❗';
    }else if(agvMark <= 39) {
        result.textContent = 'Grade: D, Poor ❌';
    }else if(agvMark <= 59) {
        result.textContent = 'Grade: C, Not Bad ❎';
    }else if(agvMark <= 79) {
        result.textContent = 'Grade: B, Good ✅';
    }else {
        result.textContent = 'Grade: A, Exccelent ✅👍';
    }
}

btn.addEventListener('click', () => {
    event.target.textContent = 'Checked ✅';
})