'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { themeButton } from '#/app/layout.css';
import { useI18n } from '#/components/I18nProvider';
import Moon from '#icons/Moon';
import Sun from '#icons/Sun';

const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export function ThemeSwitch() {
  const { t } = useI18n();
  const { theme, setTheme } = useTheme();
  const [isMount, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onChangeTheme = () => {
    const currentTheme = theme || THEME.LIGHT;
    setTheme(currentTheme === THEME.LIGHT ? THEME.DARK : THEME.LIGHT);
  };

  if (!isMount) {
    return (
      <button type="button" aria-label={t.theme} className={themeButton}>
        <div style={{ width: 20, height: 20 }} />
      </button>
    );
  }

  return (
    <button type="button" onClick={onChangeTheme} aria-label={t.theme} className={themeButton}>
      {theme === THEME.LIGHT ? <Moon /> : <Sun />}
    </button>
  );
}
