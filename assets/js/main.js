/*==================== MENÚ MÓVIL ====================*/
const menu = document.getElementById('nav-menu')
const toggle = document.getElementById('nav-toggle')

function cerrarMenu() {
    menu.classList.remove('abierto')
    toggle.setAttribute('aria-expanded', 'false')
}

toggle.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto')
    toggle.setAttribute('aria-expanded', String(abierto))
})

document.querySelectorAll('.nav__link').forEach(link => link.addEventListener('click', cerrarMenu))
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu() })

/*==================== TEMA CLARO / OSCURO ====================*/
document.getElementById('tema-btn').addEventListener('click', () => {
    const raiz = document.documentElement
    const nuevo = raiz.dataset.tema === 'oscuro' ? 'claro' : 'oscuro'
    raiz.dataset.tema = nuevo
    localStorage.setItem('tema', nuevo)
})

/*==================== HEADER, BOTÓN SUBIR Y LINK ACTIVO ====================*/
const header = document.getElementById('header')
const subir = document.getElementById('subir')
const links = [...document.querySelectorAll('.nav__link')]
const secciones = links.map(l => document.querySelector(l.getAttribute('href')))

function alScrollear() {
    const y = window.scrollY
    header.classList.toggle('header--scroll', y > 8)
    subir.classList.toggle('subir--visible', y > 600)

    const referencia = y + window.innerHeight * 0.35
    let actual = -1
    secciones.forEach((s, i) => { if (s && s.offsetTop <= referencia) actual = i })
    links.forEach((l, i) => l.classList.toggle('activo', i === actual))
}

window.addEventListener('scroll', alScrollear, { passive: true })
alScrollear()

/*==================== AÑO DEL FOOTER ====================*/
document.getElementById('anio').textContent = new Date().getFullYear()
