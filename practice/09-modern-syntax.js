// practice/09-modern-syntax.js — modern JS patterns for DoorCode

const door = {
  name: "Waterworks",
  securityLevel: 2,
  passMark: 80,
  tags: ["water", "pump"],
};

const survivor = {
  name: "Rook",
  charge: 40,
  progress: {
    "hydro-01": { lessonsDone: 2, bestAuthScore: 72 },
  },
};

//object destructuring with rename and default
const { name: doorName, securityLevel, floor = 1} = door;
console.log(`${doorName} (L${securityLevel}) is on floor ${floor}. `);

//array destructuring with rest
const [firstTag, ...otherTags] = door.tags;
console.log(`First tag: ${firstTag}; other tags: ${otherTags.join(", ")}`);

//Spread: immutable-style updates
const lockedDoor = {...door, isLocked: true};
const upgradeDoor = {...door, securityLevel: 3};
console.log(`Locked copy: ${lockedDoor.name}, L${lockedDoor.securityLevel}`);
console.log(`Original still L${door.securityLevel}; upgraded L${upgradeDoor.securityLevel}`);

const newTags = [...door.tags, "green"];
console.log(`New tags: ${newTags.join(", ")}`);

//rest parameters and spread arguments
function sumCharges(...charges) {
  return charges.reduce((total, charge) => total + charge, 0);
}

const charges = [10, 25, 15];
console.log(`Sum literal: ${sumCharges(10, 25, 15)}`);
console.log(`Sum spread: ${sumCharges(...charges)}`);


//optional chaining and nullish coalescing
const hydroProgress = survivor.progress["hydro-01"];
const unknownProgress = survivor.progress["atlantis-01"];
console.log(`Hydro Lessons: ${hydroProgress?.lessonsDone}`);
console.log(`Atlantis Lessons: ${unknownProgress?.lessonsDone}`);
console.log(`Atlantis Lessons fallback: ${unknownProgress?.lessonsDone ?? 0}`);

const bestScore = 0;
console.log(`OR fallback: ${bestScore || 50}`);
console.log(`Nullish fallback: ${bestScore ?? 50}`);

//myturn
//A
const { name: survivorName, charge} = survivor;
console.log(`${survivorName} | Charge: ${charge}`);


//B
const newDoor = {...door, securityLevel: 4};
const newDoorTags = [...newDoor.tags, "sealed"]
console.log(`Level ${newDoor.securityLevel} tags: ${newDoorTags.join(", ")}`);
console.log(`Original door: L${door.securityLevel} ${door.tags.join(", ")}`);

//C
function getLessonsDone(survivor, doorId) {
  return survivor.progress[doorId]?.lessonsDone?? 0;  
}

console.log(getLessonsDone(survivor, "hydro-01"));
console.log(getLessonsDone(survivor, "Atlantis"));
