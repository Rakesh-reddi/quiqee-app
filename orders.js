// Orders Module for Quiqee App
function createOrder(item, quantity) {
    console.log("Order created: " + item + " x " + quantity);
    return { item: item, quantity: quantity, status: "placed" };
}
