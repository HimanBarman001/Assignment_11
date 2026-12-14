import React, { useMemo, useState } from 'react';
import {
  Avatar,
  Box,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Tooltip,
  Typography,
} from '@mui/material';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';
import { MONO_FONT, PALETTE } from '../theme/theme';
import { formatCurrency, formatShortDate } from '../utils/analytics';
import StatusIndicator from './StatusIndicator';

const AVATAR_TONES = [
  { bg: '#EAE6DC', text: '#3F3C34' },
  { bg: '#E5EDE9', text: '#1B4D3E' },
  { bg: '#F3E7E1', text: '#8C3F23' },
  { bg: '#E6ECF3', text: '#244A73' },
  { bg: '#F2ECD9', text: '#6D4B16' },
];

function getInitials(name) {
  const parts = String(name || '').trim().split(/\s+/);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getToneForName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % AVATAR_TONES.length;
  }
  return AVATAR_TONES[Math.abs(hash)];
}

export default function RecentOrdersTable({ orders, selectedOrderId, onSelectOrder }) {
  const [sortBy, setSortBy] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortDir(column === 'id' ? 'desc' : 'desc');
    }
    setPage(0);
  };

  const sortedOrders = useMemo(() => {
    const copy = [...orders];
    copy.sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'date') cmp = a.sortKey - b.sortKey;
      else if (sortBy === 'amount') cmp = a.totalAmount - b.totalAmount;
      else if (sortBy === 'items') cmp = a.itemsCount - b.itemsCount;
      else if (sortBy === 'id') cmp = a.id.localeCompare(b.id);
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [orders, sortBy, sortDir]);

  // Clamp page safely when filters narrow down the result set
  const maxPage = Math.max(0, Math.ceil(sortedOrders.length / rowsPerPage) - 1);
  const safePage = Math.min(page, maxPage);

  const visibleOrders = sortedOrders.slice(
    safePage * rowsPerPage,
    safePage * rowsPerPage + rowsPerPage
  );

  return (
    <Paper sx={{ borderRadius: '10px', overflow: 'hidden' }}>
      {/* Header */}
      <Box
        sx={{
          px: { xs: 2, sm: 2.5 },
          py: 2,
          borderBottom: `1px solid ${PALETTE.border}`,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography
              variant="h6"
              sx={{ fontSize: '1rem', fontWeight: 600, color: PALETTE.inkPrimary }}
            >
              Recent Orders
            </Typography>
            <Box
              sx={{
                px: 0.9,
                py: 0.2,
                borderRadius: '999px',
                backgroundColor: PALETTE.surfaceSubtle,
                border: `1px solid ${PALETTE.border}`,
                fontFamily: MONO_FONT,
                fontSize: '0.72rem',
                fontWeight: 600,
                color: PALETTE.inkSecondary,
              }}
            >
              {orders.length}
            </Box>
          </Stack>
          <Typography sx={{ fontSize: '0.79rem', color: PALETTE.inkSecondary, mt: 0.3 }}>
            Click any order row to inspect line items, customer details, or update fulfillment status
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: '0.75rem',
            color: PALETTE.inkMuted,
            fontFamily: MONO_FONT,
          }}
        >
          Sorted by {sortBy} ({sortDir})
        </Typography>
      </Box>

      {/* Table */}
      <TableContainer>
        <Table size="medium" aria-label="Recent orders table">
          <TableHead>
            <TableRow>
              <TableCell>
                <TableSortLabel
                  active={sortBy === 'id'}
                  direction={sortBy === 'id' ? sortDir : 'desc'}
                  onClick={() => handleSort('id')}
                >
                  Order
                </TableSortLabel>
              </TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortBy === 'date'}
                  direction={sortBy === 'date' ? sortDir : 'desc'}
                  onClick={() => handleSort('date')}
                >
                  Date
                </TableSortLabel>
              </TableCell>
              <TableCell>Category</TableCell>
              <TableCell align="right">
                <TableSortLabel
                  active={sortBy === 'items'}
                  direction={sortBy === 'items' ? sortDir : 'desc'}
                  onClick={() => handleSort('items')}
                >
                  Sales
                </TableSortLabel>
              </TableCell>
              <TableCell align="right">
                <TableSortLabel
                  active={sortBy === 'amount'}
                  direction={sortBy === 'amount' ? sortDir : 'desc'}
                  onClick={() => handleSort('amount')}
                >
                  Amount
                </TableSortLabel>
              </TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right" sx={{ width: 52 }} />
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center" sx={{ py: 6 }}>
                  <Typography sx={{ fontSize: '0.92rem', fontWeight: 600, color: PALETTE.inkPrimary }}>
                    No matching orders found
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: PALETTE.inkSecondary, mt: 0.4 }}>
                    Adjust the Date Range, Category, Status, or Search filter above to view orders.
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              visibleOrders.map((order) => {
                const tone = getToneForName(order.customerName);
                const isSelected = order.id === selectedOrderId;
                const leadItem = order.items[0]?.name || '';
                const extraItemsCount = order.items.length - 1;

                return (
                  <TableRow
                    key={order.id}
                    hover
                    onClick={() => onSelectOrder(order)}
                    sx={{
                      cursor: 'pointer',
                      backgroundColor: isSelected ? PALETTE.pineLight : 'transparent',
                      '&:hover': {
                        backgroundColor: isSelected ? PALETTE.pineLight : PALETTE.surfaceHover,
                      },
                      '&:last-child td': {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.81rem',
                          fontWeight: 600,
                          color: PALETTE.inkPrimary,
                        }}
                      >
                        {order.id}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: '0.72rem',
                          color: PALETTE.inkMuted,
                          maxWidth: 165,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {leadItem}
                        {extraItemsCount > 0 ? ` +${extraItemsCount}` : ''}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Stack direction="row" spacing={1.25} alignItems="center">
                        <Avatar
                          sx={{
                            width: 30,
                            height: 30,
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            backgroundColor: tone.bg,
                            color: tone.text,
                            border: `1px solid ${PALETTE.border}`,
                          }}
                        >
                          {getInitials(order.customerName)}
                        </Avatar>
                        <Box>
                          <Typography
                            sx={{
                              fontSize: '0.84rem',
                              fontWeight: 500,
                              color: PALETTE.inkPrimary,
                              lineHeight: 1.25,
                            }}
                          >
                            {order.customerName}
                          </Typography>
                          <Typography sx={{ fontSize: '0.73rem', color: PALETTE.inkMuted }}>
                            {order.city} · {order.segment}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>

                    <TableCell>
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.79rem',
                          color: PALETTE.inkPrimary,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {formatShortDate(order.dateISO)}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.71rem',
                          color: PALETTE.inkMuted,
                        }}
                      >
                        {order.timeLabel}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box
                        component="span"
                        sx={{
                          display: 'inline-block',
                          px: 1,
                          py: 0.3,
                          borderRadius: '6px',
                          backgroundColor: PALETTE.surfaceSubtle,
                          border: `1px solid ${PALETTE.border}`,
                          fontSize: '0.74rem',
                          fontWeight: 500,
                          color: PALETTE.inkSecondary,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {order.category}
                      </Box>
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.82rem',
                          color: PALETTE.inkPrimary,
                        }}
                      >
                        {order.itemsCount} {order.itemsCount === 1 ? 'unit' : 'units'}
                      </Typography>
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        sx={{
                          fontFamily: MONO_FONT,
                          fontSize: '0.84rem',
                          fontWeight: 600,
                          color: PALETTE.inkPrimary,
                        }}
                      >
                        {formatCurrency(order.totalAmount)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <StatusIndicator status={order.status} />
                    </TableCell>

                    <TableCell align="right">
                      <Tooltip title="Inspect order details">
                        <IconButton
                          size="small"
                          aria-label={`Inspect order ${order.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectOrder(order);
                          }}
                          sx={{
                            color: PALETTE.inkSecondary,
                            '&:hover': {
                              color: PALETTE.inkPrimary,
                              backgroundColor: PALETTE.surfaceSubtle,
                            },
                          }}
                        >
                          <ArrowForwardOutlinedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {sortedOrders.length > 0 && (
        <TablePagination
          component="div"
          count={sortedOrders.length}
          page={safePage}
          onPageChange={(_, nextPage) => setPage(nextPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[8, 15, 25]}
          sx={{
            borderTop: `1px solid ${PALETTE.border}`,
            backgroundColor: PALETTE.surfaceHover,
            '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
              fontSize: '0.78rem',
              color: PALETTE.inkSecondary,
            },
          }}
        />
      )}
    </Paper>
  );
}
