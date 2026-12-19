import { order } from "./data.js"

const mushroomBtn = document.getElementById('mushroom-add-button')
const stewBtn = document.getElementById('stew-add-button')
const champagneBtn = document.getElementById('champagne-add-button')
const removeBtn = document.getElementById('remove-btn')

mushroomBtn.addEventListener('click', function() {
    order.mushroom.count++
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
// })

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
                        <div id="remove-btn">remove</div>
                    </div>
                    <div class="${item}-total-cost">${itemPrice}</div>
                </div>
            `
        }
    }

    document.getElementById('display-price').innerHTML = `${totalPrice}`
    document.getElementById('items-added').innerHTML = htmlToAdd
    
}