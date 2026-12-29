// practice/08-array-methods.js — transforming DoorCode data

const doors = [
  { name: "Waterworks", securityLevel: 1, passMark: 80 },
  { name: "Comms Tower", securityLevel: 2, passMark: 85},
  { name: "Reactor", securityLevel: 3, passMark: 90,},
];

const scores = [72, 90, 60, 85];

const names = doors.map((door) => door.name);
console.log(`Doors: ${names.join(", ")}`);

const highSecurity = doors.filter((door) => door.securityLevel >= 2);
console.log(`High security: ${highSecurity.map((door) => door.name).join(", ")}`);

const reactor = doors.find((door) => door.name === "Reactor");
console.log(`Found: ${reactor ? reactor.name : "none"}`);

console.log(`Any score >= 90? ${scores.some((score) => score >= 90)}`);
console.log(`All scores >= 60? ${scores.every((score) => score >= 60)}`);

const total = scores.reduce((sum, score) => sum + score, 0);
console.log(`Total: ${total}`);
console.log(`Average: ${total / scores.length}`);

//A:
const labels = ["Waterworks (L1)", "Comms Tower (L2)", "Reactor (L3)"];
console.log(`${labels.join(" | ")}`);

//B: 
const accessibleDoors = doors.filter((doors) => doors.passMark <=85).map((door)=> door.name);
console.log(`Accessible targets: ${accessibleDoors.join(", ")}`);

//C
const highest = scores.reduce((best, score)=> (score > best ? score : best), scores[0]);
console.log(`Highest score: ${highest}`);






