import { faIR } from '@mui/material/locale';
import { createTheme } from '@mui/material/styles';

export const colors = {
  leather: '#7A6B60',
  leatherLight: '#91837A',
  leatherDark: '#55463B',
  dark: '#25201D',
  champagne: '#D3C2B6',
  gloss: '#E5D4CA',
} as const;

export const theme = createTheme(
  {
    direction: 'rtl',
    palette: {
      mode: 'light',
      primary: {
        main: colors.leather,
        light: colors.leatherLight,
        dark: colors.leatherDark,
        contrastText: colors.gloss,
      },
      secondary: {
        main: colors.champagne,
        light: colors.gloss,
        dark: colors.leatherLight,
        contrastText: colors.dark,
      },
      background: { default: '#F1F1F1', paper: '#F1F1F1' },
      text: { primary: colors.dark, secondary: colors.leatherDark },
      divider: colors.champagne,
      action: {
        active: colors.leatherDark,
        hover: 'rgba(37,32,29,0.06)',
        hoverOpacity: 0.06,
        selected: 'rgba(122,107,96,0.14)',
        selectedOpacity: 0.14,
        focus: 'rgba(37,32,29,0.12)',
        focusOpacity: 0.12,
        disabled: 'rgba(37,32,29,0.38)',
        disabledBackground: 'rgba(37,32,29,0.12)',
      },
    },
    typography: {
      fontFamily: 'var(--font-iransans), Tahoma, Arial, sans-serif',
      button: { textTransform: 'none', fontWeight: 600 },
    },
    shape: { borderRadius: 8 },
    components: {
      MuiButton: {
        styleOverrides: {
          contained: {
            '&:hover': { backgroundColor: colors.leatherDark },
          },
        },
      },
    },
  },
  faIR
);
