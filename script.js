const firstName = "Jerry";
const job = "teacher";
const birthYear = 2005;
const year = 2025;

/* single or double qote method */
const aboutJerry = "I'm " + firstName + ', a ' + (year - birthYear) + ' years old ' + job + '!';
console.log(aboutJerry);


/* Template string method > best pratice*/
const jerrynew = `I'm ${firstName}, a ${year - birthYear} years old ${job}!`
console.log(jerrynew);
