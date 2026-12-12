import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileDownload,
  IconMail,
} from '@tabler/icons-react';
import { Burger, Menu } from '@mantine/core';
import styles from './Header.module.css';

type DropdownMenuProps = {
  opened: boolean;
  onClick: () => void;
};

const NAV = [
  { href: '#focus-areas', label: 'Focus Areas' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const CONNECT = [
  {
    href: '/Richard_Perrotta_Resume_2026.pdf',
    label: 'Résumé',
    Icon: IconFileDownload,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/richard-perrotta-8291a415a/',
    label: 'LinkedIn',
    Icon: IconBrandLinkedin,
    external: true,
  },
  {
    href: 'https://github.com/perrottarichard',
    label: 'GitHub',
    Icon: IconBrandGithub,
    external: true,
  },
  { href: 'mailto:perrottarichard@gmail.com', label: 'Email', Icon: IconMail, external: true },
];

function DropdownMenu({ opened, onClick }: DropdownMenuProps) {
  return (
    <Menu shadow="md" width={220} radius="md" position="bottom-end">
      <Menu.Target>
        <Burger
          className={styles.burger}
          opened={opened}
          onClick={onClick}
          size="sm"
          aria-label="Open navigation menu"
        />
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Navigate</Menu.Label>
        {NAV.map((item) => (
          <Menu.Item key={item.label} component="a" href={item.href}>
            {item.label}
          </Menu.Item>
        ))}
        <Menu.Divider />
        <Menu.Label>Connect</Menu.Label>
        {CONNECT.map(({ href, label, Icon }) => (
          <Menu.Item
            key={label}
            component="a"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            leftSection={<Icon size={16} />}
          >
            {label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}

export default DropdownMenu;
