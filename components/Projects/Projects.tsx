import { Container, Text, Title } from '@mantine/core';
import { Reveal } from '../Reveal/Reveal';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <Container size="lg">
        <Reveal>
          <Title order={2} ta="center" className={styles.heading}>
            Projects
          </Title>
          <Text ta="center" c="dimmed" className={styles.subheading}>
            A selection of platforms, products, and tools I&apos;ve worked on.
          </Text>
        </Reveal>
        <Reveal delay={120}>
          <div className={styles.carouselWrap}>
            <ProjectCard />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default Projects;
