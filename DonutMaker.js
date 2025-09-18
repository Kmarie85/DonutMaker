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

setInterval(function() {
    donutCounter += autoDonuts
    incrementDonuts()
}, 1000);

}

const gameRestart = document.getElementById(`game`) => {
    isGameActive = true;
    currentPlayer = "X";
    gameCells = Array(9).fill("");
    gameStateDisplay.textContent = playerTurnMessage();
    cells.forEach(cell => cell.textContent = "");
};


// function updateAutoBuyCost() {
//     autoBuyCost.innerText = "Auto Buy " + autoBuyCost + "donuts!"
// }

// function incrementDonuts() {
//     donutCounter+=1;
//         const donutCounterEle = document.querySelector("#donutCounter");
//         donutCounterEle.innerHTML= donutCounter;
//             donutCounter.innerText = Math.round(donutCounter); 
//     updateDonutCounter()
// }

// function incrementAutoDonuts() {
//     if (donutCounter >= autoBuyCost){
//         donutCounter -= autoBuyCost
//         autoBuyCost *= .1;
//             // const autoBuyCostEle = document.querySelector("#autoBuyCost");
//             // autoBuyCostEle.innerHTML= autoBuyCost;
//         autoBuyCost.innerText = Math.round(autoBuyCost *= 1.1); 
//         autoBuyCost++;
//         updateDonutCounter()

// }
// else{ 
//     alert("Not enough cookies!");
// }



// setInterval(function() {
//     donutCounter += autoDonuts
//     updateDonutCounter()
// },1000);

// }
