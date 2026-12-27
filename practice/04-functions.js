// practice/04-functions.js — reusable DoorCode rules

function canOpenDoor(lessonsDone, lessonsRequired, authScore, passMark) {
    const lessonsComplete = lessonsDone >= lessonsRequired;
    const authPassed = authScore >= passMark;
    return lessonsComplete && authPassed;
};

function doorReport(doorName, lessonsDone, lessonsRequired, authScore, passMark) {
    if (canOpenDoor(lessonsDone, lessonsRequired, authScore, passMark)) {
        return `${doorName} door unlocked. Welcome through! `;          
    }    
    if (lessonsDone < lessonsRequired) {
        return `Door sealed! Finish ${lessonsRequired - lessonsDone} more lesson(s) first. `;
    }
    return `Lessons done, but auth check failed! (${authScore}% / ${passMark}%). Try again.`
}

const doubleCharge = (charge) => charge * 2;
console.log(doorReport("Waterworks", 3, 3, 85, 80));
console.log(doorReport("Waterworks", 3, 3, 72, 80));
console.log(doorReport("Waterworks", 2, 3, 85, 80));
console.log(doubleCharge(25));

const addCharge = (charge, amount) => charge + amount;
console.log(addCharge(40, 35));

console.log(canOpenDoor(3, 3, 72, 80));
