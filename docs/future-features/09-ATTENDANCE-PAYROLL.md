# 👥 Staff Attendance & Payroll

## Overview
Track employee attendance, working hours, leaves, and calculate monthly payroll with salary + commission.

## Database Models
```javascript
Attendance {
  employee: ObjectId (ref User),
  date: String, // '2026-04-27'
  checkIn: Date,
  checkOut: Date,
  hoursWorked: Number, // auto-calculated
  status: 'present' | 'absent' | 'half-day' | 'leave',
  note: String,
}

Leave {
  employee: ObjectId (ref User),
  type: 'casual' | 'sick' | 'earned' | 'unpaid',
  fromDate: Date,
  toDate: Date,
  reason: String,
  status: 'pending' | 'approved' | 'rejected',
  approvedBy: ObjectId (ref User),
}

Payroll {
  employee: ObjectId (ref User),
  month: String, // '2026-04'
  baseSalary: Number,
  commission: Number, // % of completed bookings
  bonuses: Number,
  deductions: Number,
  totalDaysWorked: Number,
  totalLeaves: Number,
  netPay: Number,
  status: 'draft' | 'paid',
  paidAt: Date,
}
```

## Features
- **Check-in/Check-out**: Employees mark attendance from their dashboard
- **Leave Management**: Apply for leave → Admin approves/rejects
- **Payroll Calculator**: Auto-calculate based on attendance + booking commission
- **Salary Slips**: Generate PDF salary slips

## Frontend
- **Employee**: AttendanceButton.jsx (check-in/out), LeaveApplication.jsx, MySalary.jsx
- **Admin**: AdminAttendance.jsx (calendar view), AdminLeaves.jsx, AdminPayroll.jsx (generate monthly)

## Estimated Time: 4 days
