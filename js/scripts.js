console.log('JS is running');
import {storeItems} from '../data/store.js';
//console.log(storeItems);

//grab the html references
const myNav = document.querySelector('nav');
const myViewer = document.querySelector('#myViewer');

//nav items
storeItems.forEach(item => {
    console.log(item)
    const myBtn= document.createElement('button')
    myBtn.textContent = item.Name
    myBtn.addEventListener('click', () => showItem(item))
    myNav.appendChild(myBtn)
})

function showItem(item) {
console.log(item)

//cleaer the viewer
myViewer.textContent = '';

let itemSection = document.createElement("section")
let itemName = document.createElement("h2")
let itemPhoto = document.createElement("img")
let itemPrice = document.createElement("p")
let itemInstock = document.createElement("p")
let itemAisle = document.createElement("p")
let itemQuantity = document.createElement("p")
let itemFeatures = document.createElement("ul")

itemName.textContent = item.Name
itemPrice.textContent = `Price: $${item.Price}`
itemInstock.textContent = `In Stock: ${item.Instock}`
itemAisle.textContent = `Aisle: ${item.Location}`
itemQuantity.textContent = `Quantity: ${item.Quantity}` 
itemPhoto.src = `images/${item.photo}`;
itemPhoto.alt = item.Name
item.Features.forEach(feature => {
    console.log(feature)
    let featureItem = document.createElement('li')
    featureItem.textContent = feature
    itemFeatures.appendChild(featureItem)
    })

    //assemble the card
    itemSection.appendChild(itemName);
    itemSection.appendChild(itemPhoto);
    itemSection.appendChild(itemPrice);
    itemSection.appendChild(itemInstock);
    itemSection.appendChild(itemAisle);
    itemSection.appendChild(itemQuantity);
    itemSection.appendChild(itemFeatures);
    

    myViewer.appendChild(itemSection);

}//end of func