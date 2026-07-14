// Abena is a random quote generator that generates quotes to help people stay on their toes

let abena_quotes = [
    "To err is human to forgive is divine",
    "The secret of getting ahead is getting started",
    "Success is not final, failure is not fatal: it is the courage to continue that counts"  
];

function getRandomIntInclusive(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

let selection = (getRandomIntInclusive(0,2)); 
let quote = abena_quotes[selection];

console.log("Welcome To Abena's Quotes")
console.log("Your quote for the day is: " + quote)

