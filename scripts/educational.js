const stepInput = document.getElementById("stepInput")

const makeNewStep = document.getElementById("makeNewStep")

const allSteps = document.getElementById("steps")

let activeStep = null

document.addEventListener("pointerup", () => {
    activeStep.classList.remove("shaded")
    activeStep = null
})

document.addEventListener("pointercancel", () => {
    activeStep.classList.remove("shaded")
    activeStep = null
})

document.addEventListener("pointermove", (e) => {
    if (!activeStep) return

    let nextStep = Array.from(allSteps.children).filter((aS) => aS !== activeStep).find((item) => {
        const box = item.getBoundingClientRect()
        return e.clientY < box.top + box.height / 2
    })
    if (nextStep) {
        allSteps.insertBefore(activeStep, nextStep)
    } else {
        allSteps.append(activeStep)
    }
})

makeNewStep.addEventListener("click", () => {
    let newStepText = stepInput.value.trim()

    if (!newStepText) return

    stepInput.value = ""

    let step = document.createElement("div")

    step.style.width = "fit-content"
    step.style.padding = "2px"
    step.style.borderRadius = "2px"
    step.style.backgroundColor = "var(--warmer-tc)"

    let dragButton = document.createElement("button")

    dragButton.textContent = "⠿"

    dragButton.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return

        e.preventDefault()

        activeStep = step
        activeStep.classList.add("shaded")
    })

    dragButton.style.touchAction = "none"
    dragButton.type = "button"

    let stepText = document.createElement("span")

    stepText.textContent = newStepText

    let checkButton = document.createElement("button")

    checkButton.style.border = "var(--bg) 1px solid"
    checkButton.style.borderRadius = "1px"
    checkButton.style.backgroundColor = "var(--text-color)"
    checkButton.style.color = "var(--text-color)"

    checkButton.textContent = "."
    checkButton.type = "button"
    
    step.append(dragButton)
    step.append(stepText)
    step.append(checkButton)

    allSteps.append(step)
})