
// Title Menu Options
const titleMenuOptions = ["Play", "Options", "Credits"]

// Menu Interaction
let menuCursor = 0
const menuThrottle = 250
let upTimer = 0
let downTimer = 0

function renderTitleScreen(g) {
    // Black Background
    g.fillStyle = "black"
    g.fillRect(0, 0, canvas.width, canvas.height)

    // Inner White Rectangle

    // Parameters
    const verticalMarginProportion = .06

    // Calculated dimensions
    const verticalMargin = canvas.height * verticalMarginProportion
    const rectHeight = canvas.height - (2 * verticalMargin)
    const rectWidth = canvas.width - (2 * verticalMargin)

    // Draw call
    g.strokeStyle = "white"
    g.strokeRect(verticalMargin, verticalMargin, rectWidth, rectHeight)

    // Title centered horizontally
    titleImage = document.getElementById("titleImage")
    const horizontalLegroom = rectWidth - titleImage.width
    const verticalLegroom = rectHeight - titleImage.height
    const titleX = verticalMargin + 0.45 * horizontalLegroom
    const titleY = verticalMargin + 0.20 * verticalLegroom
    g.drawImage(titleImage, titleX, titleY)

    // Text settings
    let fontSize = 50
    g.font = `${fontSize}px Georgia`
    g.fillStyle = "white"

    // Draw each menu option
    let text, textX, textY, textWidth
    const textPadding = 10
    for (let i = 0; i < titleMenuOptions.length; i++) {
        text = titleMenuOptions[i]

        // Add a cursor to the selected menu option
        if (i == menuCursor % titleMenuOptions.length)
            text = `▶ ${text}`

        textWidth = g.measureText(text).width
        textX = canvas.width / 2.0 - textWidth / 2
        textY = titleY + titleImage.height + (1.50 * verticalMargin) + (i * (fontSize + textPadding))
        g.fillText(text, textX, textY)
    }

    // Display credits if hovering on credits
    if (titleMenuOptions[menuCursor] == "Credits") {
        // Credits
        const credits = "Made by Sean St. Clair before his interview 💘"

        // Font
        fontSize = 30
        g.font = `${fontSize}px Georgia`
        g.fillStyle = "grey"

        // Render credits right above bottom frame
        const creditsWidth = g.measureText(credits).width
        const creditsX = canvas.width / 2.0 - creditsWidth / 2.0
        const creditsY = canvas.height - verticalMargin - (fontSize + textPadding)
        g.fillText(credits, creditsX, creditsY)
    }
}

function render() {
    const g = canvas.getContext("2d")
    renderTitleScreen(g)
}

function updateMainMenuSelection(delta) {
    // Move menu cursor up and down
    // (Can move by more than 1 if desired)
    let desiredMovement = 0
    if (up || left)
        desiredMovement--
    if (down || right)
        desiredMovement++

    // Throttle menu interaction
    if (desiredMovement < 0) {
        if (upTimer <= 0) {
            menuCursor += desiredMovement
            upTimer = menuThrottle
        } else
            upTimer -= delta
        downTimer = 0
    } else if (desiredMovement > 0) {
        if (downTimer <= 0) {
            menuCursor += desiredMovement
            downTimer = menuThrottle
        } else
            downTimer -= delta
        upTimer = 0
    } else {
        upTimer = 0
        downTimer = 0
    }

    // Clamp cursor to valid range
    menuCursor %= titleMenuOptions.length
    if (menuCursor < 0)
        menuCursor += titleMenuOptions.length
}

function update(delta) {
    // Debug: Print FPS
    // const FPS = 1000 / delta
    // console.log(`FPS: ${FPS}`)

    // Debug: Print input keys state
    // console.log(up, down, left, right)

    updateMainMenuSelection(delta)
}

// Gameloop
let record, delta
function gameloop(timestamp) {
    requestAnimationFrame(gameloop)

    // Calculate delta time
    if (timestamp) {
        if (record)
            delta = timestamp - record
        record = timestamp
    }

    // Update + Render
    if (delta) {
        update(delta)
        render()
    }
}
gameloop()
