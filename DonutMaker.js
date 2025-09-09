let donutCount = 0

const donutCountDisplay = document.querySelector("div")

const updateDisplay = () => {
    donutCountDisplay.innerHTML = donutCount
}

const clickDonut = () => {
    donutCount += 1
    updateDisplay()
}