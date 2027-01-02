const stepInput = document.getElementById("stepInput")

const makeNewStep = document.getElementById("makeNewStep")

const allSteps = document.getElementById("steps")

let activeStep = null

makeNewStep.addEventListener("click", () => {
    let newStepText = stepInput.value.trim()

    if (!newStepText) return

    stepInput.value = ""

    let step = document.createElement("div")

    let dragButton = document.createElement("button")

    dragButton.textContent = "⠿"

    dragButton.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return

        e.preventDefault()

        activeStep = step
        
        dragButton.setPointerCapture(e.pointerId)
    })

    dragButton.addEventListener("pointerup", () => {
        activeStep = null
    })

    dragButton.addEventListener("pointercancel", () => {
        activeStep = null
    })

    dragButton.addEventListener("pointermove", (e) => {
        if (activeStep !== step) return 

        let nextStep = Array.from(allSteps.children).filter((aS) => aS !== step).find((item) => {
            const box = item.getBoundingClientRect()
            return e.clientY < box.top + box.height / 2
        })
        if (nextStep) {
            allSteps.insertBefore(step, nextStep)
        } else {
            allSteps.append(step)
        }
    })

    dragButton.addEventListener("lostpointercapture", () => {
        activeStep = null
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