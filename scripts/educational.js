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
    step.style.margin = "2px"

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
    stepText.style.color = "var(--bg)"
    stepText.style.fontFamily = "var(--regular)"
    stepText.style.backgroundColor = "var(--warmer-tc)"

    let checkButton = document.createElement("button")

    checkButton.style.border = "var(--bg) 1px solid"
    checkButton.style.borderRadius = "1px"
    checkButton.style.backgroundColor = "var(--text-color)"
    checkButton.style.color = "var(--text-color)"

    checkButton.textContent = "."
    checkButton.type = "button"

    let outOfMyWayINeedMySpace = document.createElement("span")
    outOfMyWayINeedMySpace.textContent = "  "
    outOfMyWayINeedMySpace.style.color = "var(--warmer-tc)"
    outOfMyWayINeedMySpace.style.backgroundColor = "var(--warmer-tc)"

    let outOfMyWayINeedMySpace2 = document.createElement("span")
    outOfMyWayINeedMySpace2.textContent = "  "
    outOfMyWayINeedMySpace2.style.color = "var(--warmer-tc)"
    outOfMyWayINeedMySpace2.style.backgroundColor = "var(--warmer-tc)"

    step.append(dragButton)
    step.append(outOfMyWayINeedMySpace2)
    step.append(stepText)
    step.append(outOfMyWayINeedMySpace)
    step.append(checkButton)

    allSteps.append(step)
})