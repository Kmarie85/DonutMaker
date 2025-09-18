let donutCounter = 0;
let autoDonuts = 1;
let autoBuyCost = 100;

function updateDonutCounter() {
    donutCounter.innerText = "You have " + donutCounter + "donuts!"
}

function updateAutoBuyCost() {
    autoBuyCost.innerText = "Auto Buy " + autoBuyCost + "donuts!"
}

function incrementDonuts() {
    donutCounter++;
    const donutCounterEle = document.querySelector("#donutCounter");
    donutCounterEle.innerHTML= donutCounter;
        donutCounter.innerText = Math.round(donutCounter); 
    updateDonutCounter()
}

function incrementAutoDonuts() {
    if (donutCounter >= autoBuyCost){
        donutCounter -= autoBuyCost
            const autoBuyCostEle = document.querySelector("#autoBuyCost");
            autoBuyCostEle.innerHTML = Math.round(autoBuyCost *= 1.1); 
        updateAutoBuyCost()

        incrementDonuts()
}
else{ 
    alert("Not enough cookies!");
}

document.querySelector('.game-restart').addEventListener(`click`, function(){
    autoBuyCost = 0;
    donutCounter = 0;
    
});

setInterval(function() {
    donutCounter += autoDonuts
    incrementDonuts()
}, 1000);







}




// document.getElementById("game-restart").onclick = function(){

