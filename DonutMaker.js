let donutCounter = 0;
let numberOfAutoClickersOwned = 0;
let costToBuyAutoClicker = 100; 


function incrementDonuts() {
    donutCounter++;
    const donutCounterEle = document.querySelector("#donutCounter");
        donutCounterEle.innerHTML = Math.round(donutCounter); 
}

function purchaseAutoClicker() {
    if (donutCounter >= costToBuyAutoClicker){
        donutCounter -= costToBuyAutoClicker
            const costToBuyAutoClickerEle = document.querySelector("#autoBuyCost");
            costToBuyAutoClickerEle.innerHTML = Math.round(costToBuyAutoClicker *= 1.1); 

}
    else{ 
        alert("Not enough cookies!");
}
}

autoBuyCost.addEventListener("click", () => {
    costToBuyAutoClicker += 1;
})

document.querySelector(".restartbtn").addEventListener(`click`, function(){
    costToBuyAutoClicker = 100;
    donutCounter = 0;
    numberOfAutoClickersOwned = 0;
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









