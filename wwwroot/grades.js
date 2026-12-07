//okay this is math page, and dosnt need to be changed untill i ad more schools DAL SPECIFIC
//here is the grade scale chart thing
const gradeScale = [
    { min: 90, letter: 'A+', points: 4.3 },
    { min: 85, letter: 'A', points: 4.0 },
    { min: 80, letter: 'A-', points: 3.7 },
    { min: 77, letter: 'B+', points: 3.3 },
    { min: 73, letter: 'B', points: 3.0 },
    { min: 70, letter: 'B-', points: 2.7 },
    { min: 65, letter: 'C+', points: 2.3 },
    { min: 60, letter: 'C', points: 2.0 },
    { min: 55, letter: 'C-', points: 1.7 },
    { min: 50, letter: 'D', points: 1.0 },
    { min: 0, letter: 'F', points: 0 },
];

//the current grade for one class, only count iteems that have a grade, set to 0, if empty skip, calc the grade and weight to perent, calc total weight erned add smth for nothing is no grades yet
function classPercent(oneClass) {
    let earned = 0;
    let weightSoFar = 0;

    oneClass.items.forEach(item => {
        if (item.grade !== null) {
            earned += item.weight * item.grade / 100;
            weightSoFar += item.weight;
        }
    });

    if (weightSoFar === 0) return null;
    return earned / weightSoFar * 100;
}

//match the percent to the latter in the grade chart and to like a 'gpa' point
function letterGrade(percent) {
    return gradeScale.find(step => percent >= step.min);
}

//now get the overall gpa, so we need credits and gpa points, start at 0, skip classes with no grades, calc the credits and gpa points
function overallGpa(classes) {
    let totalPoints = 0;
    let totalCredits = 0;

    classes.forEach(oneClass => {
        const percent = classPercent(oneClass);
        if (percent !== null) {
            totalPoints += letterGrade(percent).points * oneClass.creditHours;
            totalCredits += oneClass.creditHours;
        }
    });
    if (totalCredits === 0) return null;
    return totalPoints / totalCredits;
}

//wanna add a least needed to x part
function nextGoal(oneClass) {
    const percent = classPercent(oneClass);
    if (percent === null) return null;

    let earned = 0;
    let totalWeight = 0;
    let weightLeft = 0;

    oneClass.items.forEach(item => {
        totalWeight += item.weight;
        if (item.grade === null) {
            weightLeft += item.weight;
        } else {
            earned += item.weight * item.grade / 100;
        }
    });

    if (weightLeft === 0) return null;

    const currentIndex = gradeScale.findIndex(step => percent >= step.min);
    const targetIndex = Math.max(currentIndex - 2, 0);
    if (targetIndex === currentIndex) return null;

    const target = gradeScale[targetIndex];

    const needed = (target.min * totalWeight / 100 - earned) / weightLeft * 100;

    return { from: gradeScale[currentIndex].letter, to: target.letter, needed: needed };
}
