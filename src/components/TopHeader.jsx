import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import RestartAltOutlinedIcon from '@mui/icons-material/RestartAltOutlined';
import { MONO_FONT, PALETTE } from '../theme/theme';

export default function TopHeader({
  dateWindowLabel,
  filteredCount,
  hasEditedStatuses,
  onResetDemoData,
  onExportCsv,
}) {
  return (
    <Box
      component="header"
      sx={{
        borderBottom: `1px solid ${PALETTE.border}`,
        backgroundColor: PALETTE.surface,
      }}
    >
      <Box
        sx={{
          maxWidth: 1400,
          mx: 'auto',
          px: { xs: 2, sm: 3, md: 4 },
          py: 2,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        {/* Left: Brand Identity */}
        <Stack direction="row" spacing={1.75} alignItems="center">
          <Box
            aria-hidden="true"
            sx={{
              width: 38,
              height: 38,
              borderRadius: '9px',
              backgroundColor: PALETTE.pine,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              border: '1px solid #12362B',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 17V7l8 5.5L20 7v10"
                stroke="#F6F5F1"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="19.5" cy="17.5" r="2.5" fill="#D87854" />
            </svg>
          </Box>

          <Box>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
              <Typography
                variant="h6"
                sx={{
                  fontSize: { xs: '1.05rem', sm: '1.15rem' },
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: PALETTE.inkPrimary,
                  lineHeight: 1.2,
                }}
              >
                Mercer &amp; Vale
              </Typography>
              <Box
                sx={{
                  px: 0.9,
                  py: 0.2,
                  borderRadius: '5px',
                  backgroundColor: PALETTE.surfaceSubtle,
                  border: `1px solid ${PALETTE.border}`,
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  color: PALETTE.inkSecondary,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                }}
              >
                Order Desk
              </Box>
            </Stack>
            <Typography
              variant="body2"
              sx={{
                fontSize: '0.8rem',
                color: PALETTE.inkSecondary,
                mt: 0.25,
              }}
            >
              Order Management &amp; Revenue Operations ·{' '}
              <Box
                component="span"
                sx={{
                  fontFamily: MONO_FONT,
                  fontSize: '0.76rem',
                  color: PALETTE.inkPrimary,
                }}
              >
                {dateWindowLabel}
              </Box>
            </Typography>
          </Box>
        </Stack>

        {/* Right: Operational Actions */}
        <Stack direction="row" spacing={1.25} alignItems="center" flexWrap="wrap">
          <Box
            sx={{
              display: { xs: 'none', md: 'inline-flex' },
              alignItems: 'center',
              gap: 0.85,
              px: 1.25,
              py: 0.6,
              borderRadius: '7px',
              backgroundColor: PALETTE.surfaceSubtle,
              border: `1px solid ${PALETTE.border}`,
            }}
          >
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                backgroundColor: '#1D6B4B',
              }}
            />
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 500,
                color: PALETTE.inkSecondary,
                fontFamily: MONO_FONT,
              }}
            >
              {filteredCount} matching orders
            </Typography>
          </Box>

          {hasEditedStatuses && (
            <Button
              size="small"
              variant="outlined"
              startIcon={<RestartAltOutlinedIcon fontSize="small" />}
              onClick={onResetDemoData}
              sx={{ fontSize: '0.8rem', py: 0.65, px: 1.4 }}
            >
              Restore Demo Data
            </Button>
          )}

          <Button
            size="small"
            variant="outlined"
            startIcon={<DownloadOutlinedIcon fontSize="small" />}
            onClick={onExportCsv}
            disabled={filteredCount === 0}
            sx={{ fontSize: '0.8rem', py: 0.65, px: 1.5 }}
          >
            Export CSV
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
