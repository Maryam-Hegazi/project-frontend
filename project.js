let bode = document.createElement('div')
bode.classList.add('bode')
let nav = document.createElement('nav')
let content = document.createElement('div')

let logo = document.createElement('a')
logo.classList.add('logo')
logo.textContent = 'ETERNAL KEMET'
logo.style.textShadow='px 1px var(--charcoal)'
logo.href = 'project.html'

let menu = document.createElement('button')
menu.textContent = '⚌ SECTIONS'
menu.style.fontSize='30px'
menu.style.fontWeight='500'
menu.style.fontFamily='var(--main-font)'
menu.style.textShadow='1px 1px var(--charcoal)'

let links = document.createElement('div')
links.classList.add('links')

let home = document.createElement('a')
home.textContent = 'Home'
home.href = 'project.html'

let collections = document.createElement('a')
collections.textContent = 'Collections'
collections.href = 'collection.html'


let tickets = document.createElement('a')
tickets.textContent = 'Tickets'
tickets.href = 'tickets.html'

let about = document.createElement('a')
about.textContent = 'About Us'
about.href = 'about.html'

content.innerHTML = ` 
    <h2>Where History Lives Forever</h2>
    <h3>Explore Ancient Egypt</h3>
`

bode.appendChild(nav)
bode.appendChild(content)
content.classList.add('content')
nav.appendChild(menu)
nav.appendChild(links)
nav.appendChild(logo)

links.appendChild(home)
links.appendChild(collections)
links.appendChild(tickets)
links.appendChild(about)

document.body.appendChild(bode)

menu.addEventListener('click', ()=> {
    links.classList.toggle('show')
})
