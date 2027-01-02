const stepInput = document.getElementById("stepInput")

const makeNewStep = document.getElementById("makeNewStep")

const allSteps = document.getElementById("steps")

makeNewStep.addEventListener("click", () => {
    let newStepText = stepInput.value.trim()

    if (!newStepText) return

    stepInput.value = ""

    let step = document.createElement("div")

    let dragButton = document.createElement("button")

    dragButton.addEventListener("click", () => {
        // move up or down
        // resave everything to ls
    })

    let stepText = document.createElement("span")

    stepText.textContent = newStepText

    let checkButton = document.createElement("button")

    checkButton.style.border = "var(--bg) 1px solid"
    checkButton.style.borderRadius = "1px"
    checkButton.style.backgroundColor = "var(--text-color)"
    checkButton.style.color = "var(--text-color)"

    checkButton.textContent = "."
    
    step.append(dragButton)
    step.append(stepText)
    step.append(checkButton)

    allSteps.append(step)
})