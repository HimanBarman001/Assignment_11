import React, { useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { MONO_FONT, PALETTE } from '../theme/theme';
import { formatCurrency, formatNumber } from '../utils/analytics';

function TrendTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  return (
    <Box
      sx={{
        backgroundColor: PALETTE.surface,
        border: `1px solid ${PALETTE.borderStrong}`,
        borderRadius: '8px',
        px: 1.5,
        py: 1.15,
        boxShadow: '0 8px 20px rgba(25, 24, 21, 0.08)',
        minWidth: 175,
      }}
    >
      <Typography
        sx={{
          fontSize: '0.74rem',
          fontWeight: 600,
          color: PALETTE.inkPrimary,
          mb: 0.75,
          pb: 0.5,
          borderBottom: `1px solid ${PALETTE.border}`,
        }}
      >
        {row.fullDate}
      </Typography>
      <Stack spacing={0.55}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: PALETTE.pine,
              }}
            />
            <Typography sx={{ fontSize: '0.76rem', color: PALETTE.inkSecondary }}>
              Revenue
            </Typography>
          </Stack>
          <Typography
            sx={{
              fontFamily: MONO_FONT,
              fontSize: '0.78rem',
              fontWeight: 600,
              color: PALETTE.inkPrimary,
            }}
          >
            {formatCurrency(row.revenue)}
          </Typography>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <Stack direction="row" spacing={0.75} alignItems="center">
            <Box
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: PALETTE.terracotta,
              }}
            />
            <Typography sx={{ fontSize: '0.76rem', color: PALETTE.inkSecondary }}>
              Sales
            </Typography>
          </Stack>
          <Typography
            sx={{
              fontFamily: MONO_FONT,
              fontSize: '0.78rem',
              fontWeight: 600,
              color: PALETTE.inkPrimary,
            }}
          >
            {formatNumber(row.sales)} units
          </Typography>
        </Stack>

        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
          <Typography sx={{ fontSize: '0.73rem', color: PALETTE.inkMuted }}>
            Orders placed
          </Typography>
          <Typography
            sx={{
              fontFamily: MONO_FONT,
              fontSize: '0.73rem',
              color: PALETTE.inkSecondary,
            }}
          >
            {formatNumber(row.orders)}
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}

const VIEW_MODES = [
  { id: 'both', label: 'Combined' },
  { id: 'revenue', label: 'Revenue' },
  { id: 'sales', label: 'Sales' },
];

