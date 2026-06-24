// Payment Module for Quiqee App
function processPayment(amount, method) {
    console.log("Processing payment: Rs." + amount + " via " + method);
    return { amount: amount, method: method, status: "success" };
}

function refundPayment(orderId) {
    console.log("Refund initiated for order: " + orderId);
    return { orderId: orderId, status: "refunded" };
}
