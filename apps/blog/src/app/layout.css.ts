import { style } from '@vanilla-extract/css';
import { squircle } from '#tokens/shape';
import { themeColor } from '#tokens/theme.css';

export const header = style({
  zIndex: 10,
  height: 70,
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'center',
  backdropFilter: 'blur(12px)',
  backgroundColor: 'transparent',
  transition: 'background-color 0.2s ease-out',
});

export const headerInner = style({
  width: '100%',
  maxWidth: 'calc(100% - 32px)',
  height: '100%',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',

  '@media': {
    '(min-width: 600px)': {
      maxWidth: 'calc(100% - 40px)',
    },
    '(min-width: 860px)': {
      maxWidth: 820,
    },
  },
});

export const logo = style({
  fontSize: 16,
  fontWeight: 500,
  color: themeColor.colors.titleFontColor,
  textDecoration: 'none',
  transition: 'opacity 0.15s ease',
  ':hover': {
    opacity: 0.6,
  },
});

const MOBILE = '(max-width: 479px)';

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  '@media': {
    [MOBILE]: { gap: 12 },
  },
});

// 좁은 화면에서는 Github 글자 대신 아이콘만 보여준다.
export const githubLabel = style({
  '@media': {
    [MOBILE]: { display: 'none' },
  },
});

export const githubIcon = style({
  display: 'none',
  width: 20,
  height: 20,
  '@media': {
    [MOBILE]: { display: 'block' },
  },
});

export const linkItem = style({
  fontSize: 15,
  fontWeight: 400,
  color: themeColor.colors.titleFontColor,
  padding: '6px 6px',
  borderRadius: 20,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'opacity 0.15s ease',
  ':hover': {
    opacity: 0.6,
  },
});

export const themeButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.15s ease',
  ':hover': {
    transform: 'scale(1.1)',
  },
  ':active': {
    transform: 'scale(0.95)',
  },
});

export const languageSwitch = style({
  position: 'relative',
  display: 'flex',
  color: themeColor.colors.titleFontColor,
});

export const languageMenu = style({
  position: 'absolute',
  top: 'calc(100% + 12px)',
  right: 0,
  minWidth: 148,
  padding: 6,
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
  borderRadius: 18,
  ...squircle,
  backgroundColor: themeColor.colors.surface,
  boxShadow: `0 0 0 1px ${themeColor.colors.borderColor}, 0 12px 32px rgba(0, 0, 0, 0.18)`,
});

export const languageItem = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '10px 12px',
  borderRadius: 12,
  fontSize: 14,
  color: themeColor.colors.mainFontColor,
  ':hover': { backgroundColor: themeColor.colors.surfaceHover },
  selectors: {
    '&[aria-current]': { fontWeight: 600, color: themeColor.colors.highLightFontColor },
  },
});

export const notFoundPage = style({
  minHeight: '60vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  color: themeColor.colors.mainFontColor,
});

export const notFoundLinks = style({
  display: 'flex',
  gap: 20,
  marginTop: 16,
  color: themeColor.colors.highLightFontColor,
});
