'use client';

import Image from 'next/image';
import { IconArrowRight, IconFileDownload } from '@tabler/icons-react';
import { Button, Container, Group, Text } from '@mantine/core';
import { Reveal } from '../Reveal/Reveal';
import styles from './About.module.css';

function About() {
  return (
    <section id="about" className={styles.hero}>
      <Container size="lg" className={styles.inner}>
        <div className={styles.content}>
          <Reveal delay={80}>
            <h1 className={styles.name}>Richard Perrotta</h1>
          </Reveal>

          <Reveal delay={160}>
            <Text className={styles.tagline}>
              From database to interface, I like solving hard problems with code.
            </Text>
          </Reveal>

          <Reveal delay={300}>
            <Group gap="md" className={styles.actions}>
              <Button
                component="a"
                href="#projects"
                size="md"
                radius="xl"
                variant="gradient"
                rightSection={<IconArrowRight size={18} />}
              >
                View my work
              </Button>
              <Button
                component="a"
                href="/Richard_Perrotta_Resume_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                size="md"
                radius="xl"
                variant="default"
                leftSection={<IconFileDownload size={18} />}
              >
                Résumé
              </Button>
            </Group>
          </Reveal>
        </div>

        <Reveal delay={200} className={styles.portraitReveal}>
          <div className={styles.portrait}>
            <div className={styles.portraitRing} aria-hidden />
            <Image
              className={styles.portraitImg}
              src="/assets/mecoffee.jpeg"
              alt="Richard Perrotta"
              width={320}
              height={320}
              quality={95}
              priority
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default About;
