import Image from 'next/image';
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from '@tabler/icons-react';
import { ActionIcon, Anchor, Container, Group, Stack, Text } from '@mantine/core';
import styles from './Footer.module.css';

const SOCIALS = [
  {
    href: 'https://github.com/perrottarichard',
    label: "Visit Richard's GitHub",
    Icon: IconBrandGithub,
  },
  {
    href: 'https://www.linkedin.com/in/richard-perrotta-8291a415a/',
    label: "Visit Richard's LinkedIn",
    Icon: IconBrandLinkedin,
  },
  {
    href: 'mailto:perrottarichard@gmail.com',
    label: 'Email Richard',
    Icon: IconMail,
  },
];

function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <Container size="lg">
        <div className={styles.top}>
          <Stack gap={4}>
            <Group gap="xs">
              <Image src="/assets/mango-38.png" alt="" width={28} height={28} aria-hidden />
              <Text className={styles.brand}>Mango Latte</Text>
            </Group>
            <Text size="sm" c="dimmed">
              Let&apos;s build something great together.
            </Text>
          </Stack>

          <Group gap="xs">
            <Anchor
              href="mailto:perrottarichard@gmail.com"
              className={styles.emailLink}
              underline="never"
            >
              perrottarichard@gmail.com
              <IconArrowUpRight size={16} />
            </Anchor>
            <Group gap={4}>
              {SOCIALS.map(({ href, label, Icon }) => (
                <Anchor
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <ActionIcon variant="subtle" color="gray" size="lg" radius="xl">
                    <Icon size={20} />
                  </ActionIcon>
                </Anchor>
              ))}
            </Group>
          </Group>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
