const setRandomPosition = (elementId) => {
    const container = document.querySelector(".container")
    const elem = document.getElementById(elementId)

    // max top/left vals to stay within container
    const maxX = container.offsetWidth - elem.offsetWidth
    const maxY = container.offsetHeight - elem.offsetHeight

    // random position the sketch link
    const randomX = Math.floor(Math.random() * maxX)
    const randomY = Math.floor(Math.random() * maxY)

    elem.style.left = randomX + 'px'
    elem.style.top = randomY + 'px'
}

window.onload = () => {
    for (let i = 1; i < 7; ++i) {
        setRandomPosition(`sketch${i}`)
    }
    setRandomPosition('heartsketch')
}