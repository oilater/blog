import { style } from '@vanilla-extract/css';
import { squircle } from '#/tokens/shape';
import { themeColor } from '#/tokens/theme.css';

export const container = style({
  margin: '0 auto',
  maxWidth: '820px',
  width: '100%',
});

export const tagFilter = style({
  overflowX: 'auto',
  scrollbarWidth: 'none',
  marginBottom: '1.5rem',
});

export const tagTrack = style({
  position: 'relative',
  isolation: 'isolate',
  display: 'flex',
  justifyContent: 'space-between',
  boxSizing: 'border-box',
  width: '100%',
  minWidth: 'max-content',
  padding: 4,
  gap: 2,
  borderRadius: 999,
  backgroundColor: themeColor.colors.tagBackground,
});

// Samples of a damped spring with a small overshoot.
const categorySpring =
  'linear(0, .108, .332, .571, .77, .912, .999, 1.041, 1.054, 1.05, 1.038, 1.025, 1.014, 1.006, 1.001, .998, 1)';

export const tagIndicator = style({
  position: 'absolute',
  zIndex: -1,
  inset: '4px auto 4px 0',
  width: 0,
  borderRadius: 999,
  pointerEvents: 'none',
  backgroundColor: themeColor.colors.surfaceHover,
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.14)',
  selectors: {
    [`${tagTrack}[data-ready] &`]: {
      transition:
        'transform 520ms var(--category-tab-easing, ease-out), width 520ms var(--category-tab-easing, ease-out)',
    },
  },
  '@supports': {
    '(transition-timing-function: linear(0, 1))': {
      vars: { '--category-tab-easing': categorySpring },
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: { [`${tagTrack}[data-ready] &`]: { transition: 'none' } },
    },
  },
});

export const tagButton = style({
  display: 'grid',
  flex: '1 0 auto',
  placeItems: 'center',
  minHeight: 44,
  padding: '0 15px',
  borderRadius: 999,
  color: themeColor.colors.subFontColor,
  fontSize: 14,
  fontWeight: 550,
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  selectors: {
    '&:hover, &[data-selected="true"]': { color: themeColor.colors.titleFontColor },
    [`${tagTrack}:not([data-ready]) &[data-selected="true"]`]: { backgroundColor: themeColor.colors.surfaceHover },
    '&:focus-visible': { outline: `2px solid ${themeColor.colors.highLightFontColor}`, outlineOffset: -2 },
  },
});

export const postsList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
});

export const viewToolbar = style({
  display: 'flex',
  justifyContent: 'flex-end',
  marginBottom: 12,
});

export const viewOptions = style({
  display: 'inline-flex',
  gap: 4,
  padding: 4,
  borderRadius: 999,
  backgroundColor: themeColor.colors.tagBackground,
});

export const viewButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 36,
  height: 36,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  backgroundColor: 'transparent',
  color: themeColor.colors.cardDescriptionFontColor,
  cursor: 'pointer',
  selectors: {
    '&:hover, &[aria-pressed="true"]': {
      color: themeColor.colors.titleFontColor,
    },
    '&[aria-pressed="true"]': {
      backgroundColor: themeColor.colors.surfaceHover,
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.15)',
    },
    '&:focus-visible': {
      outline: `2px solid ${themeColor.colors.highLightFontColor}`,
      outlineOffset: 2,
    },
  },
});

export const postsGrid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: 16,
  '@media': {
    '(max-width: 560px)': { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
});

export const postLink = style({
  ...squircle,
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  padding: '20px 20px 20px 24px',
  borderRadius: 26,
  backgroundColor: themeColor.colors.surface,
  color: 'inherit',
  textDecoration: 'none',
  transition: 'transform 0.2s ease, background-color 0.2s ease',
  '@media': {
    '(hover: hover)': {
      selectors: {
        '&:hover': {
          transform: 'translateY(-2px)',
          backgroundColor: themeColor.colors.surfaceHover,
        },
      },
    },
    '(max-width: 599px)': {
      padding: '18px 14px 18px 18px',
      borderRadius: 22,
    },
  },
  ':active': {
    transform: 'scale(0.98)',
  },
});

export const gridPostLink = style([
  postLink,
  {
    alignItems: 'flex-start',
    boxSizing: 'border-box',
    gap: 12,
    height: '100%',
    padding: '18px 16px 18px 18px',
  },
]);

export const postBody = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
});

export const postMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: 8,
});

export const postTagBadge = style({
  padding: '3px 10px',
  borderRadius: 999,
  backgroundColor: themeColor.colors.accentSoft,
  color: themeColor.colors.highLightFontColor,
  fontSize: 12,
  fontWeight: 600,
});

export const postDate = style({
  fontSize: 13,
  color: themeColor.colors.cardDescriptionFontColor,
});

export const postTitle = style({
  margin: 0,
  fontSize: 18,
  fontWeight: 600,
  lineHeight: 1.4,
  letterSpacing: '-0.01em',
  color: themeColor.colors.titleFontColor,
  wordBreak: 'keep-all',
  '@media': {
    '(max-width: 599px)': { fontSize: 17 },
  },
});

export const postExcerpt = style({
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: themeColor.colors.cardDescriptionFontColor,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  wordBreak: 'keep-all',
});

export const noPosts = style({
  color: themeColor.colors.subFontColor,
});
