const doorName = "Waterworks";
const lessonsDone = 2;
const lessonsRequired = 3;
const authScore = 72;
const passMark = 80;

const lessonsComplete = lessonsDone >= lessonsRequired;
const authPassed = authScore >= passMark;

console.log(`Lessons complete: ${lessonsComplete}`);
console.log(`Auth passed: ${authPassed}`);

if (lessonsComplete && authPassed) {
    console.log(`${doorName} door unlocked. Welcome through! `);   
}else if (lessonsComplete && !authPassed){
    console.log(`Lessons done, but auth check failed (${authScore}% / ${passMark}%). Try again! `);  
}else{
    console.log(`Door sealed! Finish ${lessonsRequired - lessonsDone} more lessons(s) first! `);
}