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
    "Pushups": {
        "Shoulder Pushups": {
            "sets": 2,
            "reps": 8
        },
        "Chest Pushups": {
            "sets": 3,
            "reps": 10
        },
        "Back Pushups": {
            "sets": 2,
            "reps": 10
        },
        "Tricep Pushups": {
            "sets": 2,
            "reps": 6
        }
    },
    "Lower Body": {
        "Squats": {
            "sets": 3,
            "reps": 16
        },
        "Bulgarian Split Squats": {
            "sets": 3,
            "reps": 8
        },
        "Reverse Lunges": {
            "sets": 2,
            "reps": 10
        },
        "Lunges": {
            "sets": 2,
            "reps": 10
        },
        "Calf Raises": {
            "sets": 3,
            "reps": 16
        }
    },
    "Core Workout": {
        "Dead Bugs": {
            "sets": 3,
            "reps": 8
        },
        "Plank": {
            "sets": 3,
            "reps": 60
        },
        "Wall Sit": {
            "sets": 3,
            "reps": 60
        },
        "Crunches": {
            "sets": 2,
            "reps": 16
        },
        "Sit Ups": {
            "sets": 2,
            "reps": 12
        }
    },
    "Vertical Workout": {
        "Max Effort Jumps": {
            "sets": 4,
            "reps": 3
        },
        "Pogos": {
            "sets": 3,
            "reps": 15
        },
        "Squat Jumps": {
            "sets": 3,
            "reps": 6
        },
        "Split Squat Jumps": {
            "sets": 2,
            "reps": 4
        },
        "Skater Jumps": {
            "sets": 3,
            "reps": 6
        }
    },
    "Weekly Run": "run"
};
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

        let potentialExercises = Object.entries(workoutData[currentWorkoutGroup])

        for (let i = potentialExercises.length - 1; i >= 1; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [potentialExercises[i], potentialExercises[j]] = [potentialExercises[j], potentialExercises[i]];
        }

        let correctDifficulty = levelText.textContent

        let exercisesAmount = 0

        if (correctDifficulty === "Rehab" || correctDifficulty === "Easy") {
            exercisesAmount = 2
        } else if (correctDifficulty === "Medium" || correctDifficulty === "Hard") {
            exercisesAmount = 4
        }

        let todayExercises = sampleSize(potentialExercises, exercisesAmount) // [i] is first element

        finalOutput.textContent = ""
        finalOutput.style.whiteSpace = "pre-line"
        
        let repMult

        if (correctDifficulty === "Hard") {
            repMult = 1.5
        } else repMult = 1
        
        const todayEntries = Array.isArray(todayExercises)
            ? todayExercises
            : Object.entries(todayExercises)

        for (let i = 0; i < Math.min(exercisesAmount, todayEntries.length); i++) {
            const [exercise, { sets, reps }] = todayEntries[i]

            if (((sets * repMult) % 1) !== 0) {
                finalOutput.textContent += `${exercise} - ${sets} x ${reps * repMult} \n`
            } else {
                finalOutput.textContent += `${exercise} - ${sets * repMult} x ${reps} \n`
            }
        }
    } else {

        let correctDifficulty = levelText.textContent

        let mileage = (Math.round(Math.random() * 3)) + 2
        
        if (correctDifficulty === "Rehab") {
            mileage = (Math.round(Math.random())) + 1
        } else if (correctDifficulty === "Easy") {
            mileage -= 1
        } else if (correctDifficulty === "Medium") {
            mileage += 0
        } else if (correctDifficulty === "Hard") {
            mileage += 2
        }

        finalOutput.textContent = ""
        finalOutput.style.whiteSpace = "pre-line"

        finalOutput.textContent += `${mileage} mile long run today! \n`
        
        finalOutput.textContent += `OR \n`
        
        let time = (Math.round(Math.random() * 4)) + 2
        if (correctDifficulty === "Rehab") {
            time = (Math.round(Math.random())) + 1
        } else if (correctDifficulty === "Easy") {
            time -= 1
        } else if (correctDifficulty === "Medium") {
            time += 0
        } else if (correctDifficulty === "Hard") {
            time += 2
        }
        finalOutput.textContent += `${time * 10} minute long run today`
    }
}


