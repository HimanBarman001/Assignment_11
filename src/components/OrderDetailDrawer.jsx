import React from 'react';
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import CreditCardOutlinedIcon from '@mui/icons-material/CreditCardOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import { MONO_FONT, PALETTE, STATUS_META, STATUS_ORDER } from '../theme/theme';
import { formatCurrency, formatShortDate } from '../utils/analytics';
import StatusIndicator from './StatusIndicator';

export default function OrderDetailDrawer({ order, onClose, onUpdateStatus }) {
  return (
    <Drawer
      anchor="right"
      open={Boolean(order)}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: '100%', sm: 440 },
            backgroundColor: PALETTE.canvas,
            borderLeft: `1px solid ${PALETTE.borderStrong}`,
            borderTop: 'none',
            borderRight: 'none',
            borderBottom: 'none',
          },
        },
      }}
    >
      {order && (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Drawer Header */}
          <Box
            sx={{
              px: 3,
              py: 2.25,
              backgroundColor: PALETTE.surface,
              borderBottom: `1px solid ${PALETTE.border}`,
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <Typography
                  sx={{
                    fontFamily: MONO_FONT,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    color: PALETTE.inkPrimary,
                  }}
                >
                  {order.id}
                </Typography>
                <StatusIndicator status={order.status} />
              </Stack>
              <Typography sx={{ fontSize: '0.79rem', color: PALETTE.inkSecondary, mt: 0.5 }}>
                Placed {formatShortDate(order.dateISO)} at {order.timeLabel}
              </Typography>
            </Box>

            <IconButton
              aria-label="Close order details"
              size="small"
              onClick={onClose}
              sx={{
                border: `1px solid ${PALETTE.border}`,
                backgroundColor: PALETTE.surfaceHover,
              }}
            >
              <CloseOutlinedIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Drawer Body */}
          <Box sx={{ p: 3, overflowY: 'auto', flex: 1 }}>
            <Stack spacing={2.5}>
              {/* Update Order Status */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: '9px',
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                }}
              >
                <Typography
                  sx={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.045em',
                    mb: 1.15,
                  }}
                >
                  Update Fulfillment State
                </Typography>
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 1,
                  }}
                >
                  {STATUS_ORDER.map((status) => {
                    const meta = STATUS_META[status];
                    const active = order.status === status;
                    return (
                      <Box
                        key={status}
                        component="button"
                        type="button"
                        onClick={() => onUpdateStatus(order.id, status)}
                        sx={{
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.85,
                          px: 1.25,
                          py: 0.85,
                          borderRadius: '7px',
                          border: `1px solid ${active ? meta.dot : PALETTE.border}`,
                          backgroundColor: active ? meta.bg : PALETTE.surfaceHover,
                          color: active ? meta.text : PALETTE.inkSecondary,
                          fontWeight: active ? 600 : 500,
                          fontSize: '0.8rem',
                          transition: 'all 130ms ease',
                          '&:hover': {
                            borderColor: meta.dot,
                            backgroundColor: meta.bg,
                          },
                        }}
                      >
                        <Box
                          component="span"
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: meta.dot,
                            flexShrink: 0,
                          }}
                        />
                        <span>{meta.label}</span>
                      </Box>
                    );
                  })}
                </Box>
              </Box>

              {/* Customer & Logistics Details */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: '9px',
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                }}
              >
                <Typography
                  sx={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                    textTransform: 'uppercase',
                    letterSpacing: '0.045em',
                    mb: 1.25,
                  }}
                >
                  Customer &amp; Logistics
                </Typography>

                <Stack spacing={1.25}>
                  <Box>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 600, color: PALETTE.inkPrimary }}>
                      {order.customerName}
                    </Typography>
                    <Typography sx={{ fontSize: '0.78rem', color: PALETTE.inkSecondary }}>
                      {order.customerEmail} · {order.city}
                    </Typography>
                  </Box>

                  <Divider />

                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <StorefrontOutlinedIcon sx={{ fontSize: 16, color: PALETTE.inkMuted }} />
                    <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
                      Channel: <strong style={{ color: PALETTE.inkPrimary }}>{order.channel}</strong> ({order.segment})
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <LocalShippingOutlinedIcon sx={{ fontSize: 16, color: PALETTE.inkMuted }} />
                    <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
                      Dispatched from <strong style={{ color: PALETTE.inkPrimary }}>{order.warehouse}</strong>
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <CreditCardOutlinedIcon sx={{ fontSize: 16, color: PALETTE.inkMuted }} />
                    <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
                      Paid via <strong style={{ color: PALETTE.inkPrimary }}>{order.paymentMethod}</strong>
                    </Typography>
                  </Stack>
                </Stack>
              </Box>

              {/* Line Items */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: '9px',
                  backgroundColor: PALETTE.surface,
                  border: `1px solid ${PALETTE.border}`,
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
                  <Typography
                    sx={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: PALETTE.inkMuted,
                      textTransform: 'uppercase',
                      letterSpacing: '0.045em',
                    }}
                  >
                    Line Items ({order.itemsCount} units)
                  </Typography>
                  <Typography sx={{ fontSize: '0.74rem', color: PALETTE.inkSecondary }}>
                    {order.category}
                  </Typography>
                </Stack>

                <Stack spacing={1.25}>
                  {order.items.map((item) => (
                    <Box
                      key={item.sku}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 1.5,
                        pb: 1.15,
                        borderBottom: `1px dashed ${PALETTE.border}`,
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontSize: '0.83rem', fontWeight: 500, color: PALETTE.inkPrimary }}>
                          {item.name}
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: MONO_FONT,
                            fontSize: '0.72rem',
                            color: PALETTE.inkMuted,
                            mt: 0.2,
                          }}
                        >
                          {item.sku} · {item.qty} × {formatCurrency(item.unitPrice)}
                        </Typography>
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.83rem',
                          fontWeight: 600,
                          color: PALETTE.inkPrimary,
                        }}
                      >
                        {formatCurrency(item.lineTotal)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>

                <Stack spacing={0.75} sx={{ mt: 1.5 }}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
                      Subtotal
                    </Typography>
                    <Typography sx={{ fontFamily: MONO_FONT, fontSize: '0.8rem', color: PALETTE.inkPrimary }}>
                      {formatCurrency(order.subtotal)}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary }}>
                      Shipping
                    </Typography>
                    <Typography sx={{ fontFamily: MONO_FONT, fontSize: '0.8rem', color: PALETTE.inkPrimary }}>
                      {order.shipping === 0 ? 'Free' : formatCurrency(order.shipping)}
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 0.5 }} />
                  <Stack direction="row" justifyContent="space-between" alignItems="baseline">
                    <Typography sx={{ fontSize: '0.88rem', fontWeight: 600, color: PALETTE.inkPrimary }}>
                      Order Total
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: MONO_FONT,
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: PALETTE.pine,
                      }}
                    >
                      {formatCurrency(order.totalAmount)}
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </Stack>
          </Box>
        </Box>
      )}
    </Drawer>
  );
}
