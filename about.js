let nav = document.createElement('nav')

let logo = document.createElement('a')
logo.classList.add('logo')
logo.textContent = 'KEMET'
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

nav.appendChild(menu)
nav.appendChild(links)
nav.appendChild(logo)

links.appendChild(home)
links.appendChild(collections)
links.appendChild(tickets)
links.appendChild(about)

document.body.appendChild(nav)

menu.addEventListener('click', function() {
    links.classList.toggle('show')
})
nav.style.color='var(--sand)'
home.style.color='var(--charcoal)'
collections.style.color='var(--charcoal)'
tickets.style.color='var(--charcoal)'
about.style.color='var(--charcoal)'
about.style.fontSize='20px'
tickets.style.fontSize='20px'
collections.style.fontSize='20px'
home.style.fontSize='20px'
