import type { CSSProperties } from 'react';
import { Anchor, Paper, Title } from '@mantine/core';
import { Capabilities } from './Capabilities';
import { Checklist } from './Checklist';
import { CommandBar } from './CommandBar';
import { FileBar } from './FileBar';
import {
  agentFiles,
  crawlerChecklist,
  indexingLog,
  portfolioReadme,
  portfolioSections,
  profile,
} from './portfolio';
import { reveal, rowTime } from './reveal';
import styles from './page.module.css';

const readmeLineCount = portfolioReadme.trimEnd().split('\n').length;
const readmeSize = (new TextEncoder().encode(portfolioReadme).byteLength / 1024).toFixed(1);
const sections = [
  { id: 'about', label: 'Profile' },
  { id: 'contact', label: 'Email & links' },
  ...portfolioSections.map(({ id, label }) => ({ id, label })),
  { id: 'checklist', label: 'Crawler checklist' },
];

function stepTiming(index: number) {
  return { animationDelay: `calc(var(--typing-time) + ${index} * var(--parse-step))` };
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.details}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function HomePage() {
  // Offsets are relative to the README opening. Reserve one interval per JSON row.
  let offset = 300;
  function nextBlock(duration: number) {
    const props = reveal(offset, duration);
    offset += duration;
    return props;
  }

  return (
    <main
      className={styles.page}
      style={
        { '--readme-start': stepTiming(indexingLog.length + 1).animationDelay } as CSSProperties
      }
    >
      <header className={styles.shell} aria-label="Profile indexing">
        <div className={styles.command}>
          <span aria-hidden="true">$</span>
          <span>./inspect</span> <span>richard-perrotta</span>
        </div>
        <ul className={styles.indexingLog} aria-label="Profile indexing log">
          {indexingLog.map(({ status, message }, index) => (
            <li key={message} style={stepTiming(index)}>
              <span data-status={status}>[{status}]</span> <span>{message}</span>
            </li>
          ))}
        </ul>

        <div className={styles.indexing}>
          Indexing
          <span className={styles.progress}>
            {Array.from({ length: indexingLog.length + 1 }, (_, index) => {
              const percent = Math.round((index * 100) / indexingLog.length);
              return (
                <span key={percent} aria-hidden={percent < 100} style={stepTiming(index)}>
                  <span className={styles.meter} style={{ width: `${percent}%` }} />
                  {percent}%
                </span>
              );
            })}
          </span>
        </div>
      </header>
      <Paper
        id="about"
        component="article"
        className={styles.document}
        radius="sm"
        aria-labelledby="name"
      >
        <FileBar
          files={agentFiles}
          readmeDetails={`${readmeLineCount} lines · ${readmeSize} KiB`}
        />

        <CommandBar sections={sections} />
        <div className={styles.content}>
          <header className={styles.intro}>
            <div {...nextBlock(300)}>
              <Title order={1} id="name" className={styles.name}>
                {profile.name}
              </Title>
              <p>
                <strong>{profile.headline}</strong>
              </p>
            </div>
            <div {...nextBlock(300)}>
              <p>{profile.description}</p>
              <nav id="contact" className={styles.profileLinks} aria-label="Profile links">
                {profile.links.map(({ href, label }) => (
                  <Anchor key={label} href={href}>
                    {label}
                  </Anchor>
                ))}
              </nav>
              <nav className={styles.sectionLinks} aria-label="On this page">
                {portfolioSections.map(({ id, label }) => (
                  <Anchor key={id} href={`#${id}`}>
                    {label}
                  </Anchor>
                ))}
              </nav>
            </div>
          </header>

          {portfolioSections.map((section) => {
            const { id, label } = section;
            const headingId = id === 'skills' ? 'capabilities' : `${id}-heading`;
            const heading = nextBlock(150);
            const jsonStart = offset;
            if ('json' in section) {
              offset += (Object.keys(JSON.parse(section.json)).length + 1) * rowTime;
            }
            return (
              <section
                key={id}
                {...heading}
                id={id}
                className={styles.section}
                aria-labelledby={headingId}
              >
                <Title order={2} id={headingId} className={styles.sectionTitle}>
                  {label}
                </Title>
                {'json' in section && <Capabilities source={section.json} start={jsonStart} />}
                {'entries' in section &&
                  section.entries.map(({ title, context, description, details, groups, link }) => (
                    <article key={title} {...nextBlock(200)} className={styles.entry}>
                      <Title order={3} className={styles.entryTitle}>
                        {title}
                      </Title>
                      {context && <p className={styles.context}>{context}</p>}
                      {description && <p>{description}</p>}
                      {details && <BulletList items={details} />}
                      {groups?.map((group, index) => (
                        <details
                          key={group.label}
                          className={styles.projectGroup}
                          open={index === 0}
                        >
                          <summary>{group.label}</summary>
                          {group.description && <p>{group.description}</p>}
                          <BulletList items={group.bullets} />
                        </details>
                      ))}
                      {link && <Anchor href={link.href}>{link.label}</Anchor>}
                    </article>
                  ))}
              </section>
            );
          })}
        </div>
      </Paper>
      <footer {...nextBlock(300)} className={styles.shell}>
        <section id="checklist" className={styles.section} aria-labelledby="crawler-checklist">
          <Title order={2} id="crawler-checklist" className={styles.sectionTitle}>
            Crawler checklist
          </Title>
          <Checklist items={crawlerChecklist} />
        </section>
      </footer>
    </main>
  );
}
