import React from 'react';
import { Box, Typography } from '@mui/material';
import { STATUS_META } from '../theme/theme';

/**
 * Colored status indicator rendering ● Completed / Processing / Pending / Cancelled.
 */
export default function StatusIndicator({ status, compact = false, variant = 'pill' }) {
  const meta = STATUS_META[status] || STATUS_META.Pending;

  if (variant === 'dot') {
    return (
      <Box
        component="span"
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 0.75,
        }}
      >
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: meta.dot,
            flexShrink: 0,
          }}
        />
        <Typography
          component="span"
          sx={{
            fontSize: compact ? '0.75rem' : '0.8125rem',
            fontWeight: 500,
            color: meta.text,
            lineHeight: 1.2,
          }}
        >
          {meta.label}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 0.75,
        px: compact ? 1 : 1.25,
        py: compact ? 0.3 : 0.4,
        borderRadius: '999px',
        backgroundColor: meta.bg,
        border: `1px solid ${meta.border}`,
        lineHeight: 1,
        whiteSpace: 'nowrap',
      }}
    >
      <Box
        component="span"
        aria-hidden="true"
        sx={{
          width: compact ? 6.5 : 7.5,
          height: compact ? 6.5 : 7.5,
          borderRadius: '50%',
          backgroundColor: meta.dot,
          flexShrink: 0,
        }}
      />
      <Typography
        component="span"
        sx={{
          fontSize: compact ? '0.72rem' : '0.775rem',
          fontWeight: 600,
          color: meta.text,
          letterSpacing: '-0.005em',
          lineHeight: 1.2,
        }}
      >
        {meta.label}
      </Typography>
    </Box>
  );
}
