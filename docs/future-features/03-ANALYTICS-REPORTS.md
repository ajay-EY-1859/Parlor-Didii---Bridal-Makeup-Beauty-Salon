# 📊 Analytics & Reports Dashboard

## Overview
Comprehensive analytics dashboard for admin to track business performance — revenue trends, booking patterns, popular services, customer growth, employee performance, and exportable reports.

---

## Dashboard Sections

### 1. Revenue Analytics
| Metric | Visual | Description |
|--------|--------|-------------|
| Total Revenue | Big number card | All-time earnings |
| Monthly Revenue | Line chart | Revenue trend over 12 months |
| Daily Revenue | Bar chart | This week's daily earnings |
| Revenue by Service | Pie chart | Which services earn most |
| Average Booking Value | Card | Avg amount per booking |

### 2. Booking Analytics
| Metric | Visual | Description |
|--------|--------|-------------|
| Total Bookings | Card | All-time count |
| Bookings Over Time | Line chart | Weekly/monthly trend |
| Booking Status Distribution | Donut chart | Pending vs Confirmed vs Completed |
| Peak Hours | Heatmap | Busiest times of day |
| Peak Days | Bar chart | Busiest days of week |
| Cancellation Rate | Percentage card | % bookings cancelled |

### 3. Customer Analytics
| Metric | Visual | Description |
|--------|--------|-------------|
| Total Customers | Card | Registered count |
| New Customers | Line chart | Registration trend |
| Repeat Customers | Percentage | Customers with 2+ bookings |
| Top Customers | Table | By number of bookings |
| Customer Retention | Chart | Monthly return rate |

### 4. Service Analytics
| Metric | Visual | Description |
|--------|--------|-------------|
| Most Popular Service | Ranked list | By booking count |
| Service Revenue | Bar chart | Revenue per service |
| Service Trends | Line chart | Demand over time |

### 5. Employee Performance
| Metric | Visual | Description |
|--------|--------|-------------|
| Bookings per Employee | Bar chart | Workload distribution |
| Completion Rate | Percentage | Per employee |
| Revenue per Employee | Ranked list | Top earners |

---

## Backend API Endpoints

### Routes: `/api/admin/analytics`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/revenue?period=monthly` | Revenue data |
| GET | `/bookings?period=weekly` | Booking trends |
| GET | `/customers?period=monthly` | Customer growth |
| GET | `/services` | Service popularity |
| GET | `/employees` | Employee performance |
| GET | `/overview` | All key metrics summary |
| GET | `/export?type=csv&range=monthly` | Export report |

### Sample Aggregation Pipeline
```javascript
// Monthly revenue for last 12 months
const revenue = await Booking.aggregate([
  { $match: { status: 'completed', createdAt: { $gte: twelveMonthsAgo } } },
  { $group: {
    _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
    total: { $sum: '$amount' },
    count: { $sum: 1 },
  }},
  { $sort: { _id: 1 } },
]);

// Peak hours
const peakHours = await Booking.aggregate([
  { $group: { _id: '$time', count: { $sum: 1 } } },
  { $sort: { count: -1 } },
]);
```

---

## Frontend Components

### Chart Library: **Recharts** (lightweight, React-native)

```
src/pages/admin/analytics/
├── AnalyticsDashboard.jsx     # Main analytics page
├── RevenueChart.jsx           # Line + bar charts
├── BookingChart.jsx           # Trend + status donut
├── CustomerChart.jsx          # Growth + retention
├── ServiceChart.jsx           # Pie + ranking
├── EmployeeChart.jsx          # Performance bars
├── DateRangeFilter.jsx        # Filter: 7d, 30d, 90d, 1y, custom
└── ExportButton.jsx           # CSV/PDF download
```

### Date Range Filters
```
[Last 7 Days] [Last 30 Days] [Last 90 Days] [This Year] [Custom Range]
```

---

## NPM Packages

```json
// Frontend
"recharts": "^2.10.0",
"date-fns": "^3.0.0"

// Backend (for CSV export)
"json2csv": "^6.0.0"
```

---

## Implementation Steps

1. [ ] Install recharts in frontend
2. [ ] Create analytics aggregation endpoints in backend
3. [ ] Build RevenueChart component
4. [ ] Build BookingChart component
5. [ ] Build CustomerChart component
6. [ ] Build ServiceChart + EmployeeChart
7. [ ] Build DateRangeFilter with period selection
8. [ ] Build ExportButton (CSV download)
9. [ ] Add analytics link to admin sidebar
10. [ ] Add real-time data refresh option

---

## Estimated Time: 3 days
