import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconFileDownload,
  IconMail,
} from '@tabler/icons-react';
import { ActionIcon, Anchor, Group, Tooltip } from '@mantine/core';
import styles from './Header.module.css';

const LINKS = [
  {
    href: '/Richard_Perrotta_Resume_2026.pdf',
    label: 'Résumé',
    aria: "Open Richard's résumé",
    Icon: IconFileDownload,
  },
  {
    href: 'https://www.linkedin.com/in/richard-perrotta-8291a415a/',
    label: 'LinkedIn',
    aria: "Visit Richard's LinkedIn profile",
    Icon: IconBrandLinkedin,
  },
  {
    href: 'https://github.com/perrottarichard',
    label: 'GitHub',
    aria: "Visit Richard's GitHub",
    Icon: IconBrandGithub,
  },
  {
    href: 'mailto:perrottarichard@gmail.com',
    label: 'Email',
    aria: 'Email Richard',
    Icon: IconMail,
  },
];

function ItemsGroup() {
  return (
    <Group gap={2} wrap="nowrap">
      {LINKS.map(({ href, label, aria, Icon }) => (
        <Tooltip key={label} label={label} withArrow>
          <Anchor href={href} target="_blank" rel="noopener noreferrer" aria-label={aria}>
            <ActionIcon size="lg" radius="xl" variant="subtle" className={styles.actionIcon}>
              <Icon size={20} />
            </ActionIcon>
          </Anchor>
        </Tooltip>
      ))}
    </Group>
  );
}

export default ItemsGroup;
