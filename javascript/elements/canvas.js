// Sean St. Clair

function resize(canvas) {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
}

const canvas = document.getElementById("drawCanvas")
resize(canvas)

window.addEventListener("resize", () => { resize(canvas) })
