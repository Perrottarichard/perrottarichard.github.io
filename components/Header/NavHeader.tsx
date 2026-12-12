'use client';

import Image from 'next/image';
import { Group } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { ColorSchemeToggle } from '../ColorSchemeToggle/ColorSchemeToggle';
import DropdownMenu from './DropdownMenu';
import ItemsGroup from './ItemsGroup';
import { useActiveSection } from './useActiveSection';
import styles from './Header.module.css';

const NAV_LINKS = [
  { id: 'about', label: 'Home' },
  { id: 'focus-areas', label: 'Focus Areas' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

function NavHeader() {
  const [opened, { toggle }] = useDisclosure(false);
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const active = useActiveSection(SECTION_IDS);

  return (
    <header className={styles.header}>
      <nav className={styles.pill} aria-label="Primary">
        <Group gap="xs" wrap="nowrap" className={styles.brandGroup}>
          <Image
            className={styles.logo}
            src="/assets/mango-38.png"
            alt="Mango Latte logo"
            width={32}
            height={32}
            priority
          />
          <span className={styles.brand}>Mango Latte</span>
        </Group>

        {isDesktop && (
          <Group gap={4} className={styles.links}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`${styles.link} ${active === link.id ? styles.linkActive : ''}`}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            ))}
          </Group>
        )}

        <Group gap="xs" wrap="nowrap">
          {isDesktop ? <ItemsGroup /> : <DropdownMenu opened={opened} onClick={toggle} />}
          <ColorSchemeToggle />
        </Group>
      </nav>
    </header>
  );
}

export default NavHeader;
