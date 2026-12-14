import { DATE_PRESETS, getOffsetDateISO, toLocalDateISO } from '../data/ordersData.js';
import { STATUS_META, STATUS_ORDER } from '../theme/theme.js';

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-US').format(value || 0);
}

export function formatShortDate(dateISO) {
  if (!dateISO) return '';
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatCompactDate(dateISO) {
  if (!dateISO) return '';
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Resolves effective [startISO, endISO] window from active filter state.
 */
export function resolveDateBounds(orders, filters) {
  const todayISO = toLocalDateISO(new Date());

  if (filters.datePreset === 'custom') {
    const start = filters.customStart || getOffsetDateISO(29);
    const end = filters.customEnd || todayISO;
    return start <= end ? { startISO: start, endISO: end } : { startISO: end, endISO: start };
  }

  if (filters.datePreset === 'all') {
    if (orders.length === 0) {
      return { startISO: getOffsetDateISO(179), endISO: todayISO };
    }
    let minISO = orders[0].dateISO;
    let maxISO = orders[0].dateISO;
    for (const o of orders) {
      if (o.dateISO < minISO) minISO = o.dateISO;
      if (o.dateISO > maxISO) maxISO = o.dateISO;
    }
    return { startISO: minISO, endISO: maxISO };
  }

  const preset = DATE_PRESETS.find((p) => p.id === filters.datePreset);
  const days = preset?.days || 30;
  return {
    startISO: getOffsetDateISO(days - 1),
    endISO: todayISO,
  };
}

function daysBetweenISO(startISO, endISO) {
  const [sy, sm, sd] = startISO.split('-').map(Number);
  const [ey, em, ed] = endISO.split('-').map(Number);
  const start = new Date(sy, sm - 1, sd);
  const end = new Date(ey, em - 1, ed);
  return Math.max(1, Math.round((end - start) / 86400000) + 1);
}

function shiftDateISO(dateISO, deltaDays) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return toLocalDateISO(dt);
}

/**
 * Filters orders by date range, category, status, and optional text search.
 */
export function filterOrders(orders, filters, { ignoreStatus = false, ignoreSearch = false } = {}) {
  const { startISO, endISO } = resolveDateBounds(orders, filters);
  const query = ignoreSearch ? '' : (filters.search || '').trim().toLowerCase();

  return orders.filter((order) => {
    if (order.dateISO < startISO || order.dateISO > endISO) return false;
    if (filters.category !== 'All' && order.category !== filters.category) return false;
    if (!ignoreStatus && filters.status !== 'All' && order.status !== filters.status) return false;

    if (query) {
      const matchesId = order.id.toLowerCase().includes(query);
      const matchesCustomer = order.customerName.toLowerCase().includes(query);
      const matchesCity = order.city.toLowerCase().includes(query);
      const matchesCategory = order.category.toLowerCase().includes(query);
      const matchesProduct = order.items.some((it) => it.name.toLowerCase().includes(query));
      if (!matchesId && !matchesCustomer && !matchesCity && !matchesCategory && !matchesProduct) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Computes equivalent immediately preceding date window for delta comparisons.
 */
export function getPreviousPeriodOrders(orders, filters) {
  if (filters.datePreset === 'all') return null;
  const { startISO, endISO } = resolveDateBounds(orders, filters);
  const spanDays = daysBetweenISO(startISO, endISO);
  const prevEndISO = shiftDateISO(startISO, -1);
  const prevStartISO = shiftDateISO(prevEndISO, -(spanDays - 1));

  return orders.filter((order) => {
    if (order.dateISO < prevStartISO || order.dateISO > prevEndISO) return false;
    if (filters.category !== 'All' && order.category !== filters.category) return false;
    if (filters.status !== 'All' && order.status !== filters.status) return false;
    return true;
  });
}

function calcDelta(current, previous) {
  if (previous === null || previous === undefined) return null;
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
}

function summarizeCoreMetrics(ordersSubset, statusFilter) {
  // When viewing All statuses, Revenue & Sales Units exclude Cancelled orders so operational
  // revenue reflects active/realized commerce. When Cancelled is explicitly filtered, show its value.
  const activeOrders =
    statusFilter === 'Cancelled'
      ? ordersSubset
      : ordersSubset.filter((o) => o.status !== 'Cancelled');

  const revenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const sales = activeOrders.reduce((sum, o) => sum + o.itemsCount, 0);
  const orderCount = ordersSubset.length;

  const customerMap = new Map();
  let completedCount = 0;
  let inFlightCount = 0;
  let cancelledCount = 0;

  for (const o of ordersSubset) {
    customerMap.set(o.customerId, (customerMap.get(o.customerId) || 0) + 1);
    if (o.status === 'Completed') completedCount += 1;
    else if (o.status === 'Cancelled') cancelledCount += 1;
    else inFlightCount += 1;
  }

  let repeatCustomers = 0;
  for (const count of customerMap.values()) {
    if (count > 1) repeatCustomers += 1;
  }

  return {
    revenue,
    sales,
    orders: orderCount,
    customers: customerMap.size,
    repeatCustomers,
    completedCount,
    inFlightCount,
    cancelledCount,
    avgOrderValue: activeOrders.length > 0 ? revenue / activeOrders.length : 0,
    unitsPerOrder: activeOrders.length > 0 ? sales / activeOrders.length : 0,
    fulfillmentRate: orderCount > 0 ? (completedCount / orderCount) * 100 : 0,
  };
}

export function computeKpis(filteredOrders, previousOrders, filters) {
  const current = summarizeCoreMetrics(filteredOrders, filters.status);
  const previous = previousOrders ? summarizeCoreMetrics(previousOrders, filters.status) : null;

  return {
    ...current,
    revenueDelta: previous ? calcDelta(current.revenue, previous.revenue) : null,
    salesDelta: previous ? calcDelta(current.sales, previous.sales) : null,
    ordersDelta: previous ? calcDelta(current.orders, previous.orders) : null,
    customersDelta: previous ? calcDelta(current.customers, previous.customers) : null,
    isCancelledView: filters.status === 'Cancelled',
  };
}

/**
 * Generates an unbroken daily / weekly / monthly time-series for the Recharts Line Chart.
 */
export function buildTrendSeries(filteredOrders, allOrders, filters) {
  const { startISO, endISO } = resolveDateBounds(allOrders, filters);
  const spanDays = daysBetweenISO(startISO, endISO);

  let granularity = 'day';
  if (spanDays > 120) granularity = 'month';
  else if (spanDays > 35) granularity = 'week';

  const getBucketInfo = (dateISO) => {
    const [y, m, d] = dateISO.split('-').map(Number);
    const dt = new Date(y, m - 1, d);

    if (granularity === 'day') {
      return {
        key: dateISO,
        label: dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullDate: dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
      };
    }

    if (granularity === 'week') {
      // Anchor each week bucket to Monday
      const dayOfWeek = dt.getDay();
      const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
      const monday = new Date(y, m - 1, d + diffToMonday);
      const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
      const key = toLocalDateISO(monday);
      return {
        key,
        label: monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullDate: `${monday.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${sunday.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
      };
    }

    const key = `${y}-${String(m).padStart(2, '0')}`;
    return {
      key,
      label: dt.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      fullDate: dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    };
  };

  // Pre-seed continuous empty buckets across the selected date bounds
  const buckets = new Map();
  const [sy, sm, sd] = startISO.split('-').map(Number);
  const [ey, em, ed] = endISO.split('-').map(Number);
  const cursor = new Date(sy, sm - 1, sd);
  const endDate = new Date(ey, em - 1, ed);

  while (cursor <= endDate) {
    const iso = toLocalDateISO(cursor);
    const info = getBucketInfo(iso);
    if (!buckets.has(info.key)) {
      buckets.set(info.key, {
        key: info.key,
        label: info.label,
        fullDate: info.fullDate,
        revenue: 0,
        sales: 0,
        orders: 0,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  for (const order of filteredOrders) {
    const info = getBucketInfo(order.dateISO);
    if (!buckets.has(info.key)) {
      buckets.set(info.key, {
        key: info.key,
        label: info.label,
        fullDate: info.fullDate,
        revenue: 0,
        sales: 0,
        orders: 0,
      });
    }
    const entry = buckets.get(info.key);
    const countsTowardRevenue = filters.status === 'Cancelled' || order.status !== 'Cancelled';
    if (countsTowardRevenue) {
      entry.revenue += order.totalAmount;
      entry.sales += order.itemsCount;
    }
    entry.orders += 1;
  }

  return {
    granularity,
    points: Array.from(buckets.values()),
  };
}

/**
 * Builds order status distribution in canonical order for PieChart + colored indicators.
 */
export function buildStatusBreakdown(orders) {
  const total = orders.length;
  const counts = {
    Completed: { count: 0, value: 0 },
    Processing: { count: 0, value: 0 },
    Pending: { count: 0, value: 0 },
    Cancelled: { count: 0, value: 0 },
  };

  for (const order of orders) {
    if (counts[order.status]) {
      counts[order.status].count += 1;
      counts[order.status].value += order.totalAmount;
    }
  }

  return STATUS_ORDER.map((status) => {
    const meta = STATUS_META[status];
    const item = counts[status];
    return {
      status,
      name: meta.label,
      count: item.count,
      value: item.count,
      dollarValue: item.value,
      share: total > 0 ? (item.count / total) * 100 : 0,
      fill: meta.chart,
      dotColor: meta.dot,
      description: meta.description,
    };
  });
}

export function exportOrdersCsv(orders) {
  const headers = ['Order ID', 'Date', 'Time', 'Customer', 'Email', 'City', 'Category', 'Items Sold', 'Total (USD)', 'Status', 'Channel'];
  const escape = (val) => `"${String(val ?? '').replaceAll('"', '""')}"`;

  const rows = orders.map((o) =>
    [
      o.id,
      o.dateISO,
      o.timeLabel,
      o.customerName,
      o.customerEmail,
      o.city,
      o.category,
      o.itemsCount,
      o.totalAmount,
      o.status,
      o.channel,
    ]
      .map(escape)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `mercer-vale-orders-${toLocalDateISO(new Date())}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
