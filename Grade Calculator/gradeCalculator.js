let courseName = document.getElementById('course-name');
let mark1 = document.getElementById('mark1');
let mark2 = document.getElementById('mark2');
let result = document.getElementById('result');
const btn = document.getElementById('btn');
let course = {
    'name' : '',
    'creditValue' : 4,
    'semesterGrades' : [],
    'grades' : ['A', 'B', 'C', 'D', 'F']
}





btn.onclick = () => {
    course['name'] = courseName.value;
    course['semesterGrades'].push(Number(mark1.value));
    course['semesterGrades'].push(Number(mark2.value));

    let totalMark = (total = 0) => {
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


    console.log(totalMark() / 2)
    console.log(course.name);
    console.log(course.semesterGrades);
}

btn.addEventListener('click', () => {
    event.target.textContent = 'Checked ✅';
})


// while(i <= semester) {
//     let grade = window.prompt(`ENTER SEMESTER ${i} MARK:`);
//     course.semesterGrades.push(Number(grade));
//     i++;
// }