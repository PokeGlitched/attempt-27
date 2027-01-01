//#region level and button declaration & text change code

const levelText = document.getElementById("workoutStrength")

const injuredButton = document.getElementById("injury")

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
//#region workoutData
const workoutData = {
    pushups: ["triceps", "back", "shoulder", "chest"],
    lower: ["squats", "split-squats", "lunges", "reverse-lunges", "calf-raises"],
    core: ["wall-sit", "plank", "dead-bugs", "crunch", "sit-ups"],
    jump: ["laterals", "pogos", "squat-jumps", "max-effort", "split-squat-jumps"],
    run: "run"
}
//#endregion
//#region engine

const finalOutput = document.getElementById("exerciseList")

const currentDate = new Date()

const day = document.getElementById("day")

const month = document.getElementById("month")

window.addEventListener("DOMContentLoaded", () => {
    day.textContent = `${currentDate.getDay()}`
    month.textContent = `${currentDate.getMonth()}`
})

//#endregion