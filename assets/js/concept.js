const deck = document.querySelector('.deck')
const buttons = [...deck.querySelectorAll('[data-action]')]
const view = deck.querySelector('.monitor img')
const play = deck.querySelector('#play')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let selected = 0
let visible = false
let animate = !reduced.matches

function display() {
    const data = buttons[selected].dataset
    const ext = animate && visible ? 'gif' : 'webp'
    const url = 'assets/actions/' + data.action + '.' + ext + '?v=26'
    if (view.getAttribute('src') !== url) view.src = url
    view.alt = 'Пример команды ' + data.phrase
    play.textContent = animate ? 'Остановить Ⅱ' : 'Смотреть GIF ▷'
}

buttons.forEach((button, index) => {
    button.onclick = () => {
        if (selected === index) return
        selected = index
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)))
        deck.querySelector('.spoken strong').textContent = button.dataset.phrase
        deck.querySelector('.spoken p').textContent = button.dataset.text
        deck.querySelector('.transport span').textContent = '0' + (index + 1) + ' / 05'
        display()
        if (!reduced.matches) {
            for (const el of [view, deck.querySelector('.spoken')]) {
                el.animate([{opacity:.28,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:310,easing:'ease-out'})
            }
        }
    }
})
play.hidden = false
play.onclick = () => {
    animate = !animate
    display()
}
reduced.onchange = () => {
    animate = !reduced.matches
    display()
}
new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    display()
}).observe(view)
