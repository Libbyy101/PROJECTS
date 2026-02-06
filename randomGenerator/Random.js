const myBtn = document.getElementById("myBtn");
let label1 = document.getElementById("label1");
let label2 = document.getElementById("label2");
let label3 = document.getElementById("label3");

myBtn.onclick = function () {
    label1.textContent = Math.trunc(Math.random() * 6) + 1;
    label2.textContent = Math.trunc(Math.random() * 6) + 1;
    label3.textContent = Math.trunc(Math.random() * 6) + 1;
}

/*   ORRRR

const myBtn = document.getElementById("myBtn");
let label1 = document.getElemetById("label1");
let label2 = document.getElemetById("label2");
let label3 = document.getElemetById("label3");

const max = 6;
const min = 1;
let randomNum1;
let randomNum2;
let randomNum3;

myBtn.onclick = function(){
    randomNum1 = Math.floor(Math.random() * max) + min;
    randomNum2 = Math.floor(Math.random() * max) + min;
    randomNum3 = Math.floor(Math.random() * max) + min;

    label1.textContent = randomNum1;
    label2.textContent = randomNum2;
    label3.textContent = randomNum3;
}

*/