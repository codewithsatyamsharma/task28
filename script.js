
const defaultProducts = [
    { id: 1, name: "Classic White Sneakers", category: "Footwear", price: 85, image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1412&auto=format&fit=crop" },
    { id: 2, name: "Minimalist Wall Clock", category: "Home Decor", price: 45, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?q=80&w=1470&auto=format&fit=crop" },
    { id: 3, name: "Leather Backpack", category: "Accessories", price: 120, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1469&auto=format&fit=crop" },
    { id: 4, name: "Wireless Headphones", category: "Electronics", price: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1470&auto=format&fit=crop" },
    { id: 5, name: "Ceramic Coffee Mug", category: "Kitchenware", price: 18, image: "https://market99.com/cdn/shop/files/ceramic-coffee-mug-330ml-sea-green-mugs-1-29021595762858.jpg?v=1737464621" },
    { id: 6, name: "Smart Watch Series 7", category: "Electronics", price: 299, image: "https://m.media-amazon.com/images/I/41xcyfL8UiL._AC_UF1000,1000_QL80_.jpg" },
    { id: 7, name: "Cotton Crewneck Tee", category: "Apparel", price: 25, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1480&auto=format&fit=crop" },
    { id: 8, name: "Polarized Sunglasses", category: "Accessories", price: 60, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=1480&auto=format&fit=crop" },
    { id: 9, name: "Organic Scented Candle", category: "Home Decor", price: 32, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1374&auto=format&fit=crop" },
    { id: 10, name: "Mechanical Keyboard", category: "Electronics", price: 145, image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1470&auto=format&fit=crop" }
];

let products = JSON.parse(localStorage.getItem('products')) || defaultProducts;
let cardsData = JSON.parse(localStorage.getItem('cart')) || [];


var section = document.querySelector('section');
var cartBtn = document.querySelector('#cart');
var homeBtn = document.querySelector('#home');
var cartScreen = document.querySelector('.cart-screesn');
var productForm = document.querySelector('#productForm');


function saveProductsToStorage() {
    localStorage.setItem('products', JSON.stringify(products));
}

function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cardsData));
}

function rendercard() {
    let sum = '';
    products.forEach(function(elem, idx) {
        sum += `<div class="product-card">
                    <div class="img">
                        <img src="${elem.image}" alt="${elem.name}">
                    </div>
                    <div class="container">
                        <h2>${elem.name}</h2>
                        <h2>${elem.category}</h2>
                        <h2 style="color: #27ae60;">Rs.${elem.price}</h2>
                    </div>
                    <div class="btns">
                        <button id=${idx}>Remove</button>
                        <button id=${idx}>Add to cart</button>
                    </div>
                </div>`;
    });
    section.innerHTML = sum;
}


function rendercardSec() {
    let sum = '';
    if (cardsData.length === 0) {
        sum = `<h3 style="width:100%; text-align:center;">No items added to cart</h3>`;
    } else {
        cardsData.forEach(function(elem, idx) {
            sum += `<div class="product-card-screen">
                        <div class="img">
                            <img src="${elem.image}" alt="${elem.name}">
                        </div>
                        <div class="container">
                            <h2>${elem.name}</h2>
                            <h2>${elem.category}</h2>
                            <h2 style="color: #27ae60;">Rs.${elem.price}</h2>
                        </div>
                        <div class="btns">
                            <button id=${idx}>Remove</button>
                        </div>
                    </div>`;
        });
    }
    cartScreen.innerHTML = sum;
}


rendercard();
rendercardSec();


cartBtn.addEventListener('click', function() {
    cartScreen.style.display = 'flex';
});

homeBtn.addEventListener('click', function() {
    cartScreen.style.display = 'none';
});


section.addEventListener('click', function(dets) {
    if (!dets.target.id) return;

    if (dets.target.innerHTML == "Remove") {
        products.splice(dets.target.id, 1);
        saveProductsToStorage();
        rendercard();
    } 
    else if (dets.target.innerHTML == "Add to cart") {
        let cardsSelect = products[dets.target.id]; 
        cardsData.push(cardsSelect);
        saveCartToStorage();
        rendercardSec();
        alert("Item added to cart!");
    }
});


cartScreen.addEventListener('click', function(dets) {
    if (!dets.target.id) return;
    if (dets.target.innerHTML == "Remove") {
        cardsData.splice(dets.target.id, 1);
        saveCartToStorage();
        rendercardSec();
    }
});


productForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const newProduct = {
        id: Date.now(),
        name: document.querySelector('#pName').value,
        category: document.querySelector('#pCategory').value,
        price: Number(document.querySelector('#pPrice').value),
        image: document.querySelector('#pImage').value
    };

    products.push(newProduct);
    saveProductsToStorage();
    rendercard();
    
    productForm.reset();
    alert("New product added successfully!");
});