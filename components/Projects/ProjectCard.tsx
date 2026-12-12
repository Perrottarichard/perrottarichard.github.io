'use client';

import { useState } from 'react';
import { IconArrowUpRight, IconInfoCircle } from '@tabler/icons-react';
import { Carousel } from '@mantine/carousel';
import { Badge, Button, Card, Group, Image, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { data, type Project } from './data';
import ProjectDetailsModal from './ProjectDetailsModal';
import styles from './Projects.module.css';

export function ProjectCard() {
  const isMobile = useMediaQuery('(max-width: 600px)');
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <div>
      <Carousel
        w="100%"
        slideSize={{ base: '85%', sm: '50%', md: '33.333%' }}
        slideGap="md"
        controlSize={36}
        withControls={!isMobile}
        withIndicators={isMobile}
        emblaOptions={{ loop: true, align: 'start' }}
        classNames={{
          viewport: styles.viewport,
          control: styles.control,
          indicator: styles.indicator,
        }}
      >
        {data.map((project) => {
          const badge = project.isActive
            ? {
                label: project.link ? 'Live' : 'Active',
                gradient: { from: 'teal', to: 'lime', deg: 105 },
              }
            : {
                label: project.noLinkText ?? 'Archived',
                gradient: { from: 'orange', to: 'red', deg: 105 },
              };

          return (
            <Carousel.Slide key={project.id}>
              <Card withBorder radius="lg" padding="lg" className={styles.card}>
                <Card.Section className={styles.imageWrap}>
                  <Image
                    src={project.featured_image}
                    alt={project.title}
                    height={150}
                    fit="contain"
                    className={styles.image}
                  />
                </Card.Section>

                <Group justify="space-between" align="center" mt="md" wrap="nowrap">
                  <Text size="lg" fw={700} lineClamp={1}>
                    {project.title}
                  </Text>
                  <Badge size="sm" variant="gradient" gradient={badge.gradient}>
                    {badge.label}
                  </Badge>
                </Group>

                <Text size="sm" c="dimmed" mt="xs" lineClamp={4} className={styles.desc}>
                  {project.desc_short}
                </Text>

                <Group gap={6} mt="md" className={styles.techGroup}>
                  {project.tech.slice(0, 5).map((tech) => (
                    <Badge key={tech} variant="dot" color="orange" size="sm">
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 5 && (
                    <Badge variant="light" color="gray" size="sm">
                      +{project.tech.length - 5}
                    </Badge>
                  )}
                </Group>

                <Group grow gap="xs" mt="auto" pt="md">
                  <Button
                    variant="light"
                    color="orange"
                    radius="md"
                    leftSection={<IconInfoCircle size={18} />}
                    onClick={() => setSelected(project)}
                  >
                    Details
                  </Button>
                  {project.isActive && project.link && (
                    <Button
                      component="a"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="gradient"
                      radius="md"
                      rightSection={<IconArrowUpRight size={18} />}
                    >
                      Visit
                    </Button>
                  )}
                </Group>
              </Card>
            </Carousel.Slide>
          );
        })}
      </Carousel>

      <ProjectDetailsModal
        opened={selected !== null}
        onClose={() => setSelected(null)}
        project={selected}
      />
    </div>
  );
}
