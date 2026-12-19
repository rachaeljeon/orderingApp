import { order } from "./data.js"

const saladBtn = document.getElementById('salad-add-button')
const stewBtn = document.getElementById('stew-add-button')
const champagneBtn = document.getElementById('champagne-add-button')
const completeOrderBtn = document.getElementById('complete-order-btn')
const modal = document.getElementById('modal')
const payBtn = document.getElementById('pay-btn')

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

payBtn.addEventListener('submit', function() {
    modal.style.display = 'none'
    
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

            htmlToAdd += `
                <div class="${item}-order-info">
                    <div class="${item}-text-added-remove">
                        <div class="${item}-text-added">${item.toUpperCase(0)}</div>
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