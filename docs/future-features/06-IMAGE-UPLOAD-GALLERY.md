# 📸 Image Upload & Gallery Management

## Overview
Admin can upload, manage, and organize gallery images directly from the dashboard instead of using hardcoded Unsplash URLs. Uses Cloudinary for cloud image storage.

## Technology: **Cloudinary** (Free: 25GB storage, 25GB bandwidth/month)

## Database Model
```javascript
GalleryImage {
  title: String,
  category: 'bridal' | 'party' | 'hair' | 'skincare',
  imageUrl: String, // Cloudinary URL
  cloudinaryId: String, // for deletion
  tags: [String],
  isPublished: Boolean,
  sortOrder: Number,
  createdAt: Date,
}
```

## Backend API
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/admin/gallery/upload` | Upload image (multipart) |
| GET | `/api/admin/gallery` | All images (admin) |
| PUT | `/api/admin/gallery/:id` | Update title/category |
| DELETE | `/api/admin/gallery/:id` | Delete (removes from Cloudinary) |
| PUT | `/api/admin/gallery/reorder` | Reorder images |
| GET | `/api/public/gallery` | Published images for landing page |

## Packages
```json
"cloudinary": "^2.0.0",
"multer": "^1.4.5-lts.1"
```

## Frontend
- **AdminGallery.jsx**: Drag-and-drop upload, grid with reorder, category filter, publish toggle
- Update **Gallery.jsx** (landing page) to fetch from API instead of static data

## Environment Variables
```env
CLOUDINARY_CLOUD_NAME=xxxx
CLOUDINARY_API_KEY=xxxx
CLOUDINARY_API_SECRET=xxxx
```

## Estimated Time: 2 days
