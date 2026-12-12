'use client';

import { useEffect, useState } from 'react';
import {
  IconChartBar,
  IconCode,
  IconServer,
  IconSparkles,
  IconTerminal2,
  IconUsers,
  type IconProps,
} from '@tabler/icons-react';
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import {
  Badge,
  Card,
  Group,
  SimpleGrid,
  Text,
  ThemeIcon,
  Title,
  useMantineTheme,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { Reveal } from '../Reveal/Reveal';
import styles from './SkillsChartWithTree.module.css';

type SkillCategory = {
  subject: string;
  Icon: React.FC<IconProps>;
  skills: string[];
  focus: FocusLevel;
  emphasis?: number;
};

type FocusLevel = 'primary' | 'growing' | 'regular' | 'supporting';

const focusWeights: Record<FocusLevel, number> = {
  primary: 3,
  growing: 2.4,
  regular: 2,
  supporting: 1.4,
};

const focusLabels: Record<FocusLevel, string> = {
  primary: 'Primary',
  growing: 'Growing',
  regular: 'Regular',
  supporting: 'Supporting',
};

const categories: SkillCategory[] = [
  {
    subject: 'Infra/DevOps',
    focus: 'primary',
    emphasis: 0.25,
    Icon: IconTerminal2,
    skills: [
      'AWS provisioning & maintenance',
      'Cloud migration',
      'Security hardening',
      'CI/CD',
      'Environment management',
      'Monitoring & logging',
    ],
  },
  {
    subject: 'Backend',
    focus: 'primary',
    emphasis: 0.15,
    Icon: IconServer,
    skills: [
      'Event-driven email (transactional, lifecycle, marketing)',
      'Suppressions & unsubscribe handling',
      'Lead collection & enrichment pipelines',
      'CRM integrations (HubSpot)',
      'API development',
      'Postgres & data modeling',
    ],
  },
  {
    subject: 'AI',
    focus: 'growing',
    emphasis: 0.3,
    Icon: IconSparkles,
    skills: [
      'NL2SQL / agentic RAG',
      'Vector search & embeddings',
      'AI-generated landing flows',
      'Harnessed workflows and skills',
      'SDD',
    ],
  },
  {
    subject: 'Collaboration',
    focus: 'primary',
    emphasis: 0.1,
    Icon: IconUsers,
    skills: [
      'Technical planning & architecture input',
      'Proof-of-concept builds',
      'Business problem discovery',
      'Product & stakeholder meetings',
      'Requirements & scoping',
      'Risk analysis & recovery planning',
      'Change management',
    ],
  },
  {
    subject: 'Sales & Marketing Ops',
    focus: 'regular',
    Icon: IconChartBar,
    skills: [
      'Lead pipeline & CRM handoff',
      'Campaign & landing-page operations',
      'Ad metric ingestion',
      'Reporting automation',
      'CMS & content syndication',
    ],
  },
  {
    subject: 'Frontend',
    focus: 'regular',
    Icon: IconCode,
    skills: [
      'State management',
      'Query caching',
      'Charting & data visualizations',
      'Complex forms',
      'Responsive design',
      'Reusable components',
    ],
  },
];

const chartData = categories.map((category) => ({
  subject: category.subject,
  focus: focusWeights[category.focus] + (category.emphasis ?? 0),
}));

export function SkillChartWithTree() {
  const theme = useMantineTheme();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className={styles.container}>
      <Reveal>
        <Title order={2} ta="center" className={styles.heading}>
          Focus Areas
        </Title>
        <Text ta="center" c="dimmed" className={styles.subheading}>
          A map of how my time breaks down.
        </Text>
      </Reveal>

      <Reveal delay={120}>
        <div className={styles.chartCard}>
          <div className={styles.chartSection} style={{ height: isMobile ? 280 : 380 }}>
            {mounted && (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius={isMobile ? '65%' : '78%'}
                  data={chartData}
                >
                  <PolarGrid stroke="var(--mantine-color-gray-5)" strokeOpacity={0.35} />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: isMobile ? 11 : 13, fill: 'var(--mantine-color-dimmed)' }}
                  />
                  <PolarRadiusAxis angle={30} domain={[0, 3.25]} tick={false} axisLine={false} />
                  <Radar
                    name="Current Focus"
                    dataKey="focus"
                    stroke={theme.colors.orange[6]}
                    fill="url(#skillGradient)"
                    fillOpacity={0.55}
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="skillGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f83600" />
                      <stop offset="100%" stopColor="#f9d423" />
                    </linearGradient>
                  </defs>
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </Reveal>

      <SimpleGrid cols={{ base: 1, xs: 2, md: 3 }} spacing="lg" mt="xl">
        {categories.map((category, index) => (
          <Reveal key={category.subject} delay={index * 60}>
            <Card withBorder radius="lg" className={styles.categoryCard}>
              <Group justify="space-between" mb="sm" wrap="nowrap" align="flex-start" gap="xs">
                <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
                  <ThemeIcon variant="gradient" radius="md" size="lg">
                    <category.Icon size={20} />
                  </ThemeIcon>
                  <Text fw={700} size="lg">
                    {category.subject}
                  </Text>
                </Group>
                <Badge variant="light" color="orange" radius="sm" className={styles.focusBadge}>
                  {focusLabels[category.focus]}
                </Badge>
              </Group>
              <Group gap={6}>
                {category.skills.map((skill) => (
                  <Badge key={skill} variant="default" radius="sm" className={styles.skillChip}>
                    {skill}
                  </Badge>
                ))}
              </Group>
            </Card>
          </Reveal>
        ))}
      </SimpleGrid>
    </div>
  );
}
