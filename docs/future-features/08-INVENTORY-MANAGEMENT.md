# 📦 Inventory & Product Management

## Overview
Track beauty products, supplies, and stock levels. Get alerts when products run low. Optionally sell products to customers online.

## Database Models
```javascript
Product {
  name: String,
  brand: String,
  category: 'makeup' | 'skincare' | 'haircare' | 'tools' | 'consumables',
  sku: String (unique),
  quantity: Number,
  lowStockThreshold: Number (default: 5),
  costPrice: Number,
  sellingPrice: Number, // if selling to customers
  isForSale: Boolean,
  image: String,
  supplier: String,
  expiryDate: Date,
  createdAt: Date,
}

StockTransaction {
  product: ObjectId (ref Product),
  type: 'purchase' | 'usage' | 'sale' | 'adjustment',
  quantity: Number, // positive = add, negative = remove
  note: String,
  performedBy: ObjectId (ref User),
  createdAt: Date,
}
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| CRUD | `/api/admin/products` | Product management |
| POST | `/api/admin/products/:id/stock` | Add/remove stock |
| GET | `/api/admin/products/low-stock` | Low stock alerts |
| GET | `/api/admin/products/expiring` | Expiring products |
| GET | `/api/admin/products/report` | Stock value report |

## Frontend
- **AdminInventory.jsx**: Product grid/table with search, stock levels with color indicators (green/yellow/red), quick add/remove stock
- **LowStockAlerts**: Notification badge on sidebar when products are low
- **AdminProductForm.jsx**: Add/edit product with image upload
- **StockHistory.jsx**: Transaction log per product

## Estimated Time: 3 days
