const demo = document.querySelector(".voice-demo")
const examples = ["поставь таймер", "сделай потише", "открой заметки", "запусти браузер"]
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
let example = 0
demo.addEventListener("click", () => {
    example = (example + 1) % examples.length
    const label = demo.children[1]
    label.textContent = "Велес, " + examples[example]
    if (!reduced.matches) label.animate([{opacity:0,translate:"0 5px"},{opacity:1,translate:"0 0"}], {duration:260})
})
for (const el of document.querySelectorAll(".hero-art, .feat")) {
    el.addEventListener("pointermove", e => {
        if (reduced.matches || e.pointerType !== "mouse") return
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        el.style.setProperty("--x", x + "px")
        el.style.setProperty("--y", y + "px")
        el.style.setProperty("--dx", (x / rect.width - .5) * 16 + "px")
        el.style.setProperty("--dy", (y / rect.height - .5) * 12 + "px")
    })
    el.addEventListener("pointerleave", () => {
        for (const v of ["--x","--y","--dx","--dy"]) el.style.removeProperty(v)
    })
}