export default function RevenueSalesChart({ trendData, hasOrders }) {
  const [viewMode, setViewMode] = useState('both');
  const { granularity, points } = trendData;

  const showRevenue = viewMode === 'both' || viewMode === 'revenue';
  const showSales = viewMode === 'both' || viewMode === 'sales';

  const totalRevenue = points.reduce((s, p) => s + p.revenue, 0);
  const totalSales = points.reduce((s, p) => s + p.sales, 0);
  const granularityLabel =
    granularity === 'day' ? 'Daily' : granularity === 'week' ? 'Weekly' : 'Monthly';

  return (
    <Paper
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '10px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Card Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 1.5,
          mb: 2,
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography
              variant="h6"
              sx={{
                fontSize: '1rem',
                fontWeight: 600,
                color: PALETTE.inkPrimary,
              }}
            >
              Revenue &amp; Sales Trend
            </Typography>
            <Box
              sx={{
                px: 0.85,
                py: 0.2,
                borderRadius: '5px',
                backgroundColor: PALETTE.surfaceSubtle,
                border: `1px solid ${PALETTE.border}`,
                fontSize: '0.7rem',
                fontWeight: 600,
                color: PALETTE.inkSecondary,
              }}
            >
              {granularityLabel}
            </Box>
          </Stack>
          <Typography sx={{ fontSize: '0.79rem', color: PALETTE.inkSecondary, mt: 0.35 }}>
            {formatCurrency(totalRevenue)} revenue across {formatNumber(totalSales)} units sold in selected period
          </Typography>
        </Box>

        {/* Series Mode Toggle */}
        <Box
          role="group"
          aria-label="Chart series mode"
          sx={{
            display: 'inline-flex',
            p: '3px',
            borderRadius: '8px',
            backgroundColor: PALETTE.surfaceSubtle,
            border: `1px solid ${PALETTE.border}`,
            gap: '2px',
          }}
        >
          {VIEW_MODES.map((mode) => {
            const active = viewMode === mode.id;
            return (
              <Box
                key={mode.id}
                component="button"
                type="button"
                onClick={() => setViewMode(mode.id)}
                sx={{
                  cursor: 'pointer',
                  border: 'none',
                  px: 1.25,
                  py: 0.45,
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                  fontSize: '0.75rem',
                  fontWeight: active ? 600 : 500,
                  backgroundColor: active ? PALETTE.surface : 'transparent',
                  color: active ? PALETTE.inkPrimary : PALETTE.inkSecondary,
                  boxShadow: active ? '0 1px 2px rgba(25, 24, 21, 0.08)' : 'none',
                  transition: 'all 130ms ease',
                }}
              >
                {mode.label}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Legend Summary */}
      <Stack direction="row" spacing={2.5} alignItems="center" sx={{ mb: 1.5 }}>
        {showRevenue && (
          <Stack direction="row" spacing={0.85} alignItems="center">
            <Box
              sx={{
                width: 14,
                height: 3,
                borderRadius: 2,
                backgroundColor: PALETTE.pine,
              }}
            />
            <Typography sx={{ fontSize: '0.76rem', fontWeight: 500, color: PALETTE.inkSecondary }}>
              Revenue (USD)
            </Typography>
          </Stack>
        )}
        {showSales && (
          <Stack direction="row" spacing={0.85} alignItems="center">
            <Box
              sx={{
                width: 14,
                height: 0,
                borderTop: `2.5px dashed ${PALETTE.terracotta}`,
              }}
            />
            <Typography sx={{ fontSize: '0.76rem', fontWeight: 500, color: PALETTE.inkSecondary }}>
              Sales (Units)
            </Typography>
          </Stack>
        )}
      </Stack>

      {/* Line Chart Area */}
      <Box sx={{ width: '100%', height: 310, minHeight: 310, mt: 'auto' }}>
        {!hasOrders ? (
          <Box
            sx={{
              height: '100%',
              borderRadius: '8px',
              backgroundColor: PALETTE.surfaceHover,
              border: `1px dashed ${PALETTE.borderStrong}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: 0.75,
              px: 2,
              textAlign: 'center',
            }}
          >
            <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: PALETTE.inkPrimary }}>
              No order trend data for current filters
            </Typography>
            <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
              Widen your date range or clear category/status filters to inspect the timeline.
            </Typography>
          </Box>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={points}
              margin={{ top: 10, right: showSales ? 8 : 14, left: 2, bottom: 4 }}
            >
              <CartesianGrid stroke="#EAE6DD" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={{ stroke: PALETTE.borderStrong }}
                tick={{ fill: PALETTE.inkMuted, fontSize: 11, fontFamily: MONO_FONT }}
                minTickGap={22}
                dy={6}
              />

              {showRevenue && (
                <YAxis
                  yAxisId="revenue"
                  orientation="left"
                  tickLine={false}
                  axisLine={false}
                  width={56}
                  tick={{ fill: PALETTE.inkMuted, fontSize: 11, fontFamily: MONO_FONT }}
                  tickFormatter={(v) =>
                    v >= 1000 ? `$${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : `$${v}`
                  }
                />
              )}

              {showSales && (
                <YAxis
                  yAxisId="sales"
                  orientation={showRevenue ? 'right' : 'left'}
                  tickLine={false}
                  axisLine={false}
                  width={42}
                  tick={{ fill: PALETTE.terracotta, fontSize: 11, fontFamily: MONO_FONT }}
                  tickFormatter={(v) => `${v}`}
                />
              )}

              <Tooltip
                content={<TrendTooltip />}
                cursor={{ stroke: PALETTE.borderStrong, strokeWidth: 1, strokeDasharray: '4 4' }}
              />

              {showRevenue && (
                <Line
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke={PALETTE.pine}
                  strokeWidth={2.5}
                  dot={points.length <= 14 ? { r: 3, fill: PALETTE.pine, strokeWidth: 0 } : false}
                  activeDot={{ r: 5, fill: PALETTE.pine, stroke: '#FFFFFF', strokeWidth: 2 }}
                  animationDuration={450}
                />
              )}

              {showSales && (
                <Line
                  yAxisId="sales"
                  type="monotone"
                  dataKey="sales"
                  name="Sales (Units)"
                  stroke={PALETTE.terracotta}
                  strokeWidth={2.2}
                  strokeDasharray="5 4"
                  dot={
                    points.length <= 14
                      ? { r: 3, fill: PALETTE.terracotta, strokeWidth: 0 }
                      : false
                  }
                  activeDot={{
                    r: 5,
                    fill: PALETTE.terracotta,
                    stroke: '#FFFFFF',
                    strokeWidth: 2,
                  }}
                  animationDuration={450}
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        )}
      </Box>
    </Paper>
  );
}
