import React, { useState } from 'react';
import { Box, Paper, Stack, Typography } from '@mui/material';
import { Pie, PieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts';
import { MONO_FONT, PALETTE } from '../theme/theme';
import { formatCurrency, formatNumber } from '../utils/analytics';

function StatusPieTooltip({ active, payload }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <Box
      sx={{
        backgroundColor: PALETTE.surface,
        border: `1px solid ${PALETTE.borderStrong}`,
        borderRadius: '8px',
        px: 1.4,
        py: 1,
        boxShadow: '0 8px 20px rgba(25, 24, 21, 0.08)',
      }}
    >
      <Stack direction="row" spacing={0.85} alignItems="center" sx={{ mb: 0.4 }}>
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: item.dotColor,
          }}
        />
        <Typography sx={{ fontSize: '0.78rem', fontWeight: 600, color: PALETTE.inkPrimary }}>
          {item.name}
        </Typography>
      </Stack>
      <Typography sx={{ fontFamily: MONO_FONT, fontSize: '0.76rem', color: PALETTE.inkPrimary }}>
        {formatNumber(item.count)} orders ({item.share.toFixed(1)}%)
      </Typography>
      <Typography sx={{ fontFamily: MONO_FONT, fontSize: '0.73rem', color: PALETTE.inkSecondary }}>
        {formatCurrency(item.dollarValue)} order value
      </Typography>
    </Box>
  );
}

