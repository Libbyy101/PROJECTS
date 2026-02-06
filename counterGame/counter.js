increaseBtn = document.getElementById("increaseBtn");
resetBtn = document.getElementById("resetBtn");
decreaseBtn = document.getElementById("decreaseBtn");
countLabel = document.getElementById("countLabel");

let count = 0;

increaseBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}

resetBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count;
}

decreaseBtn.onclick = function(){
    count--;
    countLabel.textContent = count;
}