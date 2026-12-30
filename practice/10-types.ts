// practice/10-types.ts — typing DoorCode's data

interface Door {
    id: string;
    name: string;
    securityLevel: number;
    lessonsRequired: number;
    passMark: number;
    tags: string[];
}

interface Progress {
    lessonsDone: number;
    bestAuthScore: number;
}

interface Survivor {
    name: string;
    charge: number;
    progress: Record<string, Progress>;
}

type DoorState = "OPEN" | "LOCKED";

const doors: Door[] = [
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
    {   id: "reactor-01",
        name: "Reactor",
        securityLevel: 3,
        lessonsRequired: 5,
        passMark: 90,
        tags: ["power"],        
    },
];

const survivor: Survivor = {
    name: "Rook",
    charge: 40,
    progress: {
        "hydro-01": { lessonsDone: 2, bestAuthScore: 72 },
        "comm-01": { lessonsDone: 4, bestAuthScore: 90 },
        "reactor-01": { lessonsDone: 5, bestAuthScore: 60 },
    },
};

function getProgress(survivor: Survivor, doorId: string): Progress {
    return survivor.progress[doorId] ?? {lessonsDone: 0, bestAuthScore: 0};    
}

function canOpenDoor(door:Door, progress: Progress): boolean {
    const lessonsComplete = progress.lessonsDone >= door.lessonsRequired;
    const authPassed = progress.bestAuthScore >= door.passMark;
    return lessonsComplete && authPassed;    
}

function doorState(door:Door, progress: Progress): DoorState {
    return canOpenDoor(door, progress) ? "OPEN" : "LOCKED";
}

function doorReport(door: Door, progress:Progress): string {
    if (canOpenDoor(door, progress)) {
        return "Welcome through! ";
    }
    if (progress.lessonsDone < door.lessonsRequired) {
        const remaining = door.lessonsRequired - progress.lessonsDone;
        return `Finish ${remaining} more lessons! `;        
    }
    return `Auth ${progress.bestAuthScore}% / ${door.passMark}%. `;  
    //B test
    //  return `Auth ${progress.authScore}% / ${door.passMark}%. `;  
}

for (const door of doors) {
    const progress = getProgress(survivor, door.id);
    console.log(`${door.name}: ${doorState(door, progress)} - ${doorReport(door, progress)} `);    
}
function countOpen(doors:Door[], survivor: Survivor): number {
    return doors.filter((door) => canOpenDoor(door, getProgress(survivor, door.id))).length;
}

console.log(`Open doors: ${countOpen(doors, survivor)}`);
