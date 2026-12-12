import { style } from '@vanilla-extract/css';
import { themeColor } from '#/tokens/theme.css';

export const container = style({
  margin: '0 auto',
  maxWidth: '820px',
  width: '100%',
});

export const tagFilter = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: '0.5rem',
  marginBottom: '2rem',
});

export const tagButton = style({
  padding: '6px 12px',
  borderRadius: 16,
  border: '1px solid transparent',
  cursor: 'pointer',
  textDecoration: 'none',
  fontSize: 13,
  fontWeight: 500,
  transition: 'all 0.15s ease',
});

export const tagButtonActive = style({
  backgroundColor: themeColor.colors.highLightFontColor,
  color: '#fff',
});

export const tagButtonInactive = style({
  backgroundColor: 'transparent',
  color: themeColor.colors.subFontColor,
  borderColor: themeColor.colors.borderColor,
  ':hover': {
    color: themeColor.colors.titleFontColor,
    borderColor: themeColor.colors.highLightFontColor,
  },
});

export const tagSeparator = style({
  color: themeColor.colors.borderColor,
  fontSize: 15,
  alignSelf: 'center',
  padding: '0 2px',
  userSelect: 'none',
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
  gap: 3,
  padding: 3,
  border: `1px solid ${themeColor.colors.borderColor}`,
  borderRadius: 12,
  backgroundColor: themeColor.colors.surface,
});

export const viewButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '6px 9px',
  border: 0,
  borderRadius: 8,
  backgroundColor: 'transparent',
  color: themeColor.colors.subFontColor,
  fontFamily: 'inherit',
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  selectors: {
    '&[aria-pressed="true"]': {
      backgroundColor: themeColor.colors.accentSoft,
      color: themeColor.colors.titleFontColor,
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
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  padding: '20px 20px 20px 24px',
  borderRadius: 20,
  // Keep border-radius as the fallback while newer browsers render a continuous squircle curve.
  // @ts-expect-error cornerShape is not included in vanilla-extract's CSS types yet.
  cornerShape: 'squircle',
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
      borderRadius: 18,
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
