# 📧 Email & SMS Notifications

## Overview
Automated notifications for booking confirmations, reminders, status updates, and marketing messages via Email (Nodemailer + Gmail or SendGrid) and SMS (Twilio or MSG91).

---

## Notification Events

| Event | Channel | Recipient | Message |
|-------|---------|-----------|---------|
| Booking Created | Email + SMS | Customer | "Your appointment for {service} on {date} is booked!" |
| Booking Confirmed | Email + SMS | Customer | "Your {service} appointment is confirmed!" |
| Booking Reminder | SMS | Customer | "Reminder: {service} tomorrow at {time}" |
| Booking Completed | Email | Customer | "Thank you! Please rate your experience." |
| Booking Cancelled | Email | Customer | "Your booking has been cancelled." |
| New Customer | Email | Admin | "New customer registered: {name}" |
| Daily Summary | Email | Admin | "Today's bookings: {count}" |
| Employee Assigned | Email | Employee | "New booking assigned: {service} on {date}" |

---

## Technology Choices

### Email
| Option | Cost | Best For |
|--------|------|----------|
| **Nodemailer + Gmail** | Free (500/day) | Small volume |
| **SendGrid** | Free 100/day | Medium volume |
| **AWS SES** | $0.10 per 1000 | High volume |

### SMS
| Option | Cost | Best For |
|--------|------|----------|
| **MSG91** | ₹0.15/SMS | India-focused |
| **Twilio** | ₹0.50/SMS | Global |
| **Fast2SMS** | ₹0.10/SMS | Budget |

**Recommendation:** Nodemailer + Gmail (free) for email, MSG91 for SMS (cheapest Indian option).

---

## Database Model

```javascript
// Notification Log
Notification {
  recipient: ObjectId (ref User),
  type: 'email' | 'sms' | 'whatsapp',
  event: String, // 'booking_created', 'booking_reminder', etc.
  subject: String,
  message: String,
  status: 'sent' | 'failed' | 'pending',
  metadata: {
    bookingId: ObjectId,
    to: String, // email or phone
  },
  sentAt: Date,
  createdAt: Date,
}
```

---

## Backend Structure

```
backend/
├── services/
│   ├── emailService.js        # Nodemailer setup + send function
│   ├── smsService.js          # MSG91/Twilio integration
│   └── notificationService.js # Orchestrator — decides which to send
├── templates/
│   ├── booking-confirmed.html # Beautiful HTML email templates
│   ├── booking-reminder.html
│   ├── welcome.html
│   └── daily-summary.html
├── jobs/
│   └── reminderCron.js        # Daily cron job for reminders
```

### Email Service
```javascript
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD, // Gmail App Password
  },
});

export const sendEmail = async (to, subject, html) => {
  await transporter.sendMail({
    from: '"Parlor Didii" <noreply@parlordidii.com>',
    to, subject, html,
  });
};
```

### Reminder Cron Job
```javascript
import cron from 'node-cron';

// Run every day at 6 PM — send reminders for tomorrow
cron.schedule('0 18 * * *', async () => {
  const tomorrow = getTomorrow();
  const bookings = await Booking.find({ date: tomorrow, status: 'confirmed' })
    .populate('customer');
  
  for (const booking of bookings) {
    await sendSMS(booking.customer.phone, 
      `Reminder: Your ${booking.service} appointment is tomorrow at ${booking.time}. - Parlor Didii`
    );
  }
});
```

---

## Admin Settings (UI)

```
src/pages/admin/AdminNotifications.jsx
- Toggle notifications on/off per event type
- Configure email sender name
- View notification logs
- Test send button
- Daily summary toggle
```

---

## Environment Variables

```env
# Email
EMAIL_USER=parlordidii@gmail.com
EMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx

# SMS (MSG91)
MSG91_AUTH_KEY=xxxxxxxxxxxxxxxx
MSG91_SENDER_ID=PARLOR
MSG91_TEMPLATE_ID=xxxxxxx

# Alternative: Twilio
TWILIO_ACCOUNT_SID=ACxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxx
TWILIO_PHONE_NUMBER=+1xxxxxxxxxx
```

---

## NPM Packages

```json
// Backend
"nodemailer": "^6.9.0",
"node-cron": "^3.0.0",
"axios": "^1.6.0"  // for MSG91 API calls
```

---

## Implementation Steps

1. [ ] Set up Gmail App Password or SendGrid account
2. [ ] Set up MSG91 or Twilio account
3. [ ] Create email HTML templates (beautiful pink/gold design)
4. [ ] Build emailService.js and smsService.js
5. [ ] Build notificationService.js (orchestrator)
6. [ ] Hook into booking controller events
7. [ ] Set up reminder cron job
8. [ ] Build admin notification settings page
9. [ ] Build notification log viewer
10. [ ] Test all notification flows

---

## Estimated Time: 2 days
