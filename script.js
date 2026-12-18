const menu = document.querySelector('#navmenu')
const toggle = document.querySelector('.navbar-toggler')
const filter = document.querySelector('#projectFilter')
const dialog = document.querySelector('#projectDialog')

document.querySelector('#year').textContent = new Date().getFullYear()

function setMenuOpen(isOpen) {
    menu.classList.toggle('collapse', !isOpen)
    toggle.setAttribute('aria-expanded', String(isOpen))
}

toggle.hidden = false
setMenuOpen(false)
toggle.addEventListener('click', () => setMenuOpen(menu.classList.contains('collapse')))
menu.addEventListener('click', () => setMenuOpen(false))
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false)
        toggle.focus()
    }
})

function filterProjects() {
    for (const project of document.querySelectorAll('[data-category]')) {
        project.hidden = filter.value !== 'all' && project.dataset.category !== filter.value
    }
}

filter.hidden = false
filter.addEventListener('change', filterProjects)
window.addEventListener('pageshow', filterProjects)

if (dialog.showModal) {
    for (const summary of document.querySelectorAll('#projects summary')) {
        summary.addEventListener('click', event => {
            event.preventDefault()
            const project = summary.closest('article')
            const title = project.querySelector('h3').textContent
            const details = summary.nextElementSibling
            const image = dialog.querySelector('img')
            image.src = details.querySelector('a').href
            image.alt = title
            dialog.querySelector('h2').textContent = title
            dialog.querySelector('#dialogBody').replaceChildren(details.cloneNode(true))
            dialog.showModal()
            dialog.scrollTop = 0
        })
    }
}
