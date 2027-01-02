import { sampleSize } from 'es-toolkit/array'
//#region level and button declaration & text change code

const levelText = document.getElementById("workoutStrength")

const injuredButton = document.getElementById("injury")

const easyButton = document.getElementById("easy")

const mediumButton = document.getElementById("med")

const hardButton = document.getElementById("hard")

injuredButton.addEventListener("click", () => {
    levelText.textContent = "Rehab"
    createWorkout()
})

easyButton.addEventListener("click", () => {
    levelText.textContent = "Easy"
    createWorkout()
})

mediumButton.addEventListener("click", () => {
    levelText.textContent = "Medium"
    createWorkout()
})

hardButton.addEventListener("click", () => {
    levelText.textContent = "Hard"
    createWorkout()
})

//#endregion
//#region workoutData
const workoutData = {
    "Pushups": ["Tricep Pushups", "Back Pushups", "Shoulder Pushups", "Chest Pushups"],
    "Lower Body": ["Squats", "Bulgarian Split Squats", "Lunges", "Reverse Lunges", "Calf Raises"],
    "Core Workout": ["Wall Sit", "Plank", "Dead Bugs", "Crunches", "Sit Ups"],
    "Vertical Workout": ["Skater Jumps", "Pogos", "Squat Jumps", "Max Effort Jumps", "Split Squat Jumps"],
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
    if (group.textContent !== "Weekly Run") {
        let currentWorkoutGroup = group.textContent

        let potentialExercises = workoutData[currentWorkoutGroup]

        for (let i = potentialExercises.length - 1; i >= 1; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [potentialExercises[i], potentialExercises[j]] = [potentialExercises[j], potentialExercises[i]];
        }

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

        let todayExercises = sampleSize(potentialExercises, exercisesAmount)

        finalOutput.textContent = ""
        finalOutput.style.whiteSpace = "pre-line"
        for (let i = 0; i < exercisesAmount; i++) {
            finalOutput.textContent += `${todayExercises[i]} \n`
        }     
    } else {
        let mileOrTime = Math.random()
        if (mileOrTime > 0.5) {
            let mileage = (Math.round(Math.random() * 4)) + 3
            finalOutput.textContent = `${mileage} mile long run today!`
        } else {
            let time = (Math.round(Math.random() * 40)) + 20
            finalOutput.textContent = `${time} minute long run today`
        }
    }
}


window.addEventListener("DOMContentLoaded", () => {
    day.textContent = `${currentDate.getDate()}`
    month.textContent = `${currentDate.toLocaleString("en-US", {month: "short"})}`

    let today = Temporal.Now.plainDateISO().since("2027-01-01").days

    let workoutNumber = (today % 5)

    let currentWorkoutGroup = Object.keys(workoutData)[workoutNumber]

    group.textContent = `${currentWorkoutGroup}`

    createWorkout()
})
//#endregion