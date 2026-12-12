import { IconArrowUpRight, IconCircleCheck } from '@tabler/icons-react';
import { Badge, Button, Divider, Group, List, Modal, Text, ThemeIcon, Title } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import type { Project } from './data';

type ProjectDetailsModalProps = {
  opened: boolean;
  onClose: () => void;
  project: Project | null;
};

function ProjectDetailsModal({ opened, onClose, project }: ProjectDetailsModalProps) {
  const isMobile = useMediaQuery('(max-width: 600px)');

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      fullScreen={isMobile}
      centered={!isMobile}
      size="xl"
      radius="lg"
      title={
        project && (
          <Group gap="sm">
            <Title order={3}>{project.title}</Title>
            <Badge
              variant="gradient"
              gradient={
                project.isActive
                  ? { from: 'teal', to: 'lime', deg: 105 }
                  : { from: 'orange', to: 'red', deg: 105 }
              }
            >
              {project.isActive
                ? project.link
                  ? 'Live'
                  : 'Active'
                : (project.noLinkText ?? 'Archived')}
            </Badge>
          </Group>
        )
      }
      overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
      styles={{
        header: { padding: '1.5rem 1.75rem 0.75rem' },
        body: {
          maxHeight: 'calc(100dvh - 120px)',
          overflowY: 'auto',
          padding: '0.5rem 1.75rem 1.75rem',
        },
      }}
    >
      {project && (
        <>
          <Text c="dimmed" size="md" style={{ lineHeight: 1.7 }}>
            {project.desc_full}
          </Text>

          <Divider my="lg" label="Tech stack" labelPosition="left" />
          <Group gap="xs" mt="xs">
            {project.tech.map((tech) => (
              <Badge key={tech} variant="light" color="orange" radius="sm">
                {tech}
              </Badge>
            ))}
          </Group>

          <Divider my="lg" label="Highlights" labelPosition="left" />
          <List
            spacing="md"
            size="sm"
            center
            icon={
              <ThemeIcon variant="light" color="orange" size={22} radius="xl">
                <IconCircleCheck size={14} />
              </ThemeIcon>
            }
          >
            {project.features.map((feature) => (
              <List.Item key={feature}>{feature}</List.Item>
            ))}
          </List>

          {project.isActive && project.link && (
            <Button
              component="a"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variant="gradient"
              radius="md"
              mt="xl"
              rightSection={<IconArrowUpRight size={18} />}
            >
              Visit project
            </Button>
          )}
        </>
      )}
    </Modal>
  );
}

export default ProjectDetailsModal;
