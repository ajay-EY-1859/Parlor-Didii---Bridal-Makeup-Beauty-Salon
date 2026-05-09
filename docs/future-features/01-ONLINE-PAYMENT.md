# 💳 Online Payment Integration

## Overview
Integrate Razorpay (India's #1 payment gateway) for accepting online payments for bookings. Customers can pay while booking, and admin can track payment status.

---

## Technology Choice

| Option | Why |
|--------|-----|
| **Razorpay** (Recommended) | Indian-focused, supports UPI/Cards/Wallets/NetBanking, easy integration, free signup |
| Stripe | International, good API, but less UPI support in India |
| PayU | Alternative Indian option |

**Go with Razorpay** — best for Indian beauty salon business.

---

## Required Setup

1. Create Razorpay account at [razorpay.com](https://razorpay.com)
2. Get API keys: `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`
3. Enable UPI, Cards, Wallets, NetBanking

---

## Database Changes

### Update Booking Model
```javascript
// Add to Booking schema
payment: {
  status: { type: String, enum: ['pending', 'paid', 'failed', 'refunded'], default: 'pending' },
  razorpayOrderId: { type: String },
  razorpayPaymentId: { type: String },
  razorpaySignature: { type: String },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'INR' },
  method: { type: String }, // 'upi', 'card', 'wallet', 'netbanking'
  paidAt: { type: Date },
  refundedAt: { type: Date },
  refundAmount: { type: Number },
}
```

### New Model: Transaction
```javascript
Transaction {
  booking: ObjectId (ref Booking),
  customer: ObjectId (ref User),
  type: 'payment' | 'refund',
  amount: Number,
  razorpayOrderId: String,
  razorpayPaymentId: String,
  status: 'success' | 'failed' | 'pending',
  method: String,
  createdAt: Date,
}
```

---

## Backend API Endpoints

### New Routes: `/api/payment`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/payment/create-order` | Create Razorpay order |
| POST | `/api/payment/verify` | Verify payment signature |
| POST | `/api/payment/refund/:bookingId` | Initiate refund (admin) |
| GET | `/api/payment/transactions` | All transactions (admin) |
| GET | `/api/payment/my-transactions` | Customer's transactions |

### Controller Logic

```javascript
// Create Razorpay order
export const createOrder = async (req, res) => {
  const { bookingId, amount } = req.body;
  
  const order = await razorpay.orders.create({
    amount: amount * 100, // paise
    currency: 'INR',
    receipt: `booking_${bookingId}`,
  });
  
  // Save orderId to booking
  await Booking.findByIdAndUpdate(bookingId, {
    'payment.razorpayOrderId': order.id,
    'payment.amount': amount,
  });
  
  res.json({ success: true, order });
};

// Verify payment
export const verifyPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  
  // Verify signature using crypto
  const sign = crypto.createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');
  
  if (sign === razorpay_signature) {
    // Update booking payment status
    await Booking.findOneAndUpdate(
      { 'payment.razorpayOrderId': razorpay_order_id },
      { 
        'payment.status': 'paid',
        'payment.razorpayPaymentId': razorpay_payment_id,
        'payment.razorpaySignature': razorpay_signature,
        'payment.paidAt': new Date(),
        status: 'confirmed', // auto-confirm on payment
      }
    );
    
    // Create transaction record
    await Transaction.create({ ... });
    
    res.json({ success: true, message: 'Payment verified' });
  }
};
```

---

## Frontend Components

### 1. PaymentButton Component
```
src/components/PaymentButton.jsx
- Props: { bookingId, amount, onSuccess, onFailure }
- Loads Razorpay checkout script dynamically
- Opens Razorpay modal with pre-filled customer details
- Handles success/failure callbacks
```

### 2. Update BookAppointment Page
```
- Add payment step after booking creation
- Show "Pay Now" or "Pay Later" options
- If "Pay Now" → open Razorpay checkout
- Show payment confirmation page on success
```

### 3. Admin Payment Dashboard
```
src/pages/admin/AdminPayments.jsx
- Revenue chart (daily/weekly/monthly)
- Transaction list with filters
- Refund button for paid bookings
- Export to CSV functionality
```

### 4. Customer Payment History
```
src/pages/customer/PaymentHistory.jsx
- List of all payments with receipts
- Download invoice as PDF
- Payment status badges
```

---

## Environment Variables

```env
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxx
```

---

## NPM Packages Required

```json
// Backend
"razorpay": "^2.9.0"

// Frontend  
// Razorpay checkout.js loaded via script tag (no npm package needed)
```

---

## Implementation Steps

1. [ ] Sign up for Razorpay & get test keys
2. [ ] Install `razorpay` package in backend
3. [ ] Create Payment model & Transaction model
4. [ ] Update Booking model with payment fields
5. [ ] Create payment controller & routes
6. [ ] Build PaymentButton component
7. [ ] Update BookAppointment flow with payment step
8. [ ] Build admin payments dashboard
9. [ ] Build customer payment history
10. [ ] Test with Razorpay test mode
11. [ ] Switch to live keys for production

---

## Estimated Time: 2-3 days
