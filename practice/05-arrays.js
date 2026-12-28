const doors = ["Waterworks", "Comms Tower", "Reactor"];

console.log(`Doors in the facility: ${doors.length}`);

for (const door of doors) {
    console.log(`- ${door}`);    
}

console.log("Door Directory: ");
for (let i = 0; i < doors.length; i++) {
    console.log(`${i + 1}. ${doors[i]}`);
}

const chargesEarned = [10, 25, 15, 30];

let totalCharge = 0;
for (const charge of chargesEarned) {
    totalCharge = totalCharge + charge;    
}

console.log(`Total charge: ${totalCharge}`);



//A
doors.push("Greenhouse");

for (const door of doors) {
    if (door.length > 9) {
        console.log(`- ${door}`);
    }   
}

//B
function sumCharges (charges) {
    let total = 0;
    for (const charge of charges) {
        total += charge;        
    }
    return total
    
}
console.log(sumCharges(chargesEarned));
console.log(sumCharges([5, 5, 10]));

//C
function highestCharge(charges){
    let highest = charges[0];

    for (let i = 1; i < charges.length; i++) {
        if (charges[i] > highest) {
            highest = charges[i];            
        }        
    }
    return highest
}

console.log(highestCharge([10, 25, 15, 30]))