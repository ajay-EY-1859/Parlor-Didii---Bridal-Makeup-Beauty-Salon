# ⭐ Review & Rating System

## Overview
After service completion, customers can rate their experience and leave reviews. Reviews display on the landing page replacing static testimonials, and admin can moderate them.

---

## Database Model

```javascript
Review {
  customer: ObjectId (ref User),
  booking: ObjectId (ref Booking),
  service: String,
  rating: Number (1-5),
  title: String,
  comment: String,
  images: [String], // uploaded photos
  isApproved: Boolean (default: false), // admin moderation
  isFeatured: Boolean (default: false), // show on landing page
  adminReply: String,
  createdAt: Date,
}
```

---

## Backend API

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/customer/reviews` | Customer | Submit review |
| GET | `/api/customer/reviews` | Customer | My reviews |
| GET | `/api/public/reviews` | Public | Approved reviews for landing page |
| GET | `/api/admin/reviews` | Admin | All reviews |
| PUT | `/api/admin/reviews/:id/approve` | Admin | Approve/reject |
| PUT | `/api/admin/reviews/:id/feature` | Admin | Toggle featured |
| PUT | `/api/admin/reviews/:id/reply` | Admin | Admin reply |
| DELETE | `/api/admin/reviews/:id` | Admin | Delete review |

---

## Frontend Components

### Customer Side
```
src/pages/customer/WriteReview.jsx
- Shows after booking is "completed"
- Star rating selector (interactive)
- Title + comment fields
- Optional photo upload
- "Submit Review" button
```

### Landing Page
```
Update src/components/Testimonials.jsx
- Fetch approved/featured reviews from API
- Display real customer reviews with verified badge
- Fallback to static testimonials if no reviews yet
```

### Admin Side
```
src/pages/admin/AdminReviews.jsx
- Table of all reviews with approve/reject toggle
- Star rating display
- Preview customer photos
- Reply to review
- Feature toggle (for landing page)
- Filter: Pending / Approved / All
```

---

## Features

1. **Post-Service Prompt**: After status = "completed", show review CTA in customer dashboard
2. **Star Rating**: Interactive 1-5 star selector with hover effects
3. **Photo Upload**: Customers can upload before/after photos with review
4. **Moderation**: Admin approves before public display
5. **Featured Reviews**: Admin marks best reviews for landing page
6. **Admin Reply**: Admin can respond to reviews (shows publicly)
7. **Average Rating**: Show overall salon rating (e.g., 4.8/5)

---

## Implementation Steps

1. [ ] Create Review model
2. [ ] Build review API routes & controller
3. [ ] Build WriteReview component (customer)
4. [ ] Update Testimonials to fetch from API
5. [ ] Build AdminReviews page with moderation
6. [ ] Add review prompt in customer dashboard after completion
7. [ ] Add average rating display on landing page
8. [ ] Add photo upload support (Cloudinary/S3)

---

## Estimated Time: 2 days
