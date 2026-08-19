
let up, down, left, right, select

window.addEventListener("keydown", (e) => {
    if (e.code == "KeyW" || e.code == "ArrowUp")
        up = true
    else if (e.code == "KeyS" || e.code == "ArrowDown")
        down = true
    else if (e.code == "KeyA" || e.code == "ArrowLeft")
        left = true
    else if (e.code == "KeyD" || e.code == "ArrowRight")
        right = true
    else if (e.code == "Space" || e.code == "Enter")
        select = true
})

window.addEventListener("keyup", (e) => {
    if (e.code == "KeyW" || e.code == "ArrowUp")
        up = false
    else if (e.code == "KeyS" || e.code == "ArrowDown")
        down = false
    else if (e.code == "KeyA" || e.code == "ArrowLeft")
        left = false
    else if (e.code == "KeyD" || e.code == "ArrowRight")
        right = false
    else if (e.code == "Space" || e.code == "Enter")
        select = false
})
