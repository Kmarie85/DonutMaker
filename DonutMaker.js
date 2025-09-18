let donutCounter = 0;
let autoDonuts = 0;

let autoBuyCost = 0;
let autoDonutCost = 100;

function incrementDonuts() {
    donutCounter++;
    const donutCounterEle = document.querySelector("#donutCounter");
    donutCounterEle.innerHTML= donutCounter;
}

function incrementAutoDonuts() {
    autoDonuts++;
    const autoDonutCostEle = document.querySelector("#autoBuyCost");
    autoDonutCostEle.innerHTML= Math.round(autoDonutCost*1.1); 
};

donutCounter.addEventListener(`click`, function() {
    donutCounter +=1; 
    displayDonutCounterAmt()
});

autoDonutCost.addEventListener(`click`,function(){
    if (autoBuyCost >= autoDonutCost){
    autoBuyCost >= autoDonutCost
    autoBuyCost -= autoDonutCost
    autoDonutCost*=1.1
        displayAutoBuyCost();
}
else{ 
    alert("Not enough cookies!");
}
});

setInterval(activateAutoClickers,1000);
