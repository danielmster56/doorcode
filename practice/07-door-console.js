// practice/07-door-console.js — Week 1 DoorCode CLI

const doors = [
    {
        id: "hydro-01",
        name: "Waterworks",
        securityLevel: 1,
        lessonsRequired: 3,
        passMark: 80,
        tags: ["water", "pump"],
    },
    {
        id: "comm-01",
        name: "Comms Tower",
        securityLevel: 2,
        lessonsRequired: 4,
        passMark: 85,
        tags: ["radio", "signal"],
    },
    {
        id: "reactor-01",
        name: "Reactor",
        securityLevel: 3,
        lessonsRequired: 5,
        passMark: 90,
        tags: ["power"],
    },
    {
        id: "garden-01",
        name: "Greenhouse",
        securityLevel: 2,
        lessonsRequired: 2,
        passMark: 75,
        tags: ["food", "plants"],
    },

];

const survivor = {
    name: "Rook",
    charge: 40,
    progress: {
        "hydro-01": {lessonsDone: 3, bestAuthScore: 85},
        "comm-01": {lessonsDone: 4, bestAuthScore: 90},
        "reactor-01": {lessonsDone: 5, bestAuthScore: 60},
        "garden-01": {lessonsDone: 2, bestAuthScore: 80},
    },
};

function getProgress (survivor, doorId) {
    return survivor.progress[doorId] || {lessonsDone: 0, bestAuthScore: 0};    
}

function canOpenDoor(door, progress) {
    const lessonsComplete = progress.lessonsDone >= door.lessonsRequired;
    const authPassed = progress.bestAuthScore >= door.passMark;
    return lessonsComplete && authPassed;    
}

function doorReport(door, progress) {
    if (canOpenDoor(door, progress)) {
        return "UNLOCKED - Welcome through. ";
    }
    if (progress.lessonsDone < door.lessonsRequired) {
        const remaining = door.lessonsRequired - progress.lessonsDone;
        return `SEALED - finish ${remaining} more lesson(s). `;
    }
    return `SEALED - auth ${progress.bestAuthScore}% / ${door.passMark}%. `;
}
function printReport(survivor, doors) {
    console.log(`=== DoorCode console | ${survivor.name} | charge ${survivor.charge} ===`);
    let unlockedCount = 0;

    for (const door of doors) {
        const progress = getProgress(survivor, door.id);
        const open = canOpenDoor(door, progress);
        const state = open ? "OPEN" : "LOCKED";
        const label = `${door.name} (L${door.securityLevel})`;

        if (open) {
            unlockedCount++;
        }
        console.log(`[${state}] ${label}: ${doorReport(door, progress)}`);        
    }
    console.log(`Unlocked: ${unlockedCount} of ${doors.length}`);    
}
function printDoor(survivor, doors, doorId) {
    const search = doorId.toLowerCase();
    for (const door of doors) {
        if (door.id === search || door.name.toLowerCase().includes(search)) {
            const progress = getProgress(survivor, door.id);
            console.log(`${door.name} (L${door.securityLevel})`);
            console.log(`Tags: ${door.tags.join(", ")}`);
            console.log(`Progress: ${progress.lessonsDone}/${door.lessonsRequired} lessons`);
            console.log(`Best auth: ${progress.bestAuthScore}% / ${door.passMark}%`);
            console.log(`Status: ${doorReport(door, progress)}`);
            return;                          
        }        
    }
    console.log(`No door found with id: ${doorId}`);   
}
const requestedDoor = process.argv[2];

if (requestedDoor) {
    printDoor(survivor, doors, requestedDoor);
} else {
    printReport(survivor, doors);
}


