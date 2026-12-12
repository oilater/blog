import { style } from '@vanilla-extract/css';

export const container = style({
  marginTop: 100,
  padding: '0 16px',

  '@media': {
    '(min-width: 600px)': {
      padding: '0 20px',
    },
    '(min-width: 1280px)': {
      padding: 0,
    },
  },
});
