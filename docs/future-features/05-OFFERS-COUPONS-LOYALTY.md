# 🎁 Offers, Coupons & Loyalty Program

## Overview
Discount coupons, seasonal offers, and loyalty points for repeat customers.

## Part 1: Coupon System

### Model
```javascript
Coupon { code, type: 'percentage'|'fixed', value, minOrderAmount, maxDiscount, usageLimit, usedCount, perUserLimit, validFrom, validUntil, applicableServices, isActive }
```

### API: `/api/admin/coupons` (CRUD) + `/api/customer/coupons/apply` (validate)

### UI
- **AdminCoupons.jsx**: Create/edit/delete coupons with usage stats
- **BookAppointment.jsx**: Add "Have a coupon?" input + "Apply" button

## Part 2: Seasonal Offers

### Model
```javascript
Offer { title, description, image, originalPrice, offerPrice, services, validFrom, validUntil, isActive, maxBookings }
```

### UI
- **Landing Page Offers section**: Carousel with countdown timers
- **AdminOffers.jsx**: CRUD with image upload

## Part 3: Loyalty Points

### Add to User: `loyaltyPoints`, `loyaltyTier` (bronze/silver/gold/platinum)

### Rules
| Action | Points | | Tier | Threshold | Benefit |
|--------|--------|-|------|-----------|---------|
| Booking | 10% of ₹ | | 🥉 Bronze | 0 | Base |
| First booking | +100 | | 🥈 Silver | 1000 | 5% off |
| Review | +50 | | 🥇 Gold | 5000 | 10% off |
| Referral | +500 | | 💎 Platinum | 15000 | 15% off |

### UI: CustomerLoyaltyDashboard.jsx + AdminLoyalty.jsx

## Estimated Time: 4-5 days
