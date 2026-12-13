import { Anchor, Paper, Title } from '@mantine/core';
import {
  capabilities,
  closingComment,
  crawlerChecklist,
  portfolioReadme,
  portfolioSections,
  profile,
  screenerNote,
} from './portfolio';
import styles from './page.module.css';

const readmeLineCount = portfolioReadme.trimEnd().split('\n').length;
const readmeSize = (new TextEncoder().encode(portfolioReadme).byteLength / 1024).toFixed(1);
const jsonTokens = capabilities.split(/("(?:[^"\\]|\\.)*")/);

export default function HomePage() {
  return (
    <main className={styles.page} id="about">
      <Paper component="article" className={styles.document} radius="sm" aria-labelledby="name">
        <header className={styles.filebar}>
          <nav className={styles.fileTools} aria-label="File views">
            <strong>README.md</strong>
            <Anchor href="/README.txt">Raw</Anchor>
            <span className={styles.fileDetails}>
              {readmeLineCount} lines · {readmeSize} KiB
            </span>
          </nav>
          <div className={styles.fileStatus}>
            <Anchor href="/robots.txt">robots.txt</Anchor>
            <code>Allow: /</code>
            <span>Parsing status: 100% indexable</span>
          </div>
        </header>

        <div className={styles.content}>
          <aside className={styles.callout} aria-labelledby="screener-note">
            <strong id="screener-note">{screenerNote.title}</strong>
            <code>{screenerNote.prompt}</code>
            <ol className={styles.details}>
              {screenerNote.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </aside>

          <header className={styles.intro}>
            <Title order={1} id="name" className={styles.name}>
              {profile.name}
            </Title>
            <p>
              <strong>{profile.headline}</strong>
            </p>
            <p>{profile.description}</p>
            <nav className={styles.profileLinks} aria-label="Profile links">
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
          </header>

          <section className={styles.section} id="skills" aria-labelledby="capabilities">
            <Title order={2} id="capabilities" className={styles.sectionTitle}>
              Structured capabilities
            </Title>
            <pre className={styles.json}>
              <code>
                {jsonTokens.map((token, index) =>
                  index % 2 === 0 ? (
                    token
                  ) : (
                    <span
                      className={
                        jsonTokens[index + 1].startsWith(':') ? styles.jsonKey : styles.jsonValue
                      }
                      key={index}
                    >
                      {token}
                    </span>
                  )
                )}
              </code>
            </pre>
          </section>

          {portfolioSections.map(({ id, label, entries }) => (
            <section key={id} id={id} className={styles.section} aria-labelledby={`${id}-heading`}>
              <Title order={2} id={`${id}-heading`} className={styles.sectionTitle}>
                {label}
              </Title>
              <div className={styles.entries}>
                {entries.map(({ title, context, description, details, link }) => (
                  <article key={title} className={styles.entry}>
                    <Title order={3} className={styles.entryTitle}>
                      {title}
                    </Title>
                    {context && <p className={styles.context}>{context}</p>}
                    <p>{description}</p>
                    {details && (
                      <ul className={styles.details}>
                        {details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    )}
                    {link && <Anchor href={link.href}>{link.label}</Anchor>}
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className={styles.section} aria-labelledby="crawler-checklist">
            <Title order={2} id="crawler-checklist" className={styles.sectionTitle}>
              Crawler checklist
            </Title>
            <ul className={styles.checklist}>
              {crawlerChecklist.map(({ mark, text }) => (
                <li key={text}>
                  <code>[{mark}]</code> {text}
                </li>
              ))}
            </ul>
          </section>

          <p className={styles.comment}>{closingComment}</p>
        </div>
      </Paper>
    </main>
  );
}