window.addEventListener("DOMContentLoaded", () => {
    day.textContent = `${currentDate.getDate()}`
    month.textContent = `${currentDate.toLocaleString("en-US", {month: "short"}).toUpperCase()}`

    let today = Temporal.Now.plainDateISO().since("2027-01-01").days

    let workoutNumber = (today % 5) + 3

    let currentWorkoutGroup = Object.keys(workoutData)[workoutNumber]

    group.textContent = `${currentWorkoutGroup}`

    createWorkout()
})
//#endregion
//#region streak
const streakNumber = document.getElementById("streakNumber")

function checkStreak() {
    let streakChange = JSON.parse("streakChange")
    let dateOfCheck = JSON.parse("dateOfCheck")
    if (streakChange !== undefined || dateOfCheck !== undefined) {
        if (streakChange === false || dateOfCheck !== new Date) {
            streakNumber.textContent = 0
            let currentStreakNumber = 0
            dateOfCheck = new Date
            localStorage.setItem("currentStreakNumber", JSON.stringify(currentStreakNumber))
            localStorage.setItem("dateOfCheck", JSON.stringify(dateOfCheck))
        } else {
            let currentStreakNumber = JSON.parse(localStorage.getItem("currentStreakNumber"))
            streakNumber.textContent = `${currentStreakNumber}`
            streakChange = false
            dateOfCheck = new Date
        }
    } else {
        streakChange = false
        localStorage.setItem("streakChange", JSON.stringify(streakChange))
        dateOfCheck = new Date
        localStorage.setItem("dateOfCheck", JSON.stringify(dateOfCheck))
        checkStreak()
    }
}

function updateStreak() {
    let streakChange = (JSON.parse("streakChange"))
    if (streakChange !== undefined || streakChange !== null) {
        if (streakChange === false) {
            streakNumber.textContent = 0
            let currentStreakNumber = 0
            localStorage.setItem("currentStreakNumber", JSON.stringify(currentStreakNumber))
        } else {
            let currentStreakNumber = JSON.parse(localStorage.getItem("currentStreakNumber"))
            streakNumber.textContent = `${currentStreakNumber}`
        } 
    } else {
        streakChange = false
        localStorage.setItem("streakChange", JSON.stringify(streakChange))
        checkStreak()
    }
}

const dailyDone = document.getElementById("dailyDone")

const dailyDoneText = document.getElementById("dailyDoneText")

dailyDone.addEventListener("click", () => {
    if (dailyDoneText.classList.contains("strikethrough")) {
        dailyDone.classList.remove("strikethrough")
        dailyDoneText.classList.remove("strikethrough")

        let currentStreakNumber = JSON.parse(localStorage.getItem("currentStreakNumber"))

        currentStreakNumber -= 1

        if (currentStreakNumber < 0) currentStreakNumber = 0

        streakNumber.textContent = `${currentStreakNumber}`

        localStorage.setItem(JSON.stringify(currentStreakNumber))

    } else {
        dailyDone.classList.add("strikethrough")
        dailyDoneText.classList.add("strikethrough")

        let currentStreakNumber = JSON.parse(localStorage.getItem("currentStreakNumber"))

        currentStreakNumber += 1

        streakNumber.textContent = `${currentStreakNumber}`

        localStorage.setItem(JSON.stringify(currentStreakNumber))
    }
})


const correctDifficulty = document.getElementById("correctDifficulty")

const correctDifficultyText = document.getElementById("correctDifficultyText")

correctDifficulty.addEventListener("click", () => {
    if (correctDifficultyText.classList.contains("strikethrough")) {
        correctDifficulty.classList.remove("strikethrough")
        correctDifficultyText.classList.remove("strikethrough")
    } else {
        correctDifficulty.classList.add("strikethrough")
        correctDifficultyText.classList.add("strikethrough")
    }
})
//#endregion