let cart = [];
let totalPrice = 0;

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    totalPrice += price;

    updateCart();
}

function updateCart(){

    const cartItems =
    document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach(item => {

        const li =
        document.createElement("li");

        li.innerHTML =
        `${item.name} - $${item.price}`;

        cartItems.appendChild(li);

    });

    document.getElementById("cart-count")
    .innerText = cart.length;

    document.getElementById("total")
    .innerText =
    `Total: $${totalPrice}`;
}