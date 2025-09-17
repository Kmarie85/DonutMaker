let donutCounter = 0;
let autoCounter = 0;
let parsedDonut = parsedFloat(donuts.innerHTML);

const updateUI = () => {
    donuts.innerHTML = `donutCount: ${donutCount}`
}

donutCount.addEventListener("click", () => {
    donutCount +=1; 
});

autoDonuts.addEventListener("click", () => {
    if (parsedDonut >= 100) {
        parsedDonuts -= 100;
        auto += 1;
    }
});

function incrementDonuts() {
    donutCounter++;
        const donutCountEle = document.querySelector("#donutCount");
    donutCountEle.innerText= donutCounter;
}

function incrementAutoDonuts() {
    autoCounter++;
        const autoCounterEle = document.querySelector("#autoBuy");
    autoCounterEle.innerText= autoCounter;
}

function incrementAutoDonuts() {
    int (price = 100);
    price = Math.floor(price * 1.1);
}

setInterval(donutCounter, 1000); 


// => {
//     donutCounter += auto;
// }, 1000);

//     setInterval(() => {
//     updateUI();
// }, 20);





// Game Loop






















// every setInterval, i'll increase the donut counter by however many auto-clickers I have
// you're just going to reset all those values, and then update the HTML to those reset values, and…



// need auto-clicker cost - from 100-110-121--> adds 10%

// price = Math.floor(price * 1.1); This will go in the auto clicker purchasing function

// we want to take those decimals an get rounded down. We don't want, you know, fractions of a donut.
// for donutClicker. So we do this math.floor…

// and math.floor will drop it to the nearest…
// whole number.

// Yeah, I mean, it's…
// 1, 2…
// This is the function to increment the donuts.
// Um…
// You'll have a function to buy an autoclicker,
// You'll have that set interval, which just…
// increments, if you have any auto-clickers.
