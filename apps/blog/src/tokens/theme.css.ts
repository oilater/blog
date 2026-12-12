import { createGlobalTheme, createThemeContract } from '@vanilla-extract/css';
import { palette } from './color/palette';

export const themeColor = createThemeContract({
  colors: {
    mainBackground: null,
    contentBackground: null,
    cardBackground: null,
    quoteBackground: null,
    tagBackground: null,
    tagItemColor: null,
    titleFontColor: null,
    mainFontColor: null,
    subFontColor: null,
    cardTitleFontColor: null,
    cardDescriptionFontColor: null,
    borderColor: null,
    contentFontColor: null,
    highLightFontColor: null,
    postCodeColor: null,
    skeletonColor: null,
    surface: null,
    surfaceHover: null,
    accentSoft: null,
  },
});

createGlobalTheme('[data-theme="light"]', themeColor, {
  colors: {
    titleFontColor: '#111827',
    mainBackground: palette.white,
    contentBackground: palette.grey50,
    cardBackground: palette.grey50,
    quoteBackground: palette.grey50,
    tagBackground: palette.grey100,
    tagItemColor: palette.grey700,
    mainFontColor: '#242424',
    subFontColor: '#3a3a3a',
    cardTitleFontColor: palette.grey800,
    cardDescriptionFontColor: palette.grey600,
    borderColor: palette.grey300,
    contentFontColor: palette.grey600,
    highLightFontColor: '#4f46e5',
    postCodeColor: '#E9ECEF',
    skeletonColor: palette.grey100,
    surface: '#f8f8ff',
    surfaceHover: '#f0f1ff',
    accentSoft: 'rgba(79, 70, 229, 0.08)',
  },
});

createGlobalTheme('[data-theme="dark"]', themeColor, {
  colors: {
    titleFontColor: '#f7f6f8',
    mainBackground: '#18181b',
    contentBackground: '#202025',
    cardBackground: '#26262b',
    quoteBackground: '#26262b',
    tagBackground: '#28282e',
    tagItemColor: '#d1cfd8',
    mainFontColor: '#e0dfe5',
    subFontColor: '#c0bec8',
    cardTitleFontColor: '#f1eff4',
    cardDescriptionFontColor: '#bdbbc5',
    borderColor: '#3d3c45',
    contentFontColor: '#cbc9d3',
    highLightFontColor: '#b8aaf8',
    postCodeColor: '#28282f',
    skeletonColor: '#303037',
    surface: '#242429',
    surfaceHover: '#34343d',
    accentSoft: 'rgba(184, 170, 248, 0.14)',
  },
});
