




// Online JavaScript Compiler (interpreter) - Run JavaScript Code Instantly
// Use this powerful online JavaScript editor to write and test code in real-time.
console.log("Run Javascript code online with WsCube Tech")

// let firstName = prompt('Enter Your First Name');
// let lastName = prompt('Enter Your Last Name');

// let fullName = firstName + ' ' + lastName;

// let greet = `Good day  ${fullName}`;

// console.log(greet);


// let favoritPhone = prompt('Enter Phohe Model');
// let strLength = favoritPhone.length;

// console.log(`${favoritPhone} The length of the String is ${strLength}`);

let letterIndex = 'Pakistani';

let indexNumber = letterIndex.indexOf('n');

console.log(`The index of 'n' is ${indexNumber}.`);


let lastIndex = 'Hello World';

let lastIndexNumber = lastIndex.lastIndexOf('l');

console.log(`The last index of 'l' of ${lastIndex} is ${lastIndexNumber}.`);

let charIndex = letterIndex.charAt(3);

console.log(`The 3rd index letter of ${letterIndex} is ${charIndex}.` );

let cityName = 'Haydrabad';

console.log(cityName);

let updateCityName = cityName.replace('Haydrabad', 'Islamabad');

console.log(`City name updated ${updateCityName}`);


let message = 'Ali and Sami are best friends. They play cricket and football together.';

let updatMessage = message.replace('and', '&' );

console.log(updatMessage);

let stringNumber = '472';
console.log(stringNumber);
console.log(typeof stringNumber);

stringNumber = Number(stringNumber);


console.log(typeof stringNumber);
console.log(stringNumber);

let changeToCapitalLetter = prompt('Enter word to chage it ot capital letters');
console.log(changeToCapitalLetter.toUpperCase());

let js1 = prompt('Enter word to change first letter capitilize')
let js = js1.slice(0,1);
js = js.toUpperCase();
console.log(js);
let remainingLetters = js1.slice(1);
console.log(remainingLetters)
let newWorld = js+remainingLetters;

console.log(newWorld)

////////////////////////////////////////////////////////////////////////////////
//14


let array = ['cake', 'apple pie', 'cookie', 'chips', ];

let userInput = prompt('Welcome to ABC Bakery what do you want to order Sir/Madam');
let changeToLc = userInput.toLowerCase();

let found = false;

for(let i = 0; i < array.length; i++) {

    if (changeToLc === array[i].toLowerCase()) {
        console.log(`${changeToLc} ITEM FOUND`);
        found = true;
        break;
    }
};

if (!found) {
    console.log(`${changeToLc} NOT FOUNE`)
}


//////////////////////////////////////////////////////////////////////////////
//15

/*
let userPassword = prompt("Enter password");

let hasAlphabets = /[a-zA-Z]/.test(userPassword);
let hasNumbers = /[0-9]/.test(userPassword);
let startsWithNumber = /^[0-9]/.test(userPassword);

if (
    userPassword.length >= 6 &&
    hasAlphabets &&
    hasNumbers &&
    !startsWithNumber
) {
    console.log("ACCEPTED");
} else {
    console.log("NOT ACCEPTED");
}
*/

// let userPassword = prompt('ENTER PASSWORD');

// let hasAlphabets = /[a-zA-Z]/.test(userPassword);
// let hasNumber = /[0-9]/.test(userPassword);

// if (userPassword.length < 6) {
//     console.log('Password must have 6 or more digits')
// } else if (userPassword[0] >= 0 || userPassword[0] <= 9 ) {
//         console.log('Password can not begin with a number')
// } else if (hasAlphabets && hasNumber) {
//     console.log('PASSWORLD ACCEPTED')
// } else {
//     console.log('PASSWORLD SHOULD HAVE ALPHABETS AND NUNBERS')
// }

////////////////////////////////////////////////////////
//16

let university = 'University of Karachi';

let converted = university.split('');

console.log(converted)

for (let i =0; i < converted.length; i++) {
    console.log(converted[i] );
};


//////////////////////////////////////////
//17

let word = prompt('Enter word to get the last alphabet');

console.log(`the word is ${word}`);

let lastAlphabet = word.slice(-1);

console.log(`Last alphabet is ${lastAlphabet}`)
