
exports.paymentSuccessEmail = (
    firstName,
    amount,
    orderId,
    paymentId
) => {
    return `
        <div style="font-family: Arial, sans-serif;">
            <h2>Payment Successful!</h2>

            <p>Hello ${firstName},</p>

            <p>Your payment has been received successfully.</p>

            <h3>Payment Details</h3>

            <p>Amount: ₹${amount}</p>
            <p>Order ID: ${orderId}</p>
            <p>Payment ID: ${paymentId}</p>

            <p>Thank you for choosing LearnMeet!</p>
        </div>
    `;
};
