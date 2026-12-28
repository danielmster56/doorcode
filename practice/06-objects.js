const door = {
    name: "Waterworks",
    securityLevel: 3,
    isLocked: true,
    lessonsDone: 2,
    lessonsRequired: 3,
    authScore: 72,
    passMark: 80,
    tags: ["water", "pump"],
    location:{
        wing: "Hydro wing",
        floor: 1,
        },
};

function canOpenDoor(door) {
    const lessonsComplete = door.lessonsDone >= door.lessonsRequired;
    const authPassed = door.authScore >= door.passMark;
    return lessonsComplete && authPassed;
}

function doorReport(door) {
    if (canOpenDoor(door)) {
        return `${door.name} door unlocked. Welcome through.`;
    }
    if (door.lessonsDone < door.lessonsRequired) {
        return `Door sealed! Finish ${door.lessonsRequired - door.lessonsDone} more lesson(s) first! :b`;        
    }
    return `Auth check failed! (${door.authScore}% / ${door.passMark}%). Try Again. `;    
}

console.log(`Door: ${door.name} (level ${door.securityLevel})`);
console.log(`Locked: ${door.isLocked}`);
console.log(`Tags: ${door.tags.join(", ")}`);
console.log(doorReport(door));

door.lessonsDone = 3;
door.authScore = 85;
door.isLocked = false;
console.log(doorReport(door));

//A: adicionar objeto ninho ao objeto principal e criar uma sentença com placeholder e dot access
console.log(`To access ${door.name}, go to ${door.location.wing}, floor ${door.location.floor}.`);

//B funções que leem e alteram objetos
function doorLabel(door) {
    return `${door.name} (level ${door.securityLevel})`;
}
console.log(doorLabel(door));

function unlockDoor(door) {
    door.isLocked = false;     
}

door.isLocked = true;
console.log(door.isLocked);
unlockDoor(door)
console.log(door.isLocked);

// C: objetos contendo listas e loop
const wing = {
    name: "Hydro Wing",
    doors: [
        door,
        {
            name: "Greenhouse",
            securityLevel: 1,
            isLocked: true,
            lessonsDone: 2,
            lessonsRequired: 3,
            authScore: 90,
            passMark: 80,
            tags: ["food"],
        },
    ],
};

for (const d of wing.doors) {
    if (canOpenDoor(d)){
        console.log(`${d.name}: unlocked `);        
    }else{
        console.log(`${d.name}: sealed `);        
    }
}





