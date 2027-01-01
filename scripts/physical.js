//#region level and button declaration & text change code

const levelText = document.getElementById("workoutStrength")

const injuredButton = document.getElementById("injured")

const easyButton = document.getElementById("easy")

const mediumButton = document.getElementById("med")

const hardButton = document.getElementById("hard")

injuredButton.addEventListener("click", () => {
    levelText.textContent = "Rehab"
})

easyButton.addEventListener("click", () => {
    levelText.textContent = "Easy"
})

mediumButton.addEventListener("click", () => {
    levelText.textContent = "Medium"
})

hardButton.addEventListener("click", () => {
    levelText.textContent = "Hard"
})

//#endregion