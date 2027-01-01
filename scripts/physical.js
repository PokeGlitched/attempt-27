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
    "Push-ups": ["triceps", "back", "shoulder", "chest"],
    "Lower Body": ["squats", "split-squats", "lunges", "reverse-lunges", "calf-raises"],
    "Core Workout": ["wall-sit", "plank", "dead-bugs", "crunch", "sit-ups"],
    "Vertical Workout": ["laterals", "pogos", "squat-jumps", "max-effort", "split-squat-jumps"],
    "Weekly Run": "run"
}
//#endregion
//#region engine

const finalOutput = document.getElementById("exerciseList")

const currentDate = new Date()

const day = document.getElementById("day")

const month = document.getElementById("month")

const group = document.getElementById("group")

window.addEventListener("DOMContentLoaded", () => {
    day.textContent = `${currentDate.getDay()}`
    month.textContent = `${currentDate.getMonth()}`

    let today = Temporal.Now.plainDateISO().since("2027-01-01").days

    let workoutNumber = (today % 5)

    let currentWorkoutGroup = Object.keys(workoutData)[workoutNumber]

    group.textContent = `${currentWorkoutGroup}`
})

//#endregion