export default function OrderStatusChart({
  breakdown,
  totalScopedOrders,
  activeStatusFilter,
  onToggleStatusFilter,
}) {
  const [hoveredStatus, setHoveredStatus] = useState(null);

  const nonZeroData = breakdown.filter((d) => d.count > 0);
  const focusedItem =
    breakdown.find((d) => d.status === hoveredStatus) ||
    (activeStatusFilter !== 'All'
      ? breakdown.find((d) => d.status === activeStatusFilter)
      : null);

  const renderSectorShape = (props) => {
    const entryStatus = props?.payload?.status;
    const isHovered = hoveredStatus === entryStatus;
    const isSelected = activeStatusFilter === entryStatus;
    const isDimmed =
      (activeStatusFilter !== 'All' && !isSelected) ||
      (hoveredStatus !== null && !isHovered && activeStatusFilter === 'All');

    return (
      <Sector
        cx={props.cx}
        cy={props.cy}
        innerRadius={props.innerRadius}
        outerRadius={isHovered || isSelected ? props.outerRadius + 5 : props.outerRadius}
        startAngle={props.startAngle}
        endAngle={props.endAngle}
        fill={props.fill}
        cornerRadius={props.cornerRadius}
        fillOpacity={isDimmed ? 0.28 : 1}
        stroke="#FFFFFF"
        strokeWidth={2}
        style={{ cursor: 'pointer', transition: 'fill-opacity 160ms ease' }}
      />
    );
  };

  return (
    <Paper
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '10px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Header */}
      <Box sx={{ mb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1}>
          <Typography
            variant="h6"
            sx={{
              fontSize: '1rem',
              fontWeight: 600,
              color: PALETTE.inkPrimary,
            }}
          >
            Order Status
          </Typography>

          {activeStatusFilter !== 'All' && (
            <Box
              component="button"
              type="button"
              onClick={() => onToggleStatusFilter('All')}
              sx={{
                cursor: 'pointer',
                border: `1px solid ${PALETTE.borderStrong}`,
                backgroundColor: PALETTE.surfaceSubtle,
                color: PALETTE.inkPrimary,
                borderRadius: '5px',
                px: 0.9,
                py: 0.25,
                fontFamily: 'inherit',
                fontSize: '0.71rem',
                fontWeight: 600,
                '&:hover': { backgroundColor: '#E5E1D8' },
              }}
            >
              Show all states
            </Box>
          )}
        </Stack>
        <Typography sx={{ fontSize: '0.79rem', color: PALETTE.inkSecondary, mt: 0.35 }}>
          Distribution across fulfillment states · click any slice to filter
        </Typography>
      </Box>

      {/* Pie / Donut Chart */}
      <Box sx={{ position: 'relative', width: '100%', height: 215, minHeight: 215 }}>
        {totalScopedOrders === 0 ? (
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px',
              backgroundColor: PALETTE.surfaceHover,
              border: `1px dashed ${PALETTE.borderStrong}`,
            }}
          >
            <Typography sx={{ fontSize: '0.82rem', color: PALETTE.inkSecondary }}>
              No orders in selected date/category scope
            </Typography>
          </Box>
        ) : (
          <>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={nonZeroData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="84%"
                  paddingAngle={2.5}
                  cornerRadius={3}
                  shape={renderSectorShape}
                  onMouseEnter={(data) => setHoveredStatus(data?.status || null)}
                  onMouseLeave={() => setHoveredStatus(null)}
                  onClick={(data) => {
                    if (data?.status) {
                      onToggleStatusFilter(
                        activeStatusFilter === data.status ? 'All' : data.status
                      );
                    }
                  }}
                  animationDuration={450}
                />
                <Tooltip content={<StatusPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>

            {/* Center Donut Metric */}
            <Box
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                pointerEvents: 'none',
                width: 110,
              }}
            >
              <Typography
                className="tabular-nums"
                sx={{
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  color: PALETTE.inkPrimary,
                  lineHeight: 1.1,
                }}
              >
                {focusedItem ? formatNumber(focusedItem.count) : formatNumber(totalScopedOrders)}
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: focusedItem ? focusedItem.dotColor : PALETTE.inkMuted,
                  mt: 0.35,
                }}
              >
                {focusedItem ? focusedItem.name : 'Total Orders'}
              </Typography>
            </Box>
          </>
        )}
      </Box>

      {/* Structured 4-state Colored Indicator Legend */}
      <Stack spacing={0.85} sx={{ mt: 1 }}>
        {breakdown.map((item) => {
          const isSelected = activeStatusFilter === item.status;
          const isMuted = activeStatusFilter !== 'All' && !isSelected;

          return (
            <Box
              key={item.status}
              component="button"
              type="button"
              onClick={() =>
                onToggleStatusFilter(isSelected ? 'All' : item.status)
              }
              onMouseEnter={() => setHoveredStatus(item.status)}
              onMouseLeave={() => setHoveredStatus(null)}
              sx={{
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                fontFamily: 'inherit',
                border: `1px solid ${isSelected ? item.dotColor : PALETTE.border}`,
                backgroundColor: isSelected ? PALETTE.surfaceSubtle : PALETTE.surface,
                borderRadius: '8px',
                px: 1.35,
                py: 0.85,
                opacity: isMuted ? 0.55 : 1,
                transition: 'all 130ms ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1,
                '&:hover': {
                  opacity: 1,
                  backgroundColor: PALETTE.surfaceHover,
                  borderColor: item.dotColor,
                },
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Box
                  component="span"
                  aria-hidden="true"
                  sx={{
                    width: 9,
                    height: 9,
                    borderRadius: '50%',
                    backgroundColor: item.dotColor,
                    flexShrink: 0,
                  }}
                />
                <Box>
                  <Typography
                    sx={{
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: PALETTE.inkPrimary,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '0.7rem',
                      color: PALETTE.inkMuted,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.description}
                  </Typography>
                </Box>
              </Stack>

              <Stack direction="row" spacing={1.25} alignItems="baseline">
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: PALETTE.inkPrimary,
                  }}
                >
                  {formatNumber(item.count)}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontSize: '0.74rem',
                    color: PALETTE.inkSecondary,
                    minWidth: 42,
                    textAlign: 'right',
                  }}
                >
                  {item.share.toFixed(0)}%
                </Typography>
              </Stack>
            </Box>
          );
        })}
      </Stack>
    </Paper>
  );
}
