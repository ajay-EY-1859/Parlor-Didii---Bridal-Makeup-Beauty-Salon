# 📝 Blog & Content Management

## Overview
Beauty tips, tutorials, and articles section to drive organic traffic (SEO) and establish authority. Admin manages all content from dashboard.

## Database Model
```javascript
BlogPost {
  title: String,
  slug: String (unique, auto-generated),
  content: String (rich HTML),
  excerpt: String (200 chars),
  coverImage: String,
  category: 'beauty-tips' | 'bridal' | 'skincare' | 'hair' | 'trends',
  tags: [String],
  author: ObjectId (ref User),
  status: 'draft' | 'published',
  views: Number,
  publishedAt: Date,
  createdAt: Date,
}
```

## Backend API
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/admin/blog` | Admin | Create post |
| GET | `/api/admin/blog` | Admin | All posts (drafts + published) |
| PUT | `/api/admin/blog/:id` | Admin | Update post |
| DELETE | `/api/admin/blog/:id` | Admin | Delete post |
| GET | `/api/public/blog` | Public | Published posts |
| GET | `/api/public/blog/:slug` | Public | Single post |

## Frontend
- **AdminBlog.jsx**: Rich text editor (TipTap/React-Quill), image upload, category selector, draft/publish toggle
- **BlogPage.jsx**: Public blog listing with search + category filters
- **BlogPost.jsx**: Individual post page with related posts
- Add "Blog" to landing page navbar
- Meta tags per post for SEO

## Packages: `react-quill` or `@tiptap/react` (rich text editor)

## Estimated Time: 3 days
