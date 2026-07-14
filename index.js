const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


let abena_quotes = [
    "To err is human to forgive is divine",
    "The secret of getting ahead is getting started",
    "Success is not final, failure is not fatal: it is the courage to continue that counts"
];


function getRandomIntInclusive(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


let selection = getRandomIntInclusive(0, 2);
let quote = abena_quotes[selection];


console.log("Welcome To Abena's Quotes");


rl.question("Hey, what's your name? : ", function(name){

    rl.question("How are you feeling today (sad, angry, unhappy, stressed)? : ", function(feelings){


        if (feelings === "sad"){
            console.log(name + ", it is okay to feel sad");
            console.log("Your quote for the day is: " + quote);

        } else if (feelings === "angry"){
            console.log(name + ", it is okay to feel angry");
            console.log("Your quote for the day is: " + quote);

        } else if (feelings === "unhappy"){
            console.log(name + ", it is okay to feel unhappy");
            console.log("Your quote for the day is: " + quote);

        } else if (feelings === "stressed"){
            console.log(name + ", it is okay to feel stressed");
            console.log("Your quote for the day is: " + quote);

        } else {
            console.log("Invalid feeling entered");
        }

        rl.close();

    });

});