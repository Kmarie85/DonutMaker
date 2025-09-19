let donutCounter = 0;
let numberOfAutoClickersOwned = 0;
let costToBuyAutoClicker = 100; 


function incrementDonuts() {
    donutCounter++;
    const donutCounterEle = document.querySelector("#donutCounter");
        donutCounterEle.innerHTML = Math.round(donutCounter); 
}

function purchaseAutoClicker() {
    if (donutCounter >= costToBuyAutoClicker) {
        donutCounter -= costToBuyAutoClicker;
        numberOfAutoClickersOwned++;
            const costToBuyAutoClickerEle = document.querySelector("#autoBuyCost");
            costToBuyAutoClickerEle.innerHTML = Math.round(costToBuyAutoClicker *= 1.1); 
            const autoClickersPurchasedEle = document.querySelector("#autoClickersPurchased");
                autoClickersPurchasedEle.innerHTML = numberOfAutoClickersOwned;

        }
    }

document.querySelector("#autoClickerButton").addEventListener('click', purchaseAutoClicker);

document.querySelector("#autoClickersPurchased").addEventListener('click', purchaseAutoClicker);

document.querySelector(".restartbtn").addEventListener(`click`, function(){
    donutCounter = 0;
    costToBuyAutoClicker = 100;
    numberOfAutoClickersOwned = 0;
    autoClickersPurchased = 0;

    document.querySelector("#donutCounter").innerHTML = Math.round(donutCounter)
    document.querySelector("#autoClickersPurchased").innerHTML = numberOfAutoClickersOwned
    document.querySelector("#autoBuyCost").innerHTML = Math.round(costToBuyAutoClicker)
});

setInterval(function() {
    donutCounter += numberOfAutoClickersOwned
    const donutCounterEle = document.querySelector("#donutCounter");
    donutCounterEle.innerHTML= Math.round(donutCounter);
}, 1000);

































// document.querySelector("autoClickersPurchased").addEventListener("click", function () {
//     costToBuyAutoClicker = costToBuyAutoClicker + 1;

// } )
            // update how many clickers are owned
            // update donutcounter html element to new donutcounter js variable 









