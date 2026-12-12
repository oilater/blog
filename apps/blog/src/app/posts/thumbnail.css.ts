import { style } from '@vanilla-extract/css';
import { squircle } from '#/tokens/shape';
import { themeColor } from '#/tokens/theme.css';

export const thumbnail = style({
  ...squircle,
  position: 'relative',
  flexShrink: 0,
  width: 72,
  height: 72,
  borderRadius: 16,
  overflow: 'hidden',
  '@media': {
    '(max-width: 640px)': {
      width: 56,
      height: 56,
      borderRadius: 13,
    },
  },
});

export const listImageThumbnail = style([
  thumbnail,
  {
    width: 124,
    height: 78,
    '@media': { '(max-width: 640px)': { width: 76, height: 56 } },
  },
]);

export const gridThumbnail = style({
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 9',
  order: -1,
  flexShrink: 0,
  overflow: 'hidden',
});

export const image = style({
  objectFit: 'cover',
});

export const iconBox = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: themeColor.colors.mainBackground,
  color: themeColor.colors.cardDescriptionFontColor,
});
