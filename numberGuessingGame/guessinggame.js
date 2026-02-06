let myNumber = document.getElementById("myNumber").value;
let run = document.getElementById("run");
let result = document.getElementById("result");


run.onclick = function(){

    const max = 100;
    const min = 1;
    let answer = Math.floor(Math.random() * (max- min + 1)) +  min;
    let attempts = 0;

    let guess = Number(myNumber);

    if(isNaN(guess)){
        result.textContent = "Enter A Valid Number"
    }
    else if(guess < min || guess > max){
        result.textContent = "Enter A Valid Number"
    }
    else{
        attempts++
        if(guess < answer){
            result.textContent = "TOO LOW! TRY AGAIN"
        }
        else if(guess > answer){
             
        }
    }

}























// run.onclick = function () {

//     const max = 100;
//     const min = 1;
//     const answer = Math.floor(Math.random() * (max - min + 1)) + min;

//     let guess = myNumber.value;
//     let attempts = 0;
//     let running = true;

//     while (running){

//         guess = Number(guess);

//         if (isNaN(guess)){
//             result.textContent = "Enter A Valid Number";
//         }

//         else if (guess < min || guess > max){
//             result.textContent = "Enter A Valid Number";
//         }

//         else{
//             attempts++
//             if(guess < answer){
//                 result.textContent = "TOO LOW! TRY AGAIN"
//             }
//             else if(guess > answer){
//                 result.textContent = "TOO HIGH! TRY AGAIN"
//             }
//             else{
//                 result.textContent = `CORRECT! The answer is ${answer}, It took you ${attempts} attempts`;
//                 running = false;
//             }
//         }

        


//     }
// }
