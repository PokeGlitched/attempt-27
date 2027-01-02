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

function createWorkout() {
    if (group.textContent !== "run") {
        let currentWorkoutGroup = group.textContent

        let potentialExercises = workoutData[currentWorkoutGroup]

        let currentDifficulty = levelText.textContent

        let exercisesAmount = 0

        if (currentDifficulty === "Rehab") {
            exercisesAmount = 1
        } else if (currentDifficulty === "Easy") {
            exercisesAmount = 2
        } else if (currentDifficulty === "Medium") {
            exercisesAmount = 3
        } else if (currentDifficulty === "Hard") {
            exercisesAmount = 4
        }

        for (let i = 0; i < exercisesAmount + 1; i++) {
            
        }
        }
    
}


window.addEventListener("DOMContentLoaded", () => {
    day.textContent = `${currentDate.getDay()}`
    month.textContent = `${currentDate.getMonth()}`

    let today = Temporal.Now.plainDateISO().since("2027-01-01").days

    let workoutNumber = (today % 5)

    let currentWorkoutGroup = Object.keys(workoutData)[workoutNumber]

    group.textContent = `${currentWorkoutGroup}`
})

//#endregion