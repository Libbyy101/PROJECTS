// console.log("Hello");
console.log('Heyyoo');
console.log(`Bonjour updated`);
console.log("Salut!");
// window.alert(`This is an alert`);
// window.alert(`I like Pizza!`);

// This is a comment 

/*
    This
    is
    a 
    multilne
    comment
*/


/*document.getElementById("myH1").textContent = "Hello";
document.getElementById("myP").textContent = "I like Pizza!";  */

/*
let fullName = "Liberty Precious"
let age = 20;
let isStudent = true;

document.getElementById("p1").textContent = `Your full name is ${fullName}`;
document.getElementById("p2").textContent = `You are ${age} years old`;
document.getElementById("p3").textContent = `Enrolled: ${isStudent}`;
*/

/*var username = prompt("What's your username? ");
console.log(username);
*/

document.getElementById("submit").onclick = function () {
    username = document.getElementById("myText").value;
    console.log(username);
    document.getElementById("myH1").textContent = `Hello ${username}, Welcome to JavaScript`;
    radius = document.getElementById("mynumber").value;
    circumference = 2 * PI * radius;
    console.log(radius);
    document.getElementById("myH3").textContent = `The cicumference of the circle with ${radius} is ${circumference}`;


}

const PI = 3.14159;
let radius;
let circumference

x = 3;
y = 2;
z = 1;

// let max = Math.max(x, y, z);
// let min = Math.min(x, y, z);
// console.log(max);
// console.log(min);


//Random number generator

// let randomNum = Math.floor(Math.random() * 99) + 1;



let min = 20;
let max = 200;

let randomNum = Math.trunc(Math.random() * (max - min + 1)) + min;

// (max - min + 1) means number of possible integers in the range
// + min shifts it to start at your min

console.log(randomNum);

//IF-ELSE

let age = 25;
let hasLicense = false;

if (age >= 16) {
    console.log("You are old enough to drive");

    if (hasLicense) {   //if only runs if the condition is TRUE
        console.log("You have your license");
    }
    else {
        console.log("You do not have your license");
    }
}

else {
    console.log("You are not old enough to drive");
}

//IF-ELSE AGE CHECKER

myAge = document.getElementById("myAge");
submit2 = document.getElementById("submit2");
resultElement = document.getElementById("resultElement");
let age2;

submit2.onclick = function () {
    age2 = myAge.value
    age2 = Number(age2);
    if (age2 > 100) {
        resultElement.textContent = "You are too old to enter this site";
    }
    else if (age2 >= 18) {
        resultElement.textContent = "You are old enough to enter this site";
    }
    else if (age2 == 0) {
        resultElement.textContent = "You were just born, you cannot access this site";
    }
    else if (age2 < 0) {
        resultElement.textContent = "ERROR! Input cannot be negative";
    }
    else {
        resultElement.textContent = "You must be 18+ to access this site";
    }
}

//SUBSCRIPTION AND PAYMENT

const myCheckBox = document.getElementById("myCheckBox");
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const payPalBtn = document.getElementById("payPalBtn");
const subsResult = document.getElementById("subsResult");
const paymentResult = document.getElementById("paymentResult");
const submit3 = document.getElementById("submit3");

submit3.onclick = function () {
    if (myCheckBox.checked) {
        subsResult.textContent = "You are subscribed to this service";
    }
    else {
        subsResult.textContent = "You are NOT  Subscribed to this service"
    }

    if (visaBtn.checked) {
        paymentResult.textContent = "You are paying with Visa";
    }
    else if (masterCardBtn.checked) {
        paymentResult.textContent = "You are paying with MasterCard";
    }
    else if (payPalBtn.checked) {
        paymentResult.textContent = "You are paying with PayPal";
    }
    else {
        paymentResult.textContent = "Please select a payment type";
    }
}

//TERNARY OPERATORS

let age3 = 21;
let message = age3 >= 18 ? "You're an adult" : "You're a minor";
console.log(message);

let purchaseAmount = 125;
let discount = purchaseAmount >= 100 ? 10 : 0;
console.log(`Your total is ${purchaseAmount - purchaseAmount * (discount / 100)}`);

//SWITCH-CASE

let day = document.getElementById("day");
let dayName = document.getElementById("dayName");
let submit4 = document.getElementById("submit4");

// dayValue = Number(dayValue); --WRONG! INPUT VALUE BEFORE BUTTON IS CLICKED

submit4.onclick = function () {
    let dayValue = day.value;
    dayValue = Number(dayValue);
    switch (dayValue) {
        case 1:
            dayName.textContent = "It is Monday";
            break;
        case 2:
            dayName.textContent = "It is Tuesday";
            break;
        case 3:
            dayName.textContent = "It is Wednesday";
            break;
        case 4:
            dayName.textContent = "It is Thursday";
            break;
        case 5:
            dayName.textContent = "It is Friday";
            break;
        case 6:
            dayName.textContent = "It is Saturday";
            break;
        case 7:
            dayName.textContent = "It is Sunday";
            break;
        default:
            dayName.textContent = dayValue + " is not a day";

    }
}

// ANOTHER EXAMPLE OF SWITCH CASE

let testScore = document.getElementById("testScore");
let letterGrade = document.getElementById("letterGrade");
let submit5 = document.getElementById("submit5");

