import React, { useMemo, useState } from 'react';
import { Box, CssBaseline, Grid, Stack, ThemeProvider, Typography } from '@mui/material';
import theme, { PALETTE } from './theme/theme';
import { DATE_PRESETS, generateInitialOrders, getOffsetDateISO, toLocalDateISO } from './data/ordersData';
import {
  buildStatusBreakdown,
  buildTrendSeries,
  computeKpis,
  exportOrdersCsv,
  filterOrders,
  formatShortDate,
  getPreviousPeriodOrders,
  resolveDateBounds,
} from './utils/analytics';
import TopHeader from './components/TopHeader';
import FilterToolbar from './components/FilterToolbar';
import KpiCards from './components/KpiCards';
import RevenueSalesChart from './components/RevenueSalesChart';
import OrderStatusChart from './components/OrderStatusChart';
import RecentOrdersTable from './components/RecentOrdersTable';
import OrderDetailDrawer from './components/OrderDetailDrawer';

const INITIAL_FILTERS = {
  datePreset: '30d',
  customStart: getOffsetDateISO(29),
  customEnd: toLocalDateISO(new Date()),
  category: 'All',
  status: 'All',
  search: '',
};

export default function App() {
  const [orders, setOrders] = useState(() => generateInitialOrders());
  const [hasEditedStatuses, setHasEditedStatuses] = useState(false);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const dateBounds = useMemo(() => resolveDateBounds(orders, filters), [orders, filters]);

  const dateWindowLabel = useMemo(() => {
    if (filters.datePreset === 'all') {
      return `All records (${formatShortDate(dateBounds.startISO)} – ${formatShortDate(dateBounds.endISO)})`;
    }
    if (filters.datePreset === 'custom') {
      return `${formatShortDate(dateBounds.startISO)} – ${formatShortDate(dateBounds.endISO)}`;
    }
    const preset = DATE_PRESETS.find((p) => p.id === filters.datePreset);
    return `${preset?.fullLabel || 'Period'} (${formatShortDate(dateBounds.startISO)} – ${formatShortDate(dateBounds.endISO)})`;
  }, [filters.datePreset, dateBounds]);

  const filteredOrders = useMemo(() => filterOrders(orders, filters), [orders, filters]);

  // Used by the Order Status Pie Chart so all 4 states remain comparable within the Date & Category scope
  const statusScopedOrders = useMemo(
    () => filterOrders(orders, filters, { ignoreStatus: true }),
    [orders, filters]
  );

  const previousOrders = useMemo(
    () => getPreviousPeriodOrders(orders, filters),
    [orders, filters]
  );

  const kpis = useMemo(
    () => computeKpis(filteredOrders, previousOrders, filters),
    [filteredOrders, previousOrders, filters]
  );

  const trendData = useMemo(
    () => buildTrendSeries(filteredOrders, orders, filters),
    [filteredOrders, orders, filters]
  );

  const statusBreakdown = useMemo(
    () => buildStatusBreakdown(statusScopedOrders),
    [statusScopedOrders]
  );

  const selectedOrder = useMemo(
    () => orders.find((o) => o.id === selectedOrderId) || null,
    [orders, selectedOrderId]
  );

  const hasActiveFilters =
    filters.datePreset !== INITIAL_FILTERS.datePreset ||
    filters.category !== 'All' ||
    filters.status !== 'All' ||
    filters.search.trim() !== '';

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    setHasEditedStatuses(true);
  };

  const handleResetDemoData = () => {
    setOrders(generateInitialOrders());
    setHasEditedStatuses(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          backgroundColor: PALETTE.canvas,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <TopHeader
          dateWindowLabel={dateWindowLabel}
          filteredCount={filteredOrders.length}
          hasEditedStatuses={hasEditedStatuses}
          onResetDemoData={handleResetDemoData}
          onExportCsv={() => exportOrdersCsv(filteredOrders)}
        />

        <Box
          component="main"
          sx={{
            flex: 1,
            width: '100%',
            maxWidth: 1400,
            mx: 'auto',
            px: { xs: 2, sm: 3, md: 4 },
            py: { xs: 2.5, sm: 3 },
          }}
        >
          <Stack spacing={2.5}>
            {/* Filter Controls: Date Range / Category / Status / Search */}
            <FilterToolbar
              filters={filters}
              onChange={setFilters}
              onResetFilters={handleResetFilters}
              hasActiveFilters={hasActiveFilters}
              dateBounds={dateBounds}
            />

            {/* KPI Widgets: Revenue, Sales, Orders, Customers */}
            <KpiCards kpis={kpis} />

            {/* Charts Row: Revenue / Sales Trend Line Chart + Order Status Pie Chart */}
            <Grid container spacing={2.5} alignItems="stretch">
              <Grid size={{ xs: 12, lg: 7 }}>
                <RevenueSalesChart
                  trendData={trendData}
                  hasOrders={filteredOrders.length > 0}
                />
              </Grid>
              <Grid size={{ xs: 12, lg: 5 }}>
                <OrderStatusChart
                  breakdown={statusBreakdown}
                  totalScopedOrders={statusScopedOrders.length}
                  activeStatusFilter={filters.status}
                  onToggleStatusFilter={(nextStatus) =>
                    setFilters((prev) => ({ ...prev, status: nextStatus }))
                  }
                />
              </Grid>
            </Grid>

            {/* Recent Orders Widget */}
            <RecentOrdersTable
              orders={filteredOrders}
              selectedOrderId={selectedOrderId}
              onSelectOrder={(order) => setSelectedOrderId(order.id)}
            />
          </Stack>
        </Box>

        <Box
          component="footer"
          sx={{
            maxWidth: 1400,
            width: '100%',
            mx: 'auto',
            px: { xs: 2, sm: 3, md: 4 },
            py: 2.5,
            borderTop: `1px solid ${PALETTE.border}`,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 1,
          }}
        >
          <Typography sx={{ fontSize: '0.76rem', color: PALETTE.inkMuted }}>
            Mercer &amp; Vale Order Operations · React, Material UI &amp; Recharts
          </Typography>
          <Typography sx={{ fontSize: '0.76rem', color: PALETTE.inkMuted }}>
            All metrics update dynamically across Date Range, Category, Status &amp; Search filters
          </Typography>
        </Box>

        <OrderDetailDrawer
          order={selectedOrder}
          onClose={() => setSelectedOrderId(null)}
          onUpdateStatus={handleUpdateOrderStatus}
        />
      </Box>
    </ThemeProvider>
  );
}
