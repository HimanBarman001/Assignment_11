import React from 'react';
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import FilterAltOffOutlinedIcon from '@mui/icons-material/FilterAltOffOutlined';
import { CATEGORIES, DATE_PRESETS } from '../data/ordersData';
import { MONO_FONT, PALETTE, STATUS_META, STATUS_ORDER } from '../theme/theme';

export default function FilterToolbar({
  filters,
  onChange,
  onResetFilters,
  hasActiveFilters,
  dateBounds,
}) {
  const handlePresetClick = (presetId) => {
    onChange({
      ...filters,
      datePreset: presetId,
      ...(presetId === 'custom'
        ? {
            customStart: filters.customStart || dateBounds.startISO,
            customEnd: filters.customEnd || dateBounds.endISO,
          }
        : {}),
    });
  };

  return (
    <Paper
      sx={{
        p: { xs: 1.75, sm: 2.25 },
        borderRadius: '10px',
        backgroundColor: PALETTE.surface,
      }}
    >
      <Stack spacing={1.75}>
        {/* Top Filter Row: Date Range Presets + Category + Status + Search */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            alignItems: { xs: 'stretch', lg: 'center' },
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          {/* Date Range Segmented Controls */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.25}
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            flexWrap="wrap"
          >
            <Stack direction="row" spacing={0.75} alignItems="center">
              <CalendarTodayOutlinedIcon sx={{ fontSize: 15, color: PALETTE.inkSecondary }} />
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: PALETTE.inkSecondary,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Date Range
              </Typography>
            </Stack>

            <Box
              role="group"
              aria-label="Date range presets"
              sx={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                p: '3px',
                borderRadius: '8px',
                backgroundColor: PALETTE.surfaceSubtle,
                border: `1px solid ${PALETTE.border}`,
                gap: '2px',
              }}
            >
              {DATE_PRESETS.map((preset) => {
                const selected = filters.datePreset === preset.id;
                return (
                  <Box
                    key={preset.id}
                    component="button"
                    type="button"
                    onClick={() => handlePresetClick(preset.id)}
                    aria-pressed={selected}
                    sx={{
                      appearance: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      px: 1.35,
                      py: 0.55,
                      borderRadius: '6px',
                      fontFamily: 'inherit',
                      fontSize: '0.78rem',
                      fontWeight: selected ? 600 : 500,
                      color: selected ? '#FFFFFF' : PALETTE.inkSecondary,
                      backgroundColor: selected ? PALETTE.pine : 'transparent',
                      transition: 'all 140ms ease',
                      '&:hover': {
                        backgroundColor: selected ? PALETTE.pine : '#E5E1D8',
                        color: selected ? '#FFFFFF' : PALETTE.inkPrimary,
                      },
                    }}
                  >
                    {preset.label}
                  </Box>
                );
              })}
            </Box>

            {filters.datePreset === 'custom' && (
              <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                <TextField
                  type="date"
                  size="small"
                  label="From"
                  value={filters.customStart}
                  onChange={(e) => onChange({ ...filters, customStart: e.target.value })}
                  slotProps={{ inputLabel: { shrink: true } }}
                  sx={{ width: 146, '& input': { fontFamily: MONO_FONT, fontSize: '0.78rem' } }}
                />
                <Typography sx={{ fontSize: '0.78rem', color: PALETTE.inkMuted }}>to</Typography>
                <TextField
                  type="date"
                  size="small"
                  label="To"
                  value={filters.customEnd}
                  onChange={(e) => onChange({ ...filters, customEnd: e.target.value })}
                  slotProps={{ inputLabel: { shrink: true } }}
                  sx={{ width: 146, '& input': { fontFamily: MONO_FONT, fontSize: '0.78rem' } }}
                />
              </Stack>
            )}
          </Stack>

          {/* Category, Status Select & Search */}
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.25}
            alignItems={{ xs: 'stretch', sm: 'center' }}
          >
            <FormControl size="small" sx={{ minWidth: 165 }}>
              <Select
                aria-label="Filter by category"
                value={filters.category}
                onChange={(e) => onChange({ ...filters, category: e.target.value })}
                displayEmpty
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <Typography component="span" sx={{ fontSize: '0.76rem', color: PALETTE.inkMuted }}>
                      Category:
                    </Typography>
                    <Typography component="span" sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                      {selected === 'All' ? 'All' : selected}
                    </Typography>
                  </Box>
                )}
              >
                <MenuItem value="All">All Categories</MenuItem>
                {CATEGORIES.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 165 }}>
              <Select
                aria-label="Filter by order status"
                value={filters.status}
                onChange={(e) => onChange({ ...filters, status: e.target.value })}
                displayEmpty
                renderValue={(selected) => {
                  const meta = selected !== 'All' ? STATUS_META[selected] : null;
                  return (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Typography component="span" sx={{ fontSize: '0.76rem', color: PALETTE.inkMuted }}>
                        Status:
                      </Typography>
                      {meta && (
                        <Box
                          component="span"
                          sx={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            backgroundColor: meta.dot,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <Typography component="span" sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                        {selected}
                      </Typography>
                    </Box>
                  );
                }}
              >
                <MenuItem value="All">All Statuses</MenuItem>
                {STATUS_ORDER.map((status) => (
                  <MenuItem key={status} value={status}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        component="span"
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          backgroundColor: STATUS_META[status].dot,
                        }}
                      />
                      <span>{status}</span>
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <TextField
              size="small"
              placeholder="Search order ID, customer, item..."
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              sx={{ minWidth: { xs: '100%', sm: 230 } }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchOutlinedIcon sx={{ fontSize: 17, color: PALETTE.inkMuted }} />
                    </InputAdornment>
                  ),
                },
              }}
            />

            {hasActiveFilters && (
              <Button
                size="small"
                variant="outlined"
                onClick={onResetFilters}
                startIcon={<FilterAltOffOutlinedIcon sx={{ fontSize: 15 }} />}
                sx={{
                  px: 1.25,
                  py: 0.65,
                  fontSize: '0.78rem',
                  whiteSpace: 'nowrap',
                }}
              >
                Reset
              </Button>
            )}
          </Stack>
        </Box>

        {/* Bottom Filter Strip: One-click Status Dot Indicators */}
        <Box
          sx={{
            pt: 1.25,
            borderTop: `1px solid ${PALETTE.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.25,
          }}
        >
          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
            <Typography
              sx={{
                fontSize: '0.73rem',
                fontWeight: 600,
                color: PALETTE.inkMuted,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                mr: 0.5,
              }}
            >
              Order States
            </Typography>

            <Box
              component="button"
              type="button"
              onClick={() => onChange({ ...filters, status: 'All' })}
              sx={{
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.65,
                px: 1.2,
                py: 0.45,
                borderRadius: '999px',
                fontFamily: 'inherit',
                fontSize: '0.76rem',
                fontWeight: filters.status === 'All' ? 600 : 500,
                border: `1px solid ${filters.status === 'All' ? PALETTE.inkPrimary : PALETTE.border}`,
                backgroundColor: filters.status === 'All' ? PALETTE.inkPrimary : PALETTE.surface,
                color: filters.status === 'All' ? '#FFFFFF' : PALETTE.inkSecondary,
                transition: 'all 130ms ease',
              }}
            >
              All Orders
            </Box>

            {STATUS_ORDER.map((status) => {
              const meta = STATUS_META[status];
              const isActive = filters.status === status;
              return (
                <Box
                  key={status}
                  component="button"
                  type="button"
                  onClick={() =>
                    onChange({
                      ...filters,
                      status: isActive ? 'All' : status,
                    })
                  }
                  sx={{
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.25,
                    py: 0.45,
                    borderRadius: '999px',
                    fontFamily: 'inherit',
                    fontSize: '0.76rem',
                    fontWeight: 600,
                    border: `1px solid ${isActive ? meta.dot : meta.border}`,
                    backgroundColor: isActive ? meta.bg : PALETTE.surface,
                    color: meta.text,
                    boxShadow: isActive ? `0 0 0 1px ${meta.dot}30` : 'none',
                    transition: 'all 130ms ease',
                    '&:hover': {
                      backgroundColor: meta.bg,
                      borderColor: meta.dot,
                    },
                  }}
                >
                  <Box
                    component="span"
                    aria-hidden="true"
                    sx={{
                      width: 7.5,
                      height: 7.5,
                      borderRadius: '50%',
                      backgroundColor: meta.dot,
                      flexShrink: 0,
                    }}
                  />
                  <span>{meta.label}</span>
                </Box>
              );
            })}
          </Stack>

          <Typography
            sx={{
              fontSize: '0.75rem',
              color: PALETTE.inkMuted,
              fontFamily: MONO_FONT,
            }}
          >
            Window: {dateBounds.startISO} → {dateBounds.endISO}
          </Typography>
        </Box>
      </Stack>
    </Paper>
  );
}