submit5.onclick = function () {
    let score = testScore.value;
    score = Number(score);

    switch (true) { // ALLOWS YOU TO MAKE CONDITIONAL CASES
    
        case score >= 90:
            letterGrade.textContent = "You got an A+";
            break;
        case score >= 80:
            letterGrade.textContent = "You got an A";
            break;
        case score >= 60:
            letterGrade.textContent = "You got a B";
            break;
        case score >= 50:
            letterGrade.textContent = "You got a C";
            break;
        case score >= 40:
            letterGrade.textContent = "You got a D";
            break;
        
        default:
            letterGrade.textContent = "You got an F";
    }

}

//STRING METHODS

let username2 = "Libby ";
let phoneNumber = "123-456-7890";

document.write(username2.charAt(0) + "<br>");
document.write(username2.charCodeAt(0) + "<br>");
document.write(username2.indexOf("L") + "<br>");
document.write(username2.lastIndexOf("b") + "<br>");
document.write(username2.trim() + "<br>");
document.write(username2.length + "<br>");
document.write(username2.toUpperCase() + "<br>");
document.write(username2.toLowerCase() + "<br>");
document.write(username2.startsWith(" ") + "<br>"); //RETURNS BOOLEAN
document.write(username2.endsWith(" ") + "<br>"); //RETURNS BOOLEAN
document.write(username2.repeat(3) + "<br>");
document.write(username2.slice(0, 3) + "<br>");// creating substring as a portion from another string
document.write(username2.slice(1) + "<br>");
document.write(username2.includes(" ") + "<br>"); //RETURNS BOOLEAN
document.write(phoneNumber.replaceAll("-", "/") + "<br>");

let fullName = "Liberty Precious";

let firstName = fullName.slice(0, fullName.indexOf(" "));
let lastName = fullName.slice(fullName.indexOf(" ") + 1);

document.write(firstName + "<br>");
document.write(lastName + "<br>");

//ANOTHER EXAMPLE

let email = "libertyprecious123@gmail.com";
let username3 = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);
document.write(username3 + "<br>");
document.write(extension + "<br>"); 


/* Method Chaining - calling one method after another in one continuous line of code 
*/

//NO METHOD CHAINING

/* let username4 = prompt("Enter your username: ");
username4 = username4.trim();
let letter = username4.charAt(0);
letter = letter.toUpperCase();
let extraChars = username4.slice(1);
extraChars = extraChars.toLowerCase();
username4 = letter + extraChars;


document.write(username4 + "<br>");
//METHOD CHAINING

 username4 = username4.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();
 _____________________________________________________________________________
 */

/* LOGICAL OPERATORS - used to combine or manipulate boolean values
&& - AND
|| - OR
! - NOT
*/

// Examples

const temp = 200;

if (temp > 0 && temp <= 30){
    console.log("The weather is good");
}
else{
    console.log("The weather is bad");
}


//Another Example 
const temp2 = 35;

if (temp2 <= 0 || temp2 >= 40){
    console.log("The weather is Bad")
}
else{
    console.log("The weather is Good")
}

//WHILE LOOP

let username5 = "";

while(username5 === "" || username5 === null){
    username5 = prompt(`Enter your name: `);
}

console.log(`Hello ${username5}`);

//PASSWORD CREDENTIALS USING WHILE LOOP



let username6 = document.getElementById("username6");
let password = document.getElementById("password");
let submit6 = document.getElementById("submit6");
let para1 = document.getElementById("para1");

let attempts = 0;
let loggedIn = false;

submit6.onclick = function() {
    if (loggedIn) {
        para1.textContent = "You are already logged in ✅";
        return;
    }

    let usernameValue = username6.value.trim();
    let passwordValue = password.value.trim();

    if (usernameValue === "" && passwordValue === "") {
        para1.textContent = "Enter your username and password";
        attempts++;
    } 
    else if (usernameValue !== "myUsername") {
        para1.textContent = "Incorrect Username!";
        attempts++;
    } 
    else if (passwordValue === "") {
        para1.textContent = "Enter password!";
        attempts++;
    } 
    else if (passwordValue !== "Virus101") {
        para1.textContent = "Incorrect Password!";
        attempts++;
    } 
    else {
        para1.textContent = "You are Logged In ✅";
        loggedIn = true;
    }

    if (attempts >= 3 && !loggedIn) {
        para1.textContent = "Too many attempts! Access blocked 🚫";
        submit6.disabled = true;
    } else if (!loggedIn) {
        para1.textContent += ` (${3 - attempts} attempts left)`;
    }
};

/*
let loggedIn = false;
let username;
let password;

while(!loggedIn){

    username = prompt("Enter your username: ")
    password = prompt("Enter your password: ")


    if(username === "myUsername" && password ==="myPassword"){
        loggedIn = true;
        console.log("You are logged in");
    }
    else{
        console.log("Invalid credentials")
    }
}
*/

// FOR LOOP

for(let i = 0; i <= 10; i++){
    console.log(i + "Hello")
}

for(let i = 2; i <= 10; i+=2){
    console.log(i)
}
for(let i = 10; i > 0; i--){
    console.log(i)
}
console.log("HAPPY NEW YEAR!");

//BREAK AND CONTINUE

for(let i = 1; i <= 20; i++){

    if(i == 13){
        continue; //It skips iteration in a loop
    }
    else{
        console.log(i);
    }
}

for(let i = 1; i <= 20; i++){

    if(i == 13){
        break; //Exits the forr loop entirely atp
    }
    else{
        console.log(i);
    }
}