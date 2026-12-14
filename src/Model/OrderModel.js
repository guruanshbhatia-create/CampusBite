export default class OrderModel{
    name = ""
    email = ""
    token = ""
    status = "Pending"
    paymentStatus = "Paid"
    razorpayPaymentId = ""
    totalAmount = 0
    items = []
    createdAt = Date.now()
    Date = Date.now()
    userId = ""
}