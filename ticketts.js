let ticketcard = document.querySelectorAll('.ticket')
let selectbtns = document.querySelectorAll('.ticket button')
let visitors = document.querySelector('.booking input[type=number]')
let total = document.querySelector('.booking h3')
let continuebtn = document.querySelector('.booking button')

let prices = [150, 300, 500]
let selectedprice = 0

let confirmation = document.createElement('div')
confirmation.classList.add('confirmation')
document.body.appendChild(confirmation)

selectbtns.forEach(function(btn, i) {
    btn.addEventListener('click', ()=> {

        ticketcard.forEach(function(ticket) {
            ticket.classList.remove('selected')
        })

        ticketcard[i].classList.add('selected')

        selectedprice = prices[i]

        total.textContent = 'Total Price: ' + selectedprice * visitors.value + ' EGP'
    })
})

visitors.addEventListener('input', ()=> {

    if (selectedprice > 0 && visitors.value > 0) {
        total.textContent = 'Total Price: ' + selectedprice * visitors.value + ' EGP'
    }
})

continuebtn.addEventListener('click', ()=> {

    if (selectedprice == 0) {
        confirmation.textContent = 'Please select a ticket first'
    }
    else if (visitors.value < 1) {
        confirmation.textContent = 'Please enter the number of visitors'
    }
   
    else {
        confirmation.textContent = 'Your booking has been confirmed!'
    }

    confirmation.style.display = 'block'
})