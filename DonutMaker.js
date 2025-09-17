let donutCounter = 0;
let autoCounter = 0;

function incrementDonuts() {
    donutCounter++;
    const donutCountEle = document.querySelector("#donutCounter");
    donutCountEle.innerText= donutCounter;
}

function incrementAutoDonuts() {
    autoCounter++;
    const autoCounterEle = document.querySelector("#autoBuyCount");
    autoCounterEle.innerText= autoCounter;
}

const updateUI = () => {
    donuts.innerHTML = `donutCount: ${donutCounter}`
}

donutCounter.addEventListener("click", () => {
    makeDonuts +=1; 
});

autoMakeDonuts.addEventListener("click", () => {
    if (donutCounter >= 100) {
        donutCounter -= 100;
        autoBuyCount += 1;
    }
});

    window.setInterval(() => {
    donutCounter += auto;
}, 100);

    window.setInterval(() => {
    updateUI();
}, 20);

