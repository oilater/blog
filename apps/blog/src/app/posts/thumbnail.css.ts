import { style } from '@vanilla-extract/css';
import { squircle } from '#/tokens/shape';
import { themeColor } from '#/tokens/theme.css';

export const thumbnail = style({
  ...squircle,
  position: 'relative',
  alignSelf: 'center',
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

export const gridCover = style({
  position: 'relative',
  order: -1,
  width: '100%',
  aspectRatio: '16 / 9',
  flexShrink: 0,
  overflow: 'hidden',
});

const coverInk = `color-mix(in srgb, ${themeColor.colors.highLightFontColor} 14%, transparent)`;

export const gridCoverArt = style([
  gridCover,
  {
    display: 'grid',
    placeItems: 'center',
    backgroundColor: themeColor.colors.surfaceHover,
    backgroundImage: `radial-gradient(circle at 74% 18%, ${coverInk} 0%, transparent 63%), repeating-linear-gradient(135deg, transparent 0 17px, ${coverInk} 17px 18px, transparent 18px 27px)`,
  },
]);

export const coverGlyph = style({
  ...squircle,
  display: 'grid',
  placeItems: 'center',
  width: 64,
  height: 64,
  borderRadius: 20,
  backgroundColor: themeColor.colors.selectionBackground,
  color: themeColor.colors.selectionForeground,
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
