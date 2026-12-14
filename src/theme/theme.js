import { createTheme } from '@mui/material/styles';

export const MONO_FONT =
  "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

export const SANS_FONT =
  "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";

/**
 * Grounded editorial color palette:
 * Warm Alabaster canvas + Deep Pine Ink + Burnt Terracotta.
 * Deliberately avoids neon / violet / electric-blue AI tropes.
 */
export const PALETTE = {
  canvas: '#F6F5F1',
  surface: '#FFFFFF',
  surfaceSubtle: '#F2EFE9',
  surfaceHover: '#F9F8F4',
  inkPrimary: '#191815',
  inkSecondary: '#5D5A52',
  inkMuted: '#8B867C',
  border: '#E4E0D8',
  borderStrong: '#CFC9BD',
  pine: '#1B4D3E',
  pineLight: '#E8F0EC',
  terracotta: '#C45B33',
  terracottaLight: '#FAEEE9',
};

/**
 * Single source of truth for the four Order Status states.
 */
export const STATUS_META = {
  Completed: {
    label: 'Completed',
    dot: '#1D6B4B',
    chart: '#1D6B4B',
    bg: '#EAF4EE',
    border: '#C2DFCE',
    text: '#145037',
    description: 'Delivered & settled',
  },
  Processing: {
    label: 'Processing',
    dot: '#25548A',
    chart: '#25548A',
    bg: '#EBF2FA',
    border: '#C5D7EE',
    text: '#1A3E68',
    description: 'Packed or in transit',
  },
  Pending: {
    label: 'Pending',
    dot: '#B4690E',
    chart: '#C87B18',
    bg: '#FBF3E4',
    border: '#EAD4AC',
    text: '#7D4806',
    description: 'Awaiting fulfillment',
  },
  Cancelled: {
    label: 'Cancelled',
    dot: '#A83232',
    chart: '#B33B3B',
    bg: '#FAECEC',
    border: '#E8C2C2',
    text: '#7B2020',
    description: 'Voided or refunded',
  },
};

export const STATUS_ORDER = ['Completed', 'Processing', 'Pending', 'Cancelled'];

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: PALETTE.pine,
      dark: '#13382D',
      light: '#2D6B58',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: PALETTE.terracotta,
      dark: '#9E4422',
      light: '#D87854',
      contrastText: '#FFFFFF',
    },
    background: {
      default: PALETTE.canvas,
      paper: PALETTE.surface,
    },
    text: {
      primary: PALETTE.inkPrimary,
      secondary: PALETTE.inkSecondary,
    },
    divider: PALETTE.border,
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: SANS_FONT,
    h4: {
      fontWeight: 600,
      letterSpacing: '-0.025em',
      color: PALETTE.inkPrimary,
    },
    h5: {
      fontWeight: 600,
      letterSpacing: '-0.02em',
      color: PALETTE.inkPrimary,
    },
    h6: {
      fontWeight: 600,
      letterSpacing: '-0.015em',
      color: PALETTE.inkPrimary,
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: '0.8125rem',
      color: PALETTE.inkSecondary,
    },
    body2: {
      fontSize: '0.84375rem',
      color: PALETTE.inkSecondary,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      letterSpacing: '-0.005em',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: PALETTE.canvas,
          color: PALETTE.inkPrimary,
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${PALETTE.border}`,
          boxShadow: '0 1px 2px rgba(25, 24, 21, 0.03)',
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 7,
          fontWeight: 500,
        },
        outlined: {
          borderColor: PALETTE.borderStrong,
          color: PALETTE.inkPrimary,
          backgroundColor: PALETTE.surface,
          '&:hover': {
            borderColor: PALETTE.inkPrimary,
            backgroundColor: PALETTE.surfaceHover,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: PALETTE.surface,
          borderRadius: 7,
          fontSize: '0.84375rem',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: PALETTE.borderStrong,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: PALETTE.inkSecondary,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: PALETTE.pine,
            borderWidth: '1.5px',
          },
        },
        inputSizeSmall: {
          paddingTop: 7,
          paddingBottom: 7,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.84375rem',
          color: PALETTE.inkSecondary,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottomColor: PALETTE.border,
          paddingTop: 12,
          paddingBottom: 12,
        },
        head: {
          backgroundColor: PALETTE.surfaceSubtle,
          color: PALETTE.inkSecondary,
          fontWeight: 600,
          fontSize: '0.75rem',
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          borderBottom: `1px solid ${PALETTE.borderStrong}`,
          paddingTop: 10,
          paddingBottom: 10,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: PALETTE.inkPrimary,
          color: '#F6F5F1',
          fontSize: '0.75rem',
          borderRadius: 6,
          padding: '6px 10px',
        },
      },
    },
  },
});

export default theme;
