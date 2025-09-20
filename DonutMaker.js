let donutCounter = 0;
let numberOfAutoClickersOwned = 0;
let costToBuyAutoClicker = 100; 
let autoClickersPurchased = 0;

function incrementDonuts() {
    donutCounter++;
    const donutCounterEle = document.querySelector("#donutCounter");
        donutCounterEle.innerText = Math.round(donutCounter); 
}

function purchaseAutoClicker() {
    if (donutCounter >= costToBuyAutoClicker) {
        donutCounter -= costToBuyAutoClicker;
        numberOfAutoClickersOwned++;
            const costToBuyAutoClickerEle = document.querySelector("#autoBuyCost");
            costToBuyAutoClickerEle.innerText = Math.round(costToBuyAutoClicker *= 1.1); 
            const autoClickersPurchasedEle = document.querySelector("#autoClickersPurchased");
            autoClickersPurchasedEle.innerText = numberOfAutoClickersOwned;

        }
    }

document.querySelector(".restartbtn").addEventListener(`click`, function(){
    donutCounter = 0;
    costToBuyAutoClicker = 100;
    numberOfAutoClickersOwned = 0;
    autoClickersPurchased = 0;

    document.querySelector("#donutCounter").innerText = Math.round(donutCounter)
    document.querySelector("#autoClickersPurchased").innerText = numberOfAutoClickersOwned
    document.querySelector("#autoBuyCost").innerText = Math.round(costToBuyAutoClicker)
});

setInterval(function() {
    donutCounter += numberOfAutoClickersOwned
    const donutCounterEle = document.querySelector("#donutCounter");
    donutCounterEle.innerText= Math.round(donutCounter);
}, 1000);

