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
  '@media': {
    '(max-width: 599px)': {
      marginInline: -16,
      paddingInline: 16,
    },
    '(min-width: 600px) and (max-width: 859px)': {
      marginInline: -20,
      paddingInline: 20,
    },
  },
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

// Critically damped spring sampled as CSS easing, without overshoot.
const selectionSpring =
  'linear(0, .11, .31, .503, .658, .772, .851, .905, .94, .963, .977, .986, .992, .996, .998, .999, 1)';

const selectionIndicator = style({
  position: 'absolute',
  zIndex: -1,
  borderRadius: 999,
  pointerEvents: 'none',
  backgroundColor: themeColor.colors.selectionBackground,
  transition: 'transform 360ms var(--selection-easing, ease-out), width 360ms var(--selection-easing, ease-out)',
  '@supports': {
    '(transition-timing-function: linear(0, 1))': {
      vars: { '--selection-easing': selectionSpring },
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': { transition: 'none' },
  },
});

export const tagIndicator = style([
  selectionIndicator,
  {
    inset: '4px auto 4px 0',
    width: 0,
    selectors: { [`${tagTrack}:not([data-ready]) &`]: { transitionDuration: '0s' } },
  },
]);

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
    '&:hover': { color: themeColor.colors.titleFontColor },
    '&[data-selected="true"]': { color: themeColor.colors.selectionForeground },
    [`${tagTrack}:not([data-ready]) &[data-selected="true"]`]: {
      backgroundColor: themeColor.colors.selectionBackground,
    },
    '&:focus-visible': { outline: `2px solid ${themeColor.colors.highLightFontColor}`, outlineOffset: -2 },
  },
});

export const postsList = style({
  display: 'flex',
  flexDirection: 'column',
  gap: 12,
});

export const postsContent = style({
  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      transition: 'opacity 160ms ease-out',
      selectors: {
        [`${tagFilter}:has([data-category-pending]) ~ &`]: {
          opacity: 0.72,
          // A fast navigation never reaches the start of the fade.
          transitionDelay: '120ms',
        },
      },
    },
  },
});

export const viewToolbar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: 12,
});

export const postCount = style({
  color: themeColor.colors.cardDescriptionFontColor,
  fontSize: 14,
  fontVariantNumeric: 'tabular-nums',
  fontWeight: 500,
  whiteSpace: 'nowrap',
});

export const viewOptions = style({
  position: 'relative',
  isolation: 'isolate',
  display: 'inline-flex',
  gap: 4,
  padding: 4,
  borderRadius: 999,
  backgroundColor: themeColor.colors.tagBackground,
});

export const viewIndicator = style([
  selectionIndicator,
  {
    inset: '4px auto 4px 4px',
    width: 36,
    transform: 'translateX(0)',
    selectors: {
      [`${viewOptions}[data-view="cards"] &`]: { transform: 'translateX(40px)' },
      [`${viewOptions}:not([data-interacted]) &`]: { transitionDuration: '0s' },
    },
  },
]);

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
    '&:hover': { color: themeColor.colors.titleFontColor },
    '&[aria-pressed="true"]': { color: themeColor.colors.selectionForeground },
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
    flexDirection: 'column',
    alignItems: 'stretch',
    boxSizing: 'border-box',
    gap: 0,
    height: '100%',
    padding: 0,
    overflow: 'hidden',
    '@media': {
      '(max-width: 599px)': { padding: 0 },
    },
  },
]);

export const postBody = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
});

export const gridPostBody = style([postBody, { padding: '16px 18px 20px' }]);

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
