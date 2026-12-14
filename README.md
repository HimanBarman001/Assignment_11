# Mercer & Vale — Order Management Analytics Dashboard

Analytics dashboard for an Order Management System (OMS) built with **React**, **Material UI**, and **Recharts** (Assignment 11).

## Features

- **KPI Summary Widgets**: Live metrics for **Revenue**, **Sales** (units moved), **Orders**, and **Customers**, including period-over-period percentage comparisons.
- **Revenue & Sales Trend (Line Chart)**: Dual-axis Recharts `LineChart` with automatic daily, weekly, or monthly bucketing and `Combined` / `Revenue` / `Sales` view modes.
- **Order Status Breakdown (Pie Chart)**: Interactive Recharts `PieChart` donut displaying distribution across the four fulfillment states with clickable filtering.
- **Colored Status Indicators**: Distinct state indicators for `Completed`, `Processing`, `Pending`, and `Cancelled`.
- **Multi-Dimensional Filtering**: Filter dynamically by **Date Range** (`7D`, `30D`, `90D`, `6M`, `All`, or `Custom`), **Category**, **Status**, and **Search** across order IDs, customers, and line items.
- **Recent Orders & Detail Drawer**: Sortable and paginated order ledger with a slide-over detail drawer to inspect line items, customer logistics, and update order fulfillment status live, plus CSV export.

## Tech Stack

- React 19 + Vite
- Material UI (`@mui/material`, `@mui/icons-material`)
- Recharts (`recharts`)

## Getting Started

```bash
npm install
npm run dev
```

### Other Scripts

```bash
npm run lint
npm run build
```
