let modal = document.createElement('div')
let modalContent = document.createElement('div')
let closebtn = document.createElement('span')
let title = document.createElement('h2')
let period = document.createElement('p')
let date = document.createElement('p')
let locatioon = document.createElement('p')
let description = document.createElement('p')

modal.classList.add('modal')
modalContent.classList.add('modal-content')
closebtn.classList.add('close')

closebtn.textContent = '×'

modalContent.appendChild(closebtn)
modalContent.appendChild(title)
modalContent.appendChild(period)
modalContent.appendChild(date)
modalContent.appendChild(locatioon)
modalContent.appendChild(description)

modal.appendChild(modalContent)

document.body.appendChild(modal)

let artifacts = [
  {
    title: 'Tutankhamun',
    period: 'New Kingdom - 18th Dynasty',
    date: 'c. 1332–1323 BCE',
    locatioon: 'Valley of the Kings, Tomb KV62, Luxor, Egypt',
    description: 'Tutankhamun became Pharaoh at the age of nine. He is famous for his nearly intact tomb, discovered in 1922 by British archaeologist Howard Carter. His tomb contained thousands of valuable treasures, including his famous golden coffin.'
},
    {
        title: 'Colossal Statue of Ramesses II',
        period: 'New Kingdom - 19th Dynasty',
        date: '1279–1213 BCE',
        locatioon: 'Mit Rahina (Ancient Memphis)',
        description: 'A colossal statue representing the power and authority of Pharaoh Ramesses II.'
    },
    {
        title: 'Bust of Nefertiti',
        period: 'New Kingdom - 18th Dynasty',
        date: 'Around 1345 BCE',
        locatioon: 'Amarna',
        description: 'A famous painted bust of Queen Nefertiti, admired for its beauty and artistic details.'
    },
   {
    title: 'Temple of Ramesses III at Karnak',
    period: 'New Kingdom - 20th Dynasty',
    date: '1184–1153 BCE',
    locatioon: 'Karnak Temple Complex, Luxor, Egypt',
    description: 'Built by Pharaoh Ramesses III, this temple was dedicated to the god Amun and used to house the sacred boats of Amun, Mut, and Khonsu. Its open courtyard is decorated with statues of the king in the form of Osiris, symbolizing rebirth and eternal life. The temple is an important example of ancient Egyptian religious architecture.'
},
 {
  
    title: 'The Great Sphinx of Giza',
    period: 'Old Kingdom - 4th Dynasty',
    date: 'Around 2500 BCE',
    locatioon: 'Giza Plateau, Giza, Egypt',
    description: 'The Great Sphinx is one of the oldest and largest statues in the world. It has the body of a lion and the head of a human, symbolizing strength and royal power. It was carved directly from limestone bedrock and is believed to have been built during the reign of Pharaoh Khafre, who ruled during the 4th Dynasty.'
},
   {
   
    title: 'Ancient Egyptian Mummy Coffin',
    period: 'Ancient Egyptian Period',
    date: '',
    locatioon: '',
    description: 'Ancient Egyptian coffins were designed to protect the mummified body and prepare the deceased for the afterlife. They were often decorated with colorful paintings, hieroglyphic inscriptions, and religious symbols representing protection, rebirth, and eternal life.'
   },
  { title: 'Ancient Egyptian Mummy',
    period: 'Ancient Egyptian Period',
    date: '',
    locatioon: '',
    description: 'Ancient Egyptians preserved the bodies of the dead through a process called mummification. The body was carefully prepared, dried using natron, and wrapped in linen bandages to protect it from decay. Mummification was an important part of their beliefs about the afterlife and eternal life.'
},
       {
    title: 'Ancient Egyptian Temple Pylon',
    period: 'Ancient Egypt',
    date: 'Ancient Egyptian Period',
    locatioon: 'Egypt',
    description: 'A monumental entrance to an ancient Egyptian temple, consisting of two massive towers decorated with carved figures and hieroglyphic inscriptions. Temple pylons symbolized the entrance to a sacred place and reflected the power and religious beliefs of ancient Egyptians.'
},
  {
    title: 'Abu Simbel Temples',
    period: 'New Kingdom - 19th Dynasty',
    date: 'Around 1264 BCE',
    locatioon: 'Abu Simbel, Nubia, Aswan, Egypt',
    description: 'The Abu Simbel temples were built by Pharaoh Ramesses II and carved into a mountainside. The Great Temple is famous for its four colossal statues of the king at the entrance. The temples were relocated in 1968 with the help of UNESCO to protect them from the rising waters caused by the construction of the Aswan High Dam.'
}
]

let images = document.querySelectorAll('.item img')

images.forEach(function(img, i) {
    img.addEventListener('mouseenter',()=>{
        img.classList.add('active')
    })
     img.addEventListener('mouseleave',()=>{
        img.classList.remove('active')
    })


    img.addEventListener('click',()=> {
        title.textContent = artifacts[i].title
        period.textContent = 'Period: ' + artifacts[i].period
        date.textContent = 'Date: ' + artifacts[i].date
        locatioon.textContent = 'Discovery Location: ' + artifacts[i].locatioon
        description.textContent = artifacts[i].description

        modal.style.display = 'block'
    })
})

closebtn.addEventListener('click', ()=> {
    modal.style.display = 'none'
})

home.style.color='var(--sand)'
collections.style.color='var(--sand)'
tickets.style.color='var(--sand)'
about.style.color='var(--sand)'