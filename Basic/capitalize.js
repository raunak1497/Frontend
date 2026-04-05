let name = prompt("Enter your name");

let  capitalize = (name) => {
    name = name.charAt(0).toUpperCase() + name.slice(1);
    return name;
}

console.log(capitalize(name));
let name = prompt("Enter your name");
let lastLetter =(name) =>{
    return name.slice(-1);
}
console.log(lastLetter(name));

let getComputerChoice = () => {
    let choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random()*3)]
}


let getHumanChoice = () => {
    let choices = ['rock', 'paper', 'scissors'];
    return choices[Math.floor(Math.random()*3)]
}

let playGame = () => {
    let human = 0,computer = 0;
    for(let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        if(humanChoice === computerChoice) {
            continue;
        }
        if(humanChoice === 'rock' && computerChoice === 'scissors') {
            human++;
        }
        if(humanChoice === 'scissors' && computerChoice === 'paper') {
            human++;
        }
        if(computerChoice === 'rock' && humanChoice === 'scissors') {
            computer++;
        }
        if(computerChoice === 'paper' && humanChoice === 'rock') {
            computer++;
        }
        if(computerChoice === 'scissors' && humanChoice === 'paper') {
            computer++;
        }
    }
    if(human > computer) {
        return "You win";
    }
    if(computer > human) {
        return "You lose";
    }
    return "It's a tie";
}
console.log(playGame());

let camelize = (words) => {
    return words.split("-")
    .map((word,index) => index === 0? word : word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
    
}
console.log(camelize("the-stealth-warrior"));

let isValid= (x,a,b) => {
    if(x>=a && x<=b) {
        return true;
    }
    return false;
}
let filterRange = (arr,a,b) => {
    return arr.filter(x => isValid(x,a,b))
}
console.log(filterRange([1,2,3,4,5],1,3));
let filterRangeInPlace = (arr, a, b) =>{
    return arr.filter(x => x>=a && x<=b);
}
console.log(filterRangeInPlace([1,2,3,4,5],1,3));

let arr = [5, 2, 1, -10, 8];

arr.sort((a, b) => b - a);

console.log( arr );