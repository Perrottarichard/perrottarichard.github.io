'use client';

import { IconMoonStars, IconSun } from '@tabler/icons-react';
import { ActionIcon, Tooltip, useMantineColorScheme } from '@mantine/core';
import styles from './ColorSchemeToggle.module.css';

export function ColorSchemeToggle() {
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tooltip label={isDark ? 'Light mode' : 'Dark mode'} withArrow>
      <ActionIcon
        className={styles.actionIcon}
        onClick={toggleColorScheme}
        radius="xl"
        variant="subtle"
        size="lg"
        aria-label="Toggle color scheme"
      >
        {isDark ? <IconSun size={20} /> : <IconMoonStars size={20} />}
      </ActionIcon>
    </Tooltip>
  );
}
