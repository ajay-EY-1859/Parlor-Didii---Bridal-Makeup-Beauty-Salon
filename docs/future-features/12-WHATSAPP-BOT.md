# 🤖 WhatsApp Bot Integration

## Overview
Automated WhatsApp chatbot using WhatsApp Business API for booking, checking status, and answering FAQs — without needing the website.

## Platform: **WhatsApp Business API** via **WATI.io** or **Twilio WhatsApp**

## Bot Flows

### 1. Booking Flow
```
Customer: "Hi"
Bot: "Welcome to Parlor Didii! 💅 What would you like to do?
1️⃣ Book Appointment
2️⃣ Check My Bookings  
3️⃣ View Services & Prices
4️⃣ Talk to Human"

Customer: "1"
Bot: "Select a service:
1. Bridal Makeup (₹15K-50K)
2. Party Makeup (₹3K-8K)
3. Hair Styling (₹1.5K-5K)
..."
```

### 2. Booking Status
```
Customer: "2"
Bot: "Your upcoming bookings:
📅 Bridal Makeup — May 15, 2026 at 10:00 AM — Status: Confirmed ✅"
```

### 3. Service Info
```
Customer: "3"
Bot: [Sends service list with prices and images]
```

## Backend Integration
```
backend/
├── services/
│   └── whatsappBot.js        # Message handler + flow logic
├── routes/
│   └── webhookRoutes.js      # WhatsApp webhook endpoint
```

## Environment Variables
```env
WATI_API_KEY=xxxx
WATI_WEBHOOK_SECRET=xxxx
WHATSAPP_BUSINESS_NUMBER=+91xxxxxxxxxx
```

## Estimated Time: 3-4 days
