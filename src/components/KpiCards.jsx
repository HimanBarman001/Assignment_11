import React from 'react';
import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import SouthEastIcon from '@mui/icons-material/SouthEast';
import { MONO_FONT, PALETTE } from '../theme/theme';
import { formatCurrency, formatNumber } from '../utils/analytics';

function DeltaBadge({ delta, periodLabel }) {
  if (delta === null || delta === undefined) {
    return (
      <Typography sx={{ fontSize: '0.73rem', color: PALETTE.inkMuted }}>
        {periodLabel}
      </Typography>
    );
  }

  const isPositive = delta >= 0;
  const rounded = Math.abs(delta).toFixed(1);

  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.65 }}>
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.3,
          px: 0.75,
          py: 0.2,
          borderRadius: '5px',
          backgroundColor: isPositive ? '#EAF4EE' : '#FAECEC',
          border: `1px solid ${isPositive ? '#C2DFCE' : '#E8C2C2'}`,
          color: isPositive ? '#145037' : '#8B2626',
          fontFamily: MONO_FONT,
          fontSize: '0.71rem',
          fontWeight: 600,
        }}
      >
        {isPositive ? (
          <NorthEastIcon sx={{ fontSize: 12 }} />
        ) : (
          <SouthEastIcon sx={{ fontSize: 12 }} />
        )}
        <span>{isPositive ? '+' : '-'}{rounded}%</span>
      </Box>
      <Typography sx={{ fontSize: '0.73rem', color: PALETTE.inkMuted }}>
        vs prior period
      </Typography>
    </Box>
  );
}

export default function KpiCards({ kpis }) {
  const cards = [
    {
      id: 'revenue',
      label: 'Revenue',
      value: formatCurrency(kpis.revenue),
      delta: kpis.revenueDelta,
      periodFallback: 'Across all recorded orders',
      footnote: kpis.isCancelledView
        ? `Cancelled order value · ${formatCurrency(kpis.avgOrderValue)} avg`
        : `Net active value · ${formatCurrency(kpis.avgOrderValue)} avg order`,
      accentColor: PALETTE.pine,
      icon: AccountBalanceWalletOutlinedIcon,
    },
    {
      id: 'sales',
      label: 'Sales',
      value: formatNumber(kpis.sales),
      unit: 'units',
      delta: kpis.salesDelta,
      periodFallback: 'Cumulative units moved',
      footnote: `${kpis.unitsPerOrder.toFixed(1)} units / order average`,
      accentColor: PALETTE.terracotta,
      icon: Inventory2OutlinedIcon,
    },
    {
      id: 'orders',
      label: 'Orders',
      value: formatNumber(kpis.orders),
      delta: kpis.ordersDelta,
      periodFallback: 'All fulfillment states',
      footnote: `${kpis.completedCount} completed · ${kpis.inFlightCount} active`,
      accentColor: '#25548A',
      icon: ReceiptLongOutlinedIcon,
    },
    {
      id: 'customers',
      label: 'Customers',
      value: formatNumber(kpis.customers),
      delta: kpis.customersDelta,
      periodFallback: 'Distinct purchasing accounts',
      footnote:
        kpis.customers > 0
          ? `${Math.round((kpis.repeatCustomers / kpis.customers) * 100)}% repeat buyers (${kpis.repeatCustomers})`
          : 'No active buyers in selection',
      accentColor: '#5D5A52',
      icon: PeopleAltOutlinedIcon,
    },
  ];

  return (
    <Grid container spacing={2}>
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Grid key={card.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Paper
              sx={{
                p: 2.25,
                height: '100%',
                borderRadius: '10px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 150ms ease',
                '&:hover': {
                  borderColor: PALETTE.borderStrong,
                },
              }}
            >
              {/* Subtle architectural top rule */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  backgroundColor: card.accentColor,
                  opacity: 0.85,
                }}
              />

              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mt: 0.25 }}>
                <Typography
                  sx={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: PALETTE.inkSecondary,
                    textTransform: 'uppercase',
                    letterSpacing: '0.045em',
                  }}
                >
                  {card.label}
                </Typography>

                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: '7px',
                    backgroundColor: PALETTE.surfaceSubtle,
                    border: `1px solid ${PALETTE.border}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon sx={{ fontSize: 17, color: card.accentColor }} />
                </Box>
              </Stack>

              <Box sx={{ my: 1.4 }}>
                <Stack direction="row" spacing={0.85} alignItems="baseline">
                  <Typography
                    className="tabular-nums"
                    sx={{
                      fontSize: { xs: '1.7rem', sm: '1.85rem' },
                      fontWeight: 700,
                      letterSpacing: '-0.03em',
                      color: PALETTE.inkPrimary,
                      lineHeight: 1.1,
                    }}
                  >
                    {card.value}
                  </Typography>
                  {card.unit && (
                    <Typography
                      sx={{
                        fontSize: '0.85rem',
                        fontWeight: 500,
                        color: PALETTE.inkMuted,
                      }}
                    >
                      {card.unit}
                    </Typography>
                  )}
                </Stack>
              </Box>

              <Stack spacing={0.65}>
                <DeltaBadge delta={card.delta} periodLabel={card.periodFallback} />
                <Typography
                  sx={{
                    fontSize: '0.76rem',
                    color: PALETTE.inkSecondary,
                    borderTop: `1px dashed ${PALETTE.border}`,
                    pt: 0.85,
                    mt: 0.25,
                  }}
                >
                  {card.footnote}
                </Typography>
              </Stack>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
}
