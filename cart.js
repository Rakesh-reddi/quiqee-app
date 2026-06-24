// Cart Module for Quiqee App
function addToCart(item, quantity) {
    console.log("Added to cart: " + item + " x " + quantity);
    return { item: item, quantity: quantity };
}

function viewCart() {
    console.log("Showing cart items...");
}
