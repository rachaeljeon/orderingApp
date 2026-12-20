import { order } from "./data.js"

const saladBtn = document.getElementById('salad-add-button')
const stewBtn = document.getElementById('stew-add-button')
const champagneBtn = document.getElementById('champagne-add-button')
const completeOrderBtn = document.getElementById('complete-order-btn')
const purchaseForm = document.getElementById('purchase-form')
const cancelBtn = document.getElementById('cancel-btn')
const thankYou = document.getElementById('thank-you')

let itemPrice = 0

saladBtn.addEventListener('click', function() {
    order.salad.count++
    render()
})

stewBtn.addEventListener('click', function() {
    order.stew.count++
    render()
})

champagneBtn.addEventListener('click', function() {
    order.champagne.count++
    render()
})

// Remove Button
document.addEventListener('click', function(e) {
    
    if (e.target.id == 'salad-remove-btn') {


        if (order['salad'].count == 1) {
            document.getElementById('salad-remove-btn').parentElement.parentElement.style.display = 'none'
        }
        order['salad'].count -= 1
        render()

    } else if (e.target.id == 'stew-remove-btn') {

        console.log("bye stew remove!")

        if (order['stew'].count == 1) {
            document.getElementById('stew-remove-btn').parentElement.parentElement.style.display = 'none'
        }
        order['stew'].count -= 1
        render()

    } else if (e.target.id == 'champagne-remove-btn') {

        console.log("bye champagne remove!")
        console.log(document.getElementById('champagne-remove-btn').parentElement.parentElement.style.display = 'none')
        
        if (order['champagne'].count == 1) {
            document.getElementById('champagne-remove-btn').parentElement.parentElement.style.display = 'none'
        }
        order['champagne'].count -= 1
        render()
    }

    if ((order['salad'].count == 0) && (order['stew'].count == 0) && (order['champagne'].count ==0)) {
        document.getElementById('display-order').style.display = 'none'
    }

})

completeOrderBtn.addEventListener('click', function() {

    if ((order['salad'].count == 0) && (order['stew'].count == 0) && (order['stew'].count == 0)) {
        completeOrderBtn.disabled = false

    } else {
        modal.style.display = 'inline'
    }
    console.log('hello')

})

purchaseForm.addEventListener('submit', function(e) {

    e.preventDefault()
    
    const purchaseFormData = new FormData(purchaseForm)
    const name = purchaseFormData.get('fullName')
    console.log("name: ", name)
    
    document.getElementById('modal').style.display = 'none'
    document.getElementById('display-order').style.display = 'none'
    
    thankYou.style.display = "block"
    thankYou.innerHTML = `
    Thanks, ${name}! Your order is on its way!
    `
    purchaseForm.reset()

})

cancelBtn.addEventListener('click', function(e){

    document.getElementById('modal').style.display = 'none'
    purchaseForm.reset()

})

function render() {

    let totalPrice = 0
    let htmlToAdd = ``
    
    for (let item in order) {
        
        if (order[item].count > 0) {
            
            document.getElementById('display-order').style.display = "block"
            
            itemPrice = order[item].cost * order[item].count
            totalPrice += itemPrice

            const capitalizedItem = item.charAt(0).toUpperCase() + item.slice(1)

            htmlToAdd += `
                <div class="${item}-order-info">
                    <div class="${item}-text-added-remove">
                        <div class="${item}-text-added">${capitalizedItem}</div>
                        <div class="remove-btn" id="${item}-remove-btn">remove</div>
                    </div>
                    <div class="${item}-total-cost">${itemPrice}</div>
                </div>
            `
        }
    }

    document.getElementById('display-price').innerHTML = `${totalPrice}`
    document.getElementById('items-added').innerHTML = htmlToAdd
    
}