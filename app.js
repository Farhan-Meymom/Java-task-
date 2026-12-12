
// pizza calculator

var quantity=+prompt("How many pizza do u want each pizza cost 850")
var total=quantity* 850
if (quantity <= 3){
    alert(total)
}
else if (quantity >= 4 ){
    var discount=total* 10 /100;
    alert(total-discount)
}
// zombie challenge

var health=+prompt("enter your health points")
if(health >=70 && health >=100){
    alert("You are strong")
}
else if(health >=40 && health <=70){
    alert("You are injurd")
}
else if(health >=1 && health <=39){
    alert("heal youself you are citical")
}
else if(health === 0){
    alert("Game over")
}
else{
    alert("unknown information")
}


// Agent names

var agentName = prompt("Enter your secret agent name:");
var agentAge = prompt("Enter your age:");

alert("Welcome, Agent " + agentName + "!");

console.log("Agent Name: " + agentName);
console.log("Age: " + agentAge);

// netflix mood 

var mood=prompt("What is your mood Happy Sad Bored or excited")

if(mood ==="happy"){
    alert("1,Laapataa Ladies  2,zindagi na milegi dobara  3,Ludo  4,Bereilly ki barfi  5,Crew ")
}
else if (mood === "sad"){
    alert("1,Dear zindagi 2,The intern  3,Queen  4,The seceret life of walter mitty  5,tamasha")
}
else if (mood === "bored"){
    alert("1,andhadhun 2,chor nikal ke bhaga  3,drishyam  4,haseen dilruba 5,monica o my darling")
}
else if (mood === "excited"){
    alert("1,rrr 2,jawan 3,animal 4,pathan 5,kgf")
}

else{
    alert("Unknown mood detected")
}