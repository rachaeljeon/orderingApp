import { order } from "./data.js"

const saladBtn = document.getElementById('salad-add-button')
const stewBtn = document.getElementById('stew-add-button')
const champagneBtn = document.getElementById('champagne-add-button')
const completeOrderBtn = document.getElementById('complete-order-btn')
const purchaseForm = document.getElementById('purchase-form')
const cancelBtn = document.getElementById('cancel-btn')

const thankYou = document.getElementById('thank-you')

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

// removeBtn.addEventListener('click', function() {
//     console.log("hello remove!")
// take the parent element to get the ${item}-order-info.style.display = none;
// })

completeOrderBtn.addEventListener('click', function() {
    modal.style.display = 'inline'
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
    
    // iterate thru order
    for (let item in order) {
        
        if (order[item].count > 0) {
            
            document.getElementById('display-order').style.display = "block"
            
            const itemPrice = order[item].cost * order[item].count
            totalPrice += itemPrice

            const capitalizedItem = item.charAt(0).toUpperCase() + item.slice(1)

            htmlToAdd += `
                <div class="${item}-order-info">
                    <div class="${item}-text-added-remove">
                        <div class="${item}-text-added">${capitalizedItem}</div>
                        <div class="remove-btn" id=${item}-remove>remove</div>
                    </div>
                    <div class="${item}-total-cost">${itemPrice}</div>
                </div>
            `
        }
    }

    document.getElementById('display-price').innerHTML = `${totalPrice}`
    document.getElementById('items-added').innerHTML = htmlToAdd
    
